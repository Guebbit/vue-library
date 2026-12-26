/**
 * @module
 * css-ui's gallery of tall picture strips, one of them open. A strip is text, a link, or one choice
 * of several with `v-model`; all strips of a gallery are the same.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    useModel,
    type VNodeChild
} from 'vue';
import type { UiPanelStripsProps } from '../../generated/props';
import {
    type ChoiceMember,
    isAskedByField,
    isLabelled,
    oneRule,
    useChoiceControl,
    useColorCheck,
    useFieldContext,
    useFieldControl,
    useFormReset,
    useMisuseCheck,
    useUiId
} from '../../composables/index';
import {
    type ChoiceValue,
    type Color,
    type GenericInstance,
    hasContent,
    type Held,
    type ItemKey,
    type Listener,
    type Offered,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    present,
    type PublicProps,
    roleClass,
    type Sent,
    slotClass,
    takesWordsOf,
    type Told,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { StripLink } from './StripLink';
import type {
    UiPanelStripsChoiceItem,
    UiPanelStripsItem,
    UiPanelStripsLinkItem,
    UiPanelStripsPlainItem
} from './strips-item';
import { options, parts, vars } from './UiPanelStrips.options';

/** What an app may draw in a strip. */
export interface UiPanelStripsSlots<T extends ChoiceValue = ChoiceValue, TItem = object> {
    /**
     * One `<img>` or `<video>` in place of `image`. It gets css-ui's class by itself. `active`: the
     * strip is chosen, current or active; hover is not known here.
     */
    media?: (scope: {
        item: TItem & UiPanelStripsItem<T>;
        index: number;
        active: boolean;
    }) => VNodeChild;
    /** In place of the item's `mark`: a number or an icon. Hidden from screen readers. */
    mark?: (scope: {
        item: TItem & UiPanelStripsItem<T>;
        index: number;
        active: boolean;
    }) => VNodeChild;
    /**
     * In place of the item's `text`. With `links` and `choice` only text and inline elements, no
     * link or control.
     */
    text?: (scope: {
        item: TItem & UiPanelStripsItem<T>;
        index: number;
        active: boolean;
    }) => VNodeChild;
}

/** What a slot is told about its strip. */
type StripScope = Parameters<NonNullable<UiPanelStripsSlots['media']>>[0];

/** The gallery as declared: what the API tables read. */
export const UiPanelStripsRaw = defineComponent({
    name: 'UiPanelStrips',
    props: {
        /**
         * What a strip is: text, a link, or one choice of several. It decides the fields of `items`,
         * and writes no class. Unset: `plain`.
         *
         * @docDefault plain
         */
        mode: { type: String as PropType<'plain' | 'links' | 'choice'>, default: undefined },
        /**
         * The strips, two to eight. `title` in every one; `text`, `mark` and `image` if you like.
         * With `links` also `href` or `to`, `current`, `active`, `disabled`; with `choice` also
         * `value` and `disabled`; with `plain` also `active`.
         *
         * @docType readonly UiPanelStripsItem<T>[], all of one mode
         */
        items: { type: Array as PropType<readonly UiPanelStripsItem[]>, required: true },
        /**
         * The accessible name of the gallery. With `links` and `choice` leave it out only where
         * `aria-labelledby` gives the name. Unset on plain strips: no name and no role.
         */
        label: { type: String, default: undefined },
        /**
         * `slanted`: leaning strips. `rounded`: separate strips with round corners. Unset:
         * `straight`.
         *
         * @docDefault straight
         */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /**
         * `hover`: a strip also opens under the pointer and with keyboard focus. Unset: only the
         * chosen, current or active strip is open.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** No strip opens under the pointer, and no link or choice can be used. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role: the tint of the closed strips and the line over a caption. Unset: grey tint.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * With `choice`: the `value` of the chosen strip; `null` for none. Unset: the component keeps
         * it itself.
         *
         * @docType T | null
         */
        modelValue: {
            type: [String, Number] as PropType<Held<ChoiceValue>>,
            default: undefined
        },
        /**
         * With `choice`: the name the value is sent with in a form. Unset: a made one, so that the
         * arrow keys work.
         */
        name: { type: String, default: undefined },
        /** With `choice`: the id of the form it belongs to. Unset: the form around it. */
        form: { type: String, default: undefined },
        /**
         * With `choice`: the form is not sent while nothing is chosen. Unset: what the Field around
         * it says.
         */
        required: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /**
         * The key of an item, for lists that change their order. Unset: its place in the list. Not
         * with `choice`, where it is the `value`.
         *
         * @docType (item: TItem, index: number) => string | number
         */
        itemKey: {
            type: Function as PropType<(item: UiPanelStripsItem, index: number) => string | number>,
            default: undefined
        },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The `value` of the strip the user chose, with its own type. A form's reset sends the
         * first value again: `null` where there was none, which the type leaves out so that
         * `v-model` takes a plain `ref`.
         *
         * @docType [value: T]
         */
        'update:modelValue': (_value: ChoiceValue) => true
    },
    slots: Object as SlotsType<UiPanelStripsSlots>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        const model = useModel(props, 'modelValue');

        const ownName = useUiId(() => props.name);

        const label = (): string | undefined => (props.label?.trim() ? props.label : undefined);

        const context = useFieldContext();

        const field = useFieldControl('group', label);

        const items = (): UiPanelStripsItem[] => present(props.items);

        /** The radios, each the first element of its strip. The strips are the root's children. */
        const members = (): ChoiceMember[] => {
            const strips = root.value?.children;
            if (props.mode !== 'choice') return [];
            return items().flatMap(({ value }, index) => {
                const input = strips?.[index]?.firstElementChild;
                return input instanceof HTMLInputElement ? [{ input, value }] : [];
            });
        };

        const { isTicked, listeners, write } = useChoiceControl({
            model,
            members,
            rule: () => oneRule
        });

        useFormReset(() => members().at(0)?.input ?? root.value, model, write);

        useColorCheck('UiPanelStrips', root, () => props.color);

        useMisuseCheck(() => {
            const { mode } = props;
            const count = items().length;
            if ((mode === 'links' || mode === 'choice') && !isLabelled(root.value))
                warn('UiPanelStrips', 'needs a `label`: the name of the gallery.');
            if (count === 1 || count > 8)
                warn('UiPanelStrips', 'css-ui works out the widths for two to eight strips.');
        });

        /** Picture, mark and texts: the same in every mode. A slot that draws nothing gives the item's own. */
        const drawInside = (scope: StripScope): { hasText: boolean; nodes: VNodeChild[] } => {
            const { item } = scope;
            const media = slots.media?.(scope);
            const mark = orText(slots.mark?.(scope), item.mark);
            const text = orText(slots.text?.(scope), item.text);
            const hasText = hasContent(text);
            const picture = item.image && (
                <img {...item.image} alt={item.image.alt} class={uiClass(parts.media)} />
            );
            return {
                hasText,
                nodes: [
                    hasContent(media) ? slotClass(media, parts.media) : picture,
                    hasContent(mark) && (
                        <span class={uiClass(parts.mark)} aria-hidden="true">
                            {mark}
                        </span>
                    ),
                    <span class={uiClass(parts.content)}>
                        <span class={uiClass(parts.title)}>{item.title}</span>
                        {hasText && <span class={uiClass(parts.text)}>{text}</span>}
                    </span>
                ]
            };
        };

        const drawPlain = (item: UiPanelStripsItem, index: number): VNodeChild => {
            const active = item.active === true;
            const { hasText, nodes } = drawInside({ item, index, active });
            // A closed caption is hidden from everyone, and only the focus opens it without a pointer.
            const isStop = props.animate === 'hover' && !props.disabled && !active && hasText;
            return (
                <div
                    key={props.itemKey?.(item, index) ?? index}
                    class={uiClass(parts.item, active && parts.active)}
                    {...(isStop && { tabindex: 0 })}
                >
                    {nodes}
                </div>
            );
        };

        const drawLink = (item: UiPanelStripsItem, index: number): VNodeChild => (
            <StripLink
                key={props.itemKey?.(item, index) ?? index}
                href={item.href}
                to={item.to}
                current={item.current}
                active={item.active}
                disabled={props.disabled || item.disabled}
            >
                {{
                    default: ({ active }: { active: boolean }) =>
                        drawInside({ item, index, active }).nodes
                }}
            </StripLink>
        );

        const drawChoice = (item: UiPanelStripsItem, index: number): VNodeChild => {
            const { value } = item;
            const active = isTicked(value);
            return (
                <label key={value ?? index} class={uiClass(parts.item)}>
                    <input
                        class={uiClass(parts.input)}
                        type="radio"
                        name={ownName.value}
                        value={value}
                        checked={active}
                        disabled={props.disabled || item.disabled}
                        required={props.required ?? isAskedByField(context)}
                        {...(props.form && { form: props.form })}
                        {...listeners(value)}
                    />
                    {drawInside({ item, index, active }).nodes}
                </label>
            );
        };

        return () => {
            const mode = props.mode ?? 'plain';
            const name = label();
            const draw = { plain: drawPlain, links: drawLink, choice: drawChoice }[mode];
            return h(
                mode === 'links' ? 'nav' : 'div',
                {
                    // A new root for another mode: plain strips and choices would share one `<div>`.
                    key: mode,
                    ref: root,
                    ...(mode === 'choice' && { role: 'radiogroup' }),
                    ...(mode === 'plain' && name && { role: 'group' }),
                    ...(name && { 'aria-label': name }),
                    ...(mode === 'choice' && field.value),
                    ...varStyle(vars, props.vars),
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )
                },
                items().map((item, index) => draw(item, index))
            );
        };
    }
});

/** What all three modes take. */
type StripsLook = Pick<
    OwnProps<typeof UiPanelStripsRaw>,
    'shape' | 'animate' | 'disabled' | 'color' | 'vars'
>;

/** What only a choice has. */
interface NoChoice {
    modelValue?: never;
    name?: never;
    form?: never;
    required?: never;
    'onUpdate:modelValue'?: never;
}

/** With links and choices something has to name the gallery. */
type GalleryName = { label: string } | { label?: string; 'aria-labelledby': string };

/**
 * The props of `UiPanelStrips`: `mode` decides which. `T` is the type of the value, `TItem` the
 * app's own item: `itemKey` and the slots know its fields.
 */
export type UiPanelStripsOwnProps<
    T extends ChoiceValue = ChoiceValue,
    TItem extends object = UiPanelStripsItem
> = StripsLook &
    (
        | ({
              mode?: 'plain';
              items: readonly TItem[] & readonly UiPanelStripsPlainItem[];
              itemKey?: ItemKey<TItem, object, TItem>;
              label?: string;
          } & NoChoice)
        | ({
              mode: 'links';
              items: readonly TItem[] & readonly UiPanelStripsLinkItem[];
              itemKey?: ItemKey<TItem, object, TItem>;
          } & GalleryName &
              NoChoice)
        | ({
              mode: 'choice';
              items: readonly TItem[] & readonly UiPanelStripsChoiceItem<NoInfer<Offered<T>>>[];
              itemKey?: never;
              modelValue?: Held<T>;
              name?: string;
              form?: string;
              required?: boolean;
              'onUpdate:modelValue'?: Listener<Sent<Told<T>>, ChoiceValue, T>;
          } & GalleryName)
    );

/** Its event, with the app's own type. */
export type UiPanelStripsEmit<T extends ChoiceValue> = (
    event: 'update:modelValue',
    value: Sent<Told<T>>
) => void;

/** css-ui's gallery of strips: text, links, or one choice. */
export const UiPanelStrips = UiPanelStripsRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue,
    TItem extends object = object
>(
    props: PublicProps<
        UiPanelStripsProps<T, TItem>,
        UiPanelStripsSlots<Offered<T>, TItem>,
        HTMLAttributes
    >
) => GenericInstance<
    UiPanelStripsProps<T, TItem>,
    UiPanelStripsSlots<Offered<T>, TItem>,
    UiPanelStripsEmit<T>,
    HTMLAttributes
>;
