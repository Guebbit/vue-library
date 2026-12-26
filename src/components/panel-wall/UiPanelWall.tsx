/**
 * @module
 * css-ui's wall of small cards on a plane that leans back. The tracks slide without end, and the one
 * script here is the control that holds them.
 */
import {
    defineComponent,
    Fragment,
    type HTMLAttributes,
    onBeforeUnmount,
    onMounted,
    type PropType,
    shallowRef,
    type SlotsType,
    useModel,
    type VNodeChild
} from 'vue';
import type { UiPanelWallProps } from '../../generated/props';
import {
    boxRule,
    useChoiceControl,
    useColorCheck,
    useLabelCheck,
    useMisuseCheck
} from '../../composables/index';
import {
    type Color,
    type GenericInstance,
    hasContent,
    type ItemKey,
    type Nameable,
    type Named,
    type NameRules,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiPanelWall.options';
import { UiPanelWallQuote, type UiPanelWallQuoteProps } from './UiPanelWallQuote';

/** The name of the control where the app gives none. */
const PAUSE_LABEL = 'Pause animation';

/** What an app may draw in a wall. */
export interface UiPanelWallSlots<T = unknown> {
    /**
     * One card, one element. `index` is the place in `items`. It is called twice per item while
     * `animate` is set: `copy` is true for the second, hidden set. Leave out ids, form fields and
     * alternative texts there. If it draws nothing, the item is drawn as a `UiPanelWallQuote`.
     */
    item?: (scope: { item: T; index: number; copy: boolean }) => VNodeChild;
}

/** The card of an item the app does not draw itself; nothing where it has nothing to show. */
const drawQuote = (item: unknown): VNodeChild => {
    const { quote, author, job, initials, avatar, image, as } = (item ??
        {}) as UiPanelWallQuoteProps;
    // Only the card's own props: an `id` in the data would stand on the page twice.
    return (
        (quote || author || image) && (
            <UiPanelWallQuote {...{ quote, author, job, initials, avatar, image, as }} />
        )
    );
};

/** Whether there is an item: data that is not there yet, or `isReady && { … }`, is none. */
const isItem = (item: unknown): boolean => (item ?? false) !== false;

/** Shares the cards out, neighbours together: longer tracks first, and never an empty one. */
const splitCards = <T,>(cards: readonly T[], tracks: number): T[][] => {
    const count = Math.min(tracks, cards.length);
    const size = Math.floor(cards.length / count);
    const longer = cards.length % count;
    return Array.from({ length: count }, (_, track) => {
        const start = track * size + Math.min(track, longer);
        return cards.slice(start, start + size + (track < longer ? 1 : 0));
    });
};

/** What Tab still stops at in the second set of cards. */
const COPY_STOPS = `.${parts.copy} :is(${[
    'a[href]',
    'area[href]',
    'button',
    'input',
    'select',
    'textarea',
    'summary',
    'iframe',
    'audio[controls]',
    'video[controls]',
    '[contenteditable]',
    '[tabindex]'
].join(', ')}):not([tabindex="-1"])`;

/** The wall as declared: what the API tables read. */
export const UiPanelWallRaw = defineComponent({
    name: 'UiPanelWall',
    props: {
        /**
         * The cards, in reading order. They are split over the tracks, neighbours together. Without
         * the slot `item` each one is drawn as a `UiPanelWallQuote`, from its `quote`, `author`, `job`,
         * `initials`, `avatar`, `image` and `as`.
         *
         * @docType readonly T[]
         */
        items: { type: Array as PropType<readonly unknown[]>, required: true },
        /**
         * The accessible name of the wall. Leave it out only where `aria-labelledby` gives the name,
         * as from a heading above.
         */
        label: { type: String, default: undefined },
        /**
         * How many columns, or rows with `layout="rows"`. Fewer cards than this: one track per card.
         */
        tracks: { type: Number as PropType<1 | 2 | 3 | 4 | 5 | 6>, default: 3 },
        /**
         * `columns`: a plane that leans back. `steep`: leans far and turns, for pictures. `rows`:
         * upright, running sideways; with one track a marquee. Unset: `columns`.
         *
         * @docDefault columns
         */
        layout: {
            type: String as PropType<OptionValue<typeof options, 'layout'>>,
            default: undefined
        },
        /**
         * When the tracks slide: `always`, or `active` while `active` is set. Unset: a still grid of
         * whole cards, without a pause control.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Here it sets the wall in motion.
         */
        active: { type: Boolean, default: false },
        /** The wall stands still, as the whole grid. Links in the cards still work. */
        disabled: { type: Boolean, default: false },
        /**
         * The tracks are held where they are: `v-model:paused`. Without `v-model` it is the start
         * value and the wall keeps the state itself.
         */
        paused: { type: Boolean, default: false },
        /**
         * Text of the pause control, in the language of the page. An empty text counts as unset.
         *
         * @docDefault Pause animation
         */
        pauseLabel: { type: String, default: PAUSE_LABEL },
        /**
         * Colour role of the quote marks, the highlights and the drawn avatars. Unset: the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * The key of an item, for lists that change their order. Unset: its place in the list.
         *
         * @docType (item: T, index: number) => string | number
         */
        itemKey: {
            type: Function as PropType<(item: unknown, index: number) => string | number>,
            default: undefined
        },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /** The user held the tracks (`true`) or let them move again (`false`). */
        'update:paused': (_value: boolean) => true
    },
    slots: Object as SlotsType<UiPanelWallSlots>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const control = shallowRef<HTMLInputElement | null>(null);

        const view = shallowRef<HTMLElement | null>(null);

        /** Until the page is awake the second set of cards is `inert`, or Tab would stop in it. */
        const isAwake = shallowRef(false);

        const paused = useModel(props, 'paused');

        useColorCheck('UiPanelWall', element, () => props.color);

        const { isTicked, listeners } = useChoiceControl({
            model: paused,
            members: () => (control.value ? [{ input: control.value }] : []),
            rule: () => boxRule
        });

        /** Takes what can be pressed in the second set of cards out of the Tab order. */
        const leaveTabOrder = (): void => {
            for (const stop of view.value?.querySelectorAll(COPY_STOPS) ?? [])
                stop.setAttribute('tabindex', '-1');
        };

        let observer: MutationObserver | undefined;

        onMounted(() => {
            leaveTabOrder();
            isAwake.value = true;
            // A card may change by itself, and the wall is not drawn again then.
            observer = new MutationObserver(leaveTabOrder);
            if (view.value)
                observer.observe(view.value, {
                    subtree: true,
                    childList: true,
                    attributeFilter: ['href', 'tabindex', 'contenteditable']
                });
        });

        onBeforeUnmount(() => {
            observer?.disconnect();
        });

        /** Whether the last render left out an item that is there. */
        let hasLeftOut = false;

        useLabelCheck('UiPanelWall', element, 'needs a `label`: the name of the wall.');

        useMisuseCheck(() => {
            if (hasLeftOut)
                warn(
                    'UiPanelWall',
                    'an item with nothing to show is left out: give it a `quote`, an `author` or an `image`, or draw it in the slot `item`.'
                );
        });

        /** One card: the app's own, else the quote card. */
        const draw = (item: unknown, index: number, copy: boolean): VNodeChild => {
            const isThere = isItem(item);
            const own = isThere && slots.item?.({ item, index, copy });
            const card = hasContent(own) ? own : drawQuote(item);
            return (
                hasContent(card) && (
                    <Fragment key={isThere ? (props.itemKey?.(item, index) ?? index) : index}>
                        {card}
                    </Fragment>
                )
            );
        };

        /** The items that have a card, with their place and that card. */
        const drawAll = (): { item: unknown; index: number; card: VNodeChild }[] => {
            const items = (props.items as readonly unknown[] | null) ?? [];
            const cards = items
                .map((item, index) => ({ item, index, card: draw(item, index, false) }))
                .filter(({ card }) => card !== false);
            hasLeftOut = cards.length < items.filter((item) => isItem(item)).length;
            return cards;
        };

        /** css-ui's own control, first in the wall: a loop that a user cannot stop is not offered. */
        const drawPause = (): VNodeChild => (
            <label key="pause" class={uiClass(parts.pause)}>
                <input ref={control} type="checkbox" checked={isTicked()} {...listeners()} />
                {` ${(props.pauseLabel as string | null)?.trim() || PAUSE_LABEL}`}
            </label>
        );

        return () => {
            const cards = drawAll();
            const isMoving = Boolean(props.animate);
            const tracks = splitCards(cards, (props.tracks as number | null) ?? 3);
            return (
                <section
                    ref={element}
                    {...((props.label as string | null)?.trim() && { 'aria-label': props.label })}
                    {...varStyle(vars, props.vars)}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                >
                    {isMoving && cards.length > 0 && drawPause()}
                    <div key="view" ref={view} class={uiClass(parts.view)}>
                        <div class={uiClass(parts.plane)}>
                            {tracks.map((track, place) => (
                                <div key={place} class={uiClass(parts.track)}>
                                    {track.map(({ card }) => card)}
                                    {isMoving && (
                                        // The loop needs every card twice. The second one can be
                                        // pressed like the first, but it is not read, and Tab does not
                                        // stop in it: `leaveTabOrder`, and before that `inert`.
                                        <div
                                            key="copy"
                                            class={uiClass(parts.copy)}
                                            aria-hidden="true"
                                            {...(!isAwake.value && { inert: true })}
                                        >
                                            {track.map(({ item, index }) =>
                                                draw(item, index, true)
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            );
        };
    }
});

/** What `UiPanelWall` takes beside the native attributes of its root. `T` is the type of an item. */
export type UiPanelWallOwnProps<T = UiPanelWallQuoteProps> = Omit<
    Named<OwnProps<typeof UiPanelWallRaw>>,
    'items' | 'itemKey'
> & {
    items: readonly T[];
    /** The key of an item, for lists that change their order. Unset: its place in the list. */
    itemKey?: ItemKey<T, unknown, T>;
};

/** Its event. */
export type UiPanelWallEmit = (event: 'update:paused', value: boolean) => void;

/** css-ui's moving wall of cards. A loop always comes with its pause control. */
export const UiPanelWall = UiPanelWallRaw as unknown as new <T>(
    props: PublicProps<
        Nameable<UiPanelWallProps<T>>,
        UiPanelWallSlots<T>,
        HTMLAttributes,
        NameRules
    >
) => GenericInstance<
    Nameable<UiPanelWallProps<T>>,
    UiPanelWallSlots<T>,
    UiPanelWallEmit,
    HTMLAttributes,
    NameRules
>;
