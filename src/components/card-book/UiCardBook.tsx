/**
 * @module
 * css-ui's card posed as a book, as a block or as one link: a cover and a spine from one title and
 * one picture, turned towards the reader.
 */
import {
    type AnchorHTMLAttributes,
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    useColorCheck,
    useMisuseCheck,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    inPlaces,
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
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiCardBook.options';

/** The card as declared: what the API tables read. */
export const UiCardBookRaw = defineComponent({
    name: 'UiCardBook',
    props: {
        /**
         * The title: a heading on the cover, and the text down the spine. Keep it short: a long one
         * runs over the other texts of the cover and is cut on the spine.
         */
        title: { type: String, required: true },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * A shorter title for the spine. An empty text leaves the spine without one. Unset:
         * `title`.
         *
         * @docDefault title
         */
        spineTitle: { type: String, default: undefined },
        /**
         * Small text at the top of the cover: the author, the volume. The slot `overline` wins.
         * Unset: none.
         */
        overline: { type: String, default: undefined },
        /**
         * The picture of the cover. It gives the book its size, unless the book has a width of its
         * own. Give `alt: ''` when the title says enough. Unset: the slot `media` must hold a
         * picture or a video.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * The picture of the spine, cropped to fill it. Its `alt` is never read out. Unset:
         * `image`; without that either, the spine has no picture.
         *
         * @docDefault image
         */
        spineImage: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * Colour role. The book paints nothing with it by itself: tint it with `overlay-color` in
         * `vars`. Unset: no role.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the book turns further: on hover and keyboard focus, while `active`, or always.
         * Unset: it keeps its resting pose.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         */
        active: { type: Boolean, default: false },
        /** The book does not turn. As a link it also cannot be followed or reached with Tab. */
        disabled: { type: Boolean, default: false },
        /** Tag of the book. Ignored when the book is a link. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** Makes the whole book one link. Put no other link or button in it. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** What stands at the top of the cover, in place of `overline`. */
        overline?: () => VNodeChild;
        /**
         * What stands inside the heading on the cover, in place of `title`. The spine keeps the
         * text.
         */
        title?: () => VNodeChild;
        /** A short text in the middle of the cover, under the title. */
        default?: () => VNodeChild;
        /** The cover's picture with a style of its own, or a video, in place of `image`. */
        media?: () => VNodeChild;
        /** Bottom right of the cover: a publisher's mark, a price. */
        footer?: () => VNodeChild;
        /**
         * An icon at the foot of the spine, as wide as the spine. It gets css-ui's class by itself.
         */
        icon?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardBook', tag: 'div' });

        useColorCheck('UiCardBook', element, () => props.color);

        useNameCheck('UiCardBook', element, root);

        useNestedControlCheck('UiCardBook', element, root);

        /** Whether the last render drew a picture or a video on the cover. */
        let hasCover = false;

        useMisuseCheck(() => {
            if (!hasCover)
                warn(
                    'UiCardBook',
                    'give it an `image`, or a picture or video in the slot `media`: it gives the book its size.'
                );
        });

        /** The front, with everything a reader and a screen reader get. */
        const drawCover = (): VNodeChild => {
            const overline = orText(slots.overline?.(), props.overline);
            const mediaSlot = slots.media?.();
            const media = hasContent(mediaSlot)
                ? slotClass(mediaSlot, parts.media)
                : props.image && (
                      <img {...props.image} alt={props.image.alt} class={uiClass(parts.media)} />
                  );
            hasCover = hasContent(media);
            const footer = slots.footer?.();
            return h(
                'div',
                { class: uiClass(parts.cover) },
                inPlaces([
                    hasContent(overline) && (
                        <div key="header" class={uiClass(parts.header)}>
                            {overline}
                        </div>
                    ),
                    <div key="content" class={uiClass(parts.content)}>
                        {h(
                            headingTag(props.headingLevel, 'UiCardBook'),
                            { class: uiClass(parts.title) },
                            [orText(slots.title?.(), props.title)]
                        )}
                        {slots.default?.()}
                    </div>,
                    media,
                    hasContent(footer) && (
                        <div key="footer" class={uiClass(parts.footer)}>
                            {footer}
                        </div>
                    )
                ])
            );
        };

        /** The spine repeats the cover, so a screen reader passes it by. */
        const drawSpine = (): VNodeChild => {
            const title = props.spineTitle ?? props.title;
            const picture = props.spineImage ?? props.image;
            const icon = slots.icon?.();
            return h(
                'div',
                { class: uiClass(parts.spine), 'aria-hidden': 'true' },
                inPlaces([
                    hasContent(title) && <div class={uiClass(parts.header)}>{title}</div>,
                    picture && <img {...picture} alt="" class={uiClass(parts.background)} />,
                    hasContent(icon) && (
                        <div class={uiClass(parts.footer)}>{slotClass(icon, parts.icon)}</div>
                    )
                ])
            );
        };

        return () => {
            const { tag, attrs, isLink, isActive } = root.value;
            return h(
                tag,
                {
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, {
                            ...props,
                            active: isActive,
                            // A link that is off says so by its ARIA state, which css-ui reads.
                            disabled: props.disabled && !isLink
                        }),
                        roleClass(props.color)
                    )
                },
                // The part that turns.
                [
                    <div>
                        {drawCover()}
                        {drawSpine()}
                    </div>
                ]
            );
        };
    }
});

/** css-ui's card posed as a book. A block, or one link with `href` or `to`. */
export const UiCardBook = UiCardBookRaw as unknown as PublicComponent<
    typeof UiCardBookRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardBook` takes beside the native attributes of its root. */
export type UiCardBookProps = OwnProps<typeof UiCardBookRaw>;
