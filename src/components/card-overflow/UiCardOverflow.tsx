/**
 * @module
 * css-ui's card with a picture larger than itself: one wide block with a cut-out figure that leaves
 * it above and below.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck } from '../../composables/index';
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
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiCardOverflow.options';

/** A picture from its slot, or from its prop. */
const drawPicture = (
    content: VNodeChild,
    picture: ImageSource | undefined,
    className: string
): VNodeChild =>
    hasContent(content)
        ? slotClass(content, className)
        : picture && <img {...picture} alt={picture.alt} class={uiClass(className)} />;

/** The card as declared: what the API tables read. */
export const UiCardOverflowRaw = defineComponent({
    name: 'UiCardOverflow',
    props: {
        /** The heading, in large letters. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * The picture that leaves the card, shown whole and in its own size, never taller than
         * twice the card. Use one with a transparent ground. For another width use the slot
         * `media`: the key `width` has no effect here. The slot wins. Unset: none.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * A picture that fills the card, behind everything. Add `overlay`, or the text may not be
         * readable. The slot `background` wins. Unset: none.
         */
        background: { type: Object as PropType<ImageSource>, default: undefined },
        /** A dark layer over `background`, with white text on it. */
        overlay: { type: Boolean, default: false },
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
         * When the card answers: on hover and keyboard focus, while `active`, or always. The
         * picture itself does not move. Unset: it stays still.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Borders with `when: 'active'` answer to it too.
         */
        active: { type: Boolean, default: false },
        /** The card does not react. Only a look: links and buttons inside still work. */
        disabled: { type: Boolean, default: false },
        /** Tag of the card. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /** The text and the action, after the title. */
        default?: () => VNodeChild;
        /**
         * The large picture, in place of `image`: an `<img>` with a CSS width, an `<svg>`, or a
         * video. Give a video a CSS width too, or it is as wide as the card.
         */
        media?: () => VNodeChild;
        /** A video or a picture behind the text, in place of `background`. */
        background?: () => VNodeChild;
        /** The top row, beside the picture like the text. */
        header?: () => VNodeChild;
        /** The bottom row, beside the picture like the text. */
        footer?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiCardOverflow', element, () => props.color);

        /** Header, content and footer, each with a key: the text keeps its state when another comes later. */
        const drawSections = (): VNodeChild[] => {
            const header = slots.header?.();
            const title = orText(slots.title?.(), props.title);
            const footer = slots.footer?.();
            const content = [
                hasContent(title) &&
                    h(
                        headingTag(props.headingLevel, 'UiCardOverflow'),
                        { class: uiClass(parts.title) },
                        [title]
                    ),
                slots.default?.()
            ];
            return [
                hasContent(header) && (
                    <div key="header" class={uiClass(parts.header)}>
                        {header}
                    </div>
                ),
                hasContent(content) && (
                    <div key="content" class={uiClass(parts.content)}>
                        {content}
                    </div>
                ),
                hasContent(footer) && (
                    <div key="footer" class={uiClass(parts.footer)}>
                        {footer}
                    </div>
                )
            ];
        };

        return () =>
            h(
                (props.as as string | null) ?? 'div',
                {
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...props, border: borderKeys(props.border) }),
                        roleClass(props.color)
                    )
                },
                inPlaces([
                    drawPicture(slots.background?.(), props.background, parts.background),
                    drawPicture(slots.media?.(), props.image, parts.media),
                    ...drawSections()
                ])
            );
    }
});

/** css-ui's card with a picture larger than itself. */
export const UiCardOverflow = UiCardOverflowRaw as unknown as PublicComponent<
    typeof UiCardOverflowRaw,
    HTMLAttributes
>;

/** What `UiCardOverflow` takes beside the native attributes of its root. */
export type UiCardOverflowProps = OwnProps<typeof UiCardOverflowRaw>;
