/**
 * @module
 * css-ui's list of files being sent. The app sends them and says how far they are; the list draws
 * it and passes on the presses.
 */
import {
    defineComponent,
    getCurrentInstance,
    h,
    type HTMLAttributes,
    onMounted,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNode,
    type VNodeChild
} from 'vue';
import type { UiInputUploadListProps } from '../../generated/props';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    formatNumber,
    type GenericInstance,
    hasContent,
    type Listener,
    optionClasses,
    type OptionValue,
    type OwnProps,
    present,
    progressNumber,
    type PublicProps,
    roleClass,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { badgeOf, sizeInWords, splitName } from './file-words';
import { recheckPictures, usePreviews } from './previews';
import { useRowFocus } from './row-focus';
import { options, parts, vars } from './UiInputUploadList.options';

/** How far a file is. */
export type UploadStatus = OptionValue<typeof options, 'itemStatus'>;

/** One row. Name and size are the file's, unless given; without a `file` a `name` is needed. */
export type UploadItem = {
    /** Different for each row. */
    id: string | number;
    status: UploadStatus;
    /** 0 to 100, for `uploading`. Unset: the bar runs without a number. */
    progress?: number;
    /** What went wrong, for `error`. */
    message?: string;
    /** Address of a picture. Your app owns it: the list never releases it. Unset: made from `file`. */
    preview?: string;
    /** The buttons do nothing, and the row is pale. */
    disabled?: boolean;
} & (
    | { file: File; name?: string; /** In bytes. */ size?: number }
    | { file?: undefined; name: string; /** In bytes. */ size?: number }
);

/** What an app may draw in a row. */
export interface UiInputUploadListSlots<TItem extends UploadItem = UploadItem> {
    /** Replaces the small line of a row, and draws one where there is none. */
    meta?: (scope: { item: TItem }) => VNodeChild;
}

/** Whether a row is still on its way: it has a bar, and its button stops it. */
const isBusy = ({ status }: UploadItem): boolean => status === 'waiting' || status === 'uploading';

/** A row's own name, else its file's. */
const nameOf = (item: UploadItem): string => item.name ?? item.file?.name ?? '';

/** Whether it is a picture. What only looks like a file may have no type. */
const isPicture = (file: File | undefined): file is File =>
    String((file as Partial<File> | undefined)?.type).startsWith('image/');

/** The name of a file, in two parts when it is long. */
const drawName = (name: string): VNode => {
    const pieces = splitName(name);
    return h(
        'span',
        { key: 'name', class: uiClass(parts.name) },
        pieces.length > 1 ? pieces.map((piece) => h('span', piece)) : name
    );
};

/** The words of the list in English. */
const ENGLISH = {
    label: 'Files',
    stopLabel: 'Stop',
    removeLabel: 'Remove',
    retryLabel: 'Retry',
    waitingLabel: 'Wait',
    doneLabel: 'sent',
    errorLabel: 'Not sent'
};

/** The list as declared: what the API tables read. */
export const UiInputUploadListRaw = defineComponent({
    name: 'UiInputUploadList',
    props: {
        /**
         * The rows. Your app sends the files and keeps `status`, `progress` and `message` up to date.
         *
         * @docType readonly UploadItem[]
         */
        items: { type: Array as PropType<readonly UploadItem[]>, required: true },
        /** The accessible name of the list. */
        label: { type: String, default: 'Files' },
        /** Name of the button of a waiting or running row. The file's name follows it. */
        stopLabel: { type: String, default: 'Stop' },
        /** Name of the button that takes a finished or failed row away. The file's name follows it. */
        removeLabel: { type: String, default: 'Remove' },
        /** The button that tries again. For a screen reader the file's name follows it. */
        retryLabel: { type: String, default: 'Retry' },
        /** Beside the bar of a waiting row. */
        waitingLabel: { type: String, default: 'Wait' },
        /** After the size of a sent row. */
        doneLabel: { type: String, default: 'sent' },
        /** Before the message of a failed row. */
        errorLabel: { type: String, default: 'Not sent' },
        /**
         * Language of the sizes and the percent, such as `it` or `en-GB`. Unset: English.
         *
         * @docDefault en
         */
        locale: { type: String, default: undefined },
        /** Colour role of bar and badge. Unset takes the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * Stop or Remove was pressed: `item.status` tells which. The row goes when your app takes it
         * out of `items`. The button is drawn only when you listen.
         *
         * @docType [item: UploadItem]
         */
        remove: (_item: UploadItem) => true,
        /**
         * Try again was pressed. The button is drawn only when you listen.
         *
         * @docType [item: UploadItem]
         */
        retry: (_item: UploadItem) => true
    },
    slots: Object as SlotsType<UiInputUploadListSlots>,
    setup(props, { emit, slots }) {
        const instance = getCurrentInstance();

        const root = shallowRef<HTMLElement | null>(null);

        const rows = (): UploadItem[] => present(props.items);

        const previews = usePreviews(() =>
            rows().flatMap(({ file, preview }) =>
                isPicture(file) && !previews.good(preview) ? [file] : []
            )
        );

        onMounted(() => {
            recheckPictures(root.value);
        });

        useRowFocus(root);

        useColorCheck('UiInputUploadList', root, () => props.color);

        useMisuseCheck(() => {
            const items = rows();
            if (new Set(items.map(({ id }) => id)).size < items.length)
                warn(
                    'UiInputUploadList',
                    'two rows have the same `id`, so one may be drawn as the other.'
                );
        });

        /** The app's words; one that is not there yet may be `null`. */
        const words = (): typeof ENGLISH => {
            const own: Partial<Record<string, unknown>> = props;
            return Object.fromEntries(
                Object.entries(ENGLISH).map(([name, word]) => [name, own[name] ?? word])
            ) as typeof ENGLISH;
        };

        /** Whether the app listens: a button nobody hears is not drawn. */
        const isHeard = (listener: 'onRemove' | 'onRetry'): boolean =>
            Boolean(instance?.vnode.props?.[listener]);

        const drawPicture = (item: UploadItem): VNode => {
            const address = previews.good(item.preview) ?? previews.of(item.file);
            return address
                ? h('img', {
                      key: 'picture',
                      class: uiClass(parts.thumb),
                      src: address,
                      alt: '',
                      onError: () => {
                          previews.fail(address);
                      }
                  })
                : // Drawn without letters too: the mark of a state hangs on it.
                  h('span', { key: 'badge', class: uiClass(parts.thumb) }, badgeOf(nameOf(item)));
        };

        /** The small line: size and state, or what went wrong. */
        const metaOf = (item: UploadItem): string | undefined => {
            if (item.status === 'error')
                return item.message ? `${words().errorLabel}: ${item.message}` : words().errorLabel;
            if (item.status !== 'done') return undefined;
            const size = item.size ?? (item.file as File | null | undefined)?.size;
            return typeof size === 'number' && Number.isFinite(size)
                ? `${sizeInWords(size, props.locale)} · ${words().doneLabel}`
                : words().doneLabel;
        };

        const drawMeta = (item: UploadItem): VNode | undefined => {
            const own = slots.meta?.({ item });
            const content = hasContent(own) ? own : metaOf(item);
            return hasContent(content)
                ? h('span', { key: 'meta', class: uiClass(parts.meta) }, [content])
                : undefined;
        };

        const drawProgress = (item: UploadItem): (VNode | undefined)[] => {
            if (!isBusy(item)) return [];
            const progress = item.status === 'uploading' ? item.progress : undefined;
            const value =
                typeof progress === 'number'
                    ? progressNumber('UiInputUploadList', progress, 'progress')
                    : undefined;
            const percent =
                value === undefined
                    ? undefined
                    : formatNumber(
                          value / 100,
                          {
                              ...(props.locale && { locale: props.locale }),
                              style: 'percent'
                          },
                          'UiInputUploadList'
                      );
            const beside = item.status === 'waiting' ? words().waitingLabel : percent;
            return [
                h('progress', {
                    key: 'progress',
                    class: uiClass(parts.progress),
                    ...(value !== undefined && { value, max: 100 }),
                    'aria-label': nameOf(item)
                }),
                beside
                    ? h('span', { key: 'percent', class: uiClass(parts.percent) }, beside)
                    : undefined
            ];
        };

        const drawActions = (item: UploadItem): VNode | undefined => {
            /** Stays focusable on a disabled row: a press only does nothing. */
            const drawButton = (event: 'remove' | 'retry', label: string, words?: string): VNode =>
                h(
                    'button',
                    {
                        key: event,
                        type: 'button',
                        class: uiClass(parts.button, parts[event]),
                        'aria-label': `${label} ${nameOf(item)}`,
                        ...(item.disabled && { 'aria-disabled': 'true' }),
                        onClick: () => {
                            if (item.disabled) return;
                            if (event === 'remove') emit('remove', item);
                            else emit('retry', item);
                        }
                    },
                    words
                );
            const buttons = [
                item.status === 'error' && isHeard('onRetry')
                    ? drawButton('retry', words().retryLabel, words().retryLabel)
                    : undefined,
                isHeard('onRemove')
                    ? drawButton('remove', isBusy(item) ? words().stopLabel : words().removeLabel)
                    : undefined
            ].filter((button) => button !== undefined);
            return buttons.length > 0
                ? h('span', { key: 'actions', class: uiClass(parts.actions) }, buttons)
                : undefined;
        };

        const drawRow = (item: UploadItem): VNode =>
            h(
                'li',
                {
                    key: item.id,
                    class: uiClass(
                        parts.item,
                        optionClasses(options, {
                            itemStatus: item.status,
                            itemDisabled: item.disabled
                        })
                    ),
                    ...(isBusy(item) && { 'aria-busy': 'true' }),
                    ...(item.disabled && { 'aria-disabled': 'true' })
                },
                [
                    drawPicture(item),
                    drawName(nameOf(item)),
                    drawMeta(item),
                    ...drawProgress(item),
                    drawActions(item)
                ].filter((part) => part !== undefined)
            );

        return () => (
            <ul
                ref={root}
                class={uiClass(parts.root, roleClass(props.color))}
                aria-label={words().label}
                {...varStyle(vars, props.vars)}
            >
                {rows().map((item) => drawRow(item))}
            </ul>
        );
    }
});

/** What `UiInputUploadList` takes. `TItem` is the app's own row, with whatever else it holds. */
export type UiInputUploadListOwnProps<TItem extends UploadItem = UploadItem> = Omit<
    OwnProps<typeof UiInputUploadListRaw>,
    'items' | 'onRemove' | 'onRetry'
> & {
    items: readonly TItem[];
    onRemove?: Listener<TItem, UploadItem, TItem>;
    onRetry?: Listener<TItem, UploadItem, TItem>;
};

/** Its events, with the app's own row. */
export type UiInputUploadListEmit<TItem extends UploadItem> = ((
    event: 'remove',
    item: TItem
) => void) &
    ((event: 'retry', item: TItem) => void);

/** css-ui's list of files on their way. It sends nothing: your app does, and says how far it is. */
export const UiInputUploadList = UiInputUploadListRaw as unknown as new <
    TItem extends UploadItem = UploadItem
>(
    props: PublicProps<UiInputUploadListProps<TItem>, UiInputUploadListSlots<TItem>, HTMLAttributes>
) => GenericInstance<
    UiInputUploadListProps<TItem>,
    UiInputUploadListSlots<TItem>,
    UiInputUploadListEmit<TItem>,
    HTMLAttributes
>;
