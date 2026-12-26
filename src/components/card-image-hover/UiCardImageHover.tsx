/**
 * @module
 * css-ui's card whose picture grows while a panel comes up from the bottom: the picture, the panel, and
 * the one tab stop that lets the keyboard open or scroll it.
 */
import {
    computed,
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    hasContent,
    type ImageSource,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiCardImageHover.options';

/** The card as declared: what the API tables read. */
export const UiCardImageHoverRaw = defineComponent({
    name: 'UiCardImageHover',
    props: {
        /**
         * Height of the card, such as `380px`: css-ui gives it none, and without one it cannot be
         * seen. `100%` fills the parent; `auto` leaves it to an `aspect-ratio` in your `style`. A
         * height in `style` wins.
         *
         * @docGroup look
         */
        height: { type: String, required: true },
        /** The picture; `alt` is required. The slot `media` wins. Unset: none. */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /** Open, only a band of the picture shows. Without it the picture fills the open card. */
        contained: { type: Boolean, default: false },
        /** Colour role for the cards placed inside; this card paints nothing. Unset: none. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the card opens: on hover and keyboard focus, while `active`, or always. On a touch
         * screen, and in a window up to 600px, it is open anyway. Unset: only on
         * keyboard focus: with a mouse it stays closed.
         *
         * @docDefault only on keyboard focus
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Here it opens the card.
         */
        active: { type: Boolean, default: false },
        /**
         * `true` keeps the card open, whatever the other props say. Unset: that is up to `animate`,
         * focus and the screen.
         */
        open: { type: Boolean, default: undefined },
        /**
         * The card does not react to the pointer or to `active`, and is no tab stop. A link inside
         * still works, and focus on it opens the card. Do not hide needed text in it.
         */
        disabled: { type: Boolean, default: false },
        /**
         * For a text longer than the panel: the panel becomes the tab stop, so the arrow keys
         * scroll it. Without it the card is the tab stop.
         */
        scrollable: { type: Boolean, default: false },
        /**
         * `false`: no tab stop, for a panel that holds a link or a button. `true`: a tab stop also
         * with `animate="always"`, `open`, or while `active`. Unset: a tab stop where focus is the
         * way to open the card. Has no effect with `scrollable`.
         *
         * @docDefault where focus opens the card
         */
        focusable: { type: Boolean, default: undefined },
        /**
         * Accessible name, for a group around the picture and the text, or around the panel with
         * `scrollable`. Unset: no name.
         */
        label: { type: String, default: undefined },
        /** Tag of the card. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * One element in place of `image`: an icon, a picture, a `UiCard`. What it draws past the
         * card is cut.
         */
        media?: () => VNodeChild;
        /** The panel, best one `UiCard`. A text put straight into it has no padding. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiCardImageHover', element, () => props.color);

        /**
         * Where the one tab stop is: where focus opens the card, or where the arrow keys scroll.
         */
        const tabStop = computed((): 'card' | 'panel' | undefined => {
            const isWaiting = props.animate === 'active' && !props.active;
            // `open` shows the panel even then, so a long text must still be scrolled.
            if (!props.open && (props.disabled || isWaiting)) return undefined;
            if (props.scrollable) return 'panel';
            const isOpenedByFocus = !props.open && (props.animate ?? 'hover') === 'hover';
            return (props.focusable ?? isOpenedByFocus) ? 'card' : undefined;
        });

        useMisuseCheck(() => {
            if (props.scrollable && (props.focusable ?? undefined) !== undefined)
                warn(
                    'UiCardImageHover',
                    '`focusable` does nothing together with `scrollable`: the panel is the tab stop.'
                );
        });

        return () => {
            const own = slots.media?.();
            const stop = { tabindex: 0 };
            const group = props.label?.trim() ? { role: 'group', 'aria-label': props.label } : {};
            const isPanelStop = tabStop.value === 'panel';

            return h(
                (props.as as typeof props.as | null) ?? 'div',
                {
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    ),
                    style: { height: props.height, ...varStyle(vars, props.vars).style },
                    ...(tabStop.value === 'card' && stop),
                    ...(!isPanelStop && group)
                },
                [
                    <div class={uiClass(parts.media)}>
                        {hasContent(own)
                            ? own
                            : props.image && <img {...props.image} alt={props.image.alt} />}
                    </div>,
                    <div class={uiClass(parts.content)} {...(isPanelStop && { ...stop, ...group })}>
                        {slots.default?.()}
                    </div>
                ]
            );
        };
    }
});

/** css-ui's card whose picture grows while a panel comes up. */
export const UiCardImageHover = UiCardImageHoverRaw as unknown as PublicComponent<
    typeof UiCardImageHoverRaw,
    HTMLAttributes
>;

/** What `UiCardImageHover` takes beside the native attributes of its root. */
export type UiCardImageHoverProps = OwnProps<typeof UiCardImageHoverRaw>;
