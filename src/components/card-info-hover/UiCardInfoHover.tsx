/**
 * @module
 * css-ui's card whose text is hidden until it opens: an icon, a title, the text, and the one tab
 * stop that lets the keyboard open or scroll it.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNode,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    inPlaces,
    borderKeys,
    type CardBorder,
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
    type ImageSource,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiCardInfoHover.options';

/** Everything in the icon's place is an icon but a picture, which css-ui sizes by itself. */
const iconClass = ({ type }: VNode): string | undefined =>
    type === 'img' ? undefined : parts.icon;

/** The card as declared: what the API tables read. */
export const UiCardInfoHoverRaw = defineComponent({
    name: 'UiCardInfoHover',
    props: {
        /**
         * The heading. The slot `title` wins. Unset: no heading; then give an icon, or the text
         * stands too high.
         */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * A picture in the icon's place, cut to a square; `alt` is required. The slot `icon` wins.
         * Unset: none.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * Fill and border. Unset: filled with the role, or with the page's surface.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /** Depth. Unset: css-ui's shadow. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** Large corners. Unset: css-ui's small ones. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Blurs what is behind the card. Only seen with `outlined`, `plain` or `transparent`. */
        blurred: { type: Boolean, default: false },
        /**
         * A line on one side or on all, always, while `active`, or on hover and keyboard focus.
         * Give a list for several sides. Unset: none.
         */
        border: {
            type: [Object, Array] as PropType<CardBorder | readonly CardBorder[]>,
            default: undefined
        },
        /** Colour role. Unset: the page's surface and text. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the card opens: on hover and keyboard focus, while `active`, or always. On a touch
         * screen `hover` is open from the start. Unset: only on focus.
         *
         * @docDefault only on focus
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Here it opens the card, and draws borders with `when: 'active'`.
         */
        active: { type: Boolean, default: false },
        /**
         * The card does not react to the pointer or to `active`, and is no tab stop. A link inside
         * still works, and focus on it opens the card. Do not hide needed text in it.
         */
        disabled: { type: Boolean, default: false },
        /**
         * For a text longer than its room: the text becomes the tab stop, so the arrow keys scroll
         * it. Without it the card is the tab stop.
         */
        scrollable: { type: Boolean, default: false },
        /**
         * `false`: no tab stop, for a text that holds a link or a button. `true`: a tab stop also
         * with `animate="always"` or while `active`. Unset: a tab stop where focus is the way to
         * open the card. Has no effect with `scrollable`.
         *
         * @docDefault where focus opens the card
         */
        focusable: { type: Boolean, default: undefined },
        /**
         * Accessible name, for a group around the whole card, or around the text with `scrollable`.
         * Unset: no name.
         */
        label: { type: String, default: undefined },
        /** Tag of the card. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * One svg or icon component, in place of `image`. It gets css-ui's icon class by itself; an
         * `<img>` gets none.
         */
        icon?: () => VNodeChild;
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /** The hidden text. Give elements such as `<p>`. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiCardInfoHover', element, () => props.color);

        /** Where the one tab stop is: where focus opens the card, or where the arrow keys scroll. */
        const findTabStop = (hasText: boolean): 'card' | 'text' | undefined => {
            const isWaiting = props.animate === 'active' && !props.active;
            if (!hasText || props.disabled || isWaiting) return undefined;
            if (props.scrollable) return 'text';
            const isOpenedByFocus = (props.animate ?? 'hover') === 'hover';
            return (props.focusable ?? isOpenedByFocus) ? 'card' : undefined;
        };

        useMisuseCheck(() => {
            if (props.scrollable && (props.focusable ?? undefined) !== undefined)
                warn(
                    'UiCardInfoHover',
                    '`focusable` does nothing together with `scrollable`: the text is the tab stop.'
                );
        });

        return () => {
            const iconSlot = slots.icon?.();
            const icon = hasContent(iconSlot)
                ? slotClass(iconSlot, iconClass)
                : props.image && <img {...props.image} alt={props.image.alt} />;
            const title = orText(slots.title?.(), props.title);
            const text = slots.default?.();

            const tabStop = findTabStop(hasContent(text));
            const stop = { tabindex: 0 };
            const group = props.label?.trim() ? { role: 'group', 'aria-label': props.label } : {};

            return h(
                (props.as as typeof props.as | null) ?? 'div',
                {
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...props, border: borderKeys(props.border) }),
                        roleClass(props.color)
                    ),
                    ...varStyle(vars, props.vars),
                    ...(tabStop === 'card' && stop),
                    ...(tabStop !== 'text' && group)
                },
                inPlaces([
                    icon && (
                        <div key="icon" class={uiClass(parts.iconWrapper)}>
                            {icon}
                        </div>
                    ),
                    hasContent(title) && (
                        <div key="header" class={uiClass(parts.header)}>
                            {h(
                                headingTag(props.headingLevel, 'UiCardInfoHover'),
                                { class: uiClass(parts.title) },
                                [title]
                            )}
                        </div>
                    ),
                    hasContent(text) && (
                        <div
                            key="content"
                            class={uiClass(parts.content)}
                            {...(tabStop === 'text' && { ...stop, ...group })}
                        >
                            {text}
                        </div>
                    )
                ])
            );
        };
    }
});

/** css-ui's card whose text waits until it opens. */
export const UiCardInfoHover = UiCardInfoHoverRaw as unknown as PublicComponent<
    typeof UiCardInfoHoverRaw,
    HTMLAttributes
>;

/** What `UiCardInfoHover` takes beside the native attributes of its root. */
export type UiCardInfoHoverProps = OwnProps<typeof UiCardInfoHoverRaw>;
