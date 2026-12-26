/**
 * @module
 * One tile of a `UiPanelBento`: three texts and a drawing or a picture, as a block or as one link.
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
    useMisuseCheck,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    inPlaces,
    hasContent,
    type HeadingLevel,
    headingTag,
    type ImageSource,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicComponent,
    takesWordsOf,
    type To,
    uiClass,
    warn
} from '../../internal/index';
import { isOnlyScenes } from './only-scenes';
import { parts as gridParts } from './UiPanelBento.options';
import { options, parts } from './UiPanelBentoTile.options';

/** The tile as declared: what the API tables read. */
export const UiPanelBentoTileRaw = defineComponent({
    name: 'UiPanelBentoTile',
    props: {
        /** Small line above the title. Unset: not drawn. */
        overline: { type: String, default: undefined },
        /** The title. The slot `title` wins. Unset: not drawn. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** The text under the title. Unset: not drawn. */
        text: { type: String, default: undefined },
        /**
         * A picture that fills the media, cropped. The slot `media` wins. Unset: no picture.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * Where the media stands: before or after the texts. Unset: after them.
         *
         * @docDefault bottom
         */
        mediaPlacement: { type: String as PropType<'top' | 'bottom'>, default: undefined },
        /**
         * Size in the grid: two columns, two rows, or both. One `span` on any tile turns css-ui's own
         * arrangement off for all. Unset: the grid arranges three to eight tiles without a hole, the
         * first one large.
         */
        span: { type: String as PropType<OptionValue<typeof options, 'span'>>, default: undefined },
        /** Painted in the colour role: for the one tile to point out. */
        filled: { type: Boolean, default: false },
        /**
         * `always` engages this tile whatever the grid's `animate` is: its scene plays once and its
         * edge stays lit until you take it away. Unset: follows the grid.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look. The
         * `animate` is that of the grid.
         */
        active: { type: Boolean, default: false },
        /** The tile does not react and stays readable. A link tile loses its address. */
        disabled: { type: Boolean, default: false },
        /** Tag of the tile; `li` in a grid with `as="ul"`. Ignored when it is a link. */
        as: { type: String as PropType<'div' | 'article' | 'li'>, default: 'div' },
        /**
         * Makes the whole tile one link. Put no other link or button in it. Unset: not a link.
         */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. The
         * `animate` is that of the grid. Unset: not marked.
         */
        current: { type: Boolean, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The small line above the title, in place of `overline`. */
        overline?: () => VNodeChild;
        /** What stands inside the heading. In a list, put the link here. */
        title?: () => VNodeChild;
        /**
         * More content after the text, for example a button. css-ui gives it no look of its own.
         */
        default?: () => VNodeChild;
        /**
         * What stands in the media: a `UiPanelBentoScene`, a picture or a video. With only scenes in
         * it, screen readers skip it.
         */
        media?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiPanelBentoTile', tag: 'div' });

        useNameCheck('UiPanelBentoTile', element, root);

        useNestedControlCheck('UiPanelBentoTile', element, root);

        useMisuseCheck(() => {
            const grid = element.value?.parentElement;
            if (!grid?.classList.contains(gridParts.root)) {
                warn(
                    'UiPanelBentoTile',
                    'must be a direct child of `UiPanelBento`, which counts its tiles.'
                );
                return;
            }
            if ((grid.tagName === 'UL') !== (element.value?.tagName === 'LI'))
                warn(
                    'UiPanelBentoTile',
                    '`as="ul"` on the grid and `as="li"` on every tile belong together. In a list, put a link inside the tile.'
                );
        });

        /** The box of the media, or nothing without a scene or a picture. */
        const drawMedia = (): VNodeChild => {
            const own = slots.media?.();
            const { image } = props;
            if (hasContent(own))
                return (
                    <div
                        key="media"
                        class={uiClass(parts.media)}
                        {...(isOnlyScenes(own) && { 'aria-hidden': 'true' })}
                    >
                        {own}
                    </div>
                );
            return (
                image && (
                    <div key="media" class={uiClass(parts.media)}>
                        <img {...image} alt={image.alt} />
                    </div>
                )
            );
        };

        return () => {
            const { tag, attrs, isLink } = root.value;
            const overline = orText(slots.overline?.(), props.overline);
            const title = orText(slots.title?.(), props.title);
            const media = drawMedia();
            const isOnTop = props.mediaPlacement === 'top';
            return h(
                tag,
                {
                    ...attrs,
                    ref: element,
                    class: uiClass(
                        parts.root,
                        // A link that is off says so by its ARIA state, which css-ui reads.
                        optionClasses(options, { ...props, disabled: props.disabled && !isLink })
                    )
                },
                inPlaces([
                    isOnTop && media,
                    hasContent(overline) && (
                        <p key="overline" class={uiClass(parts.overline)}>
                            {overline}
                        </p>
                    ),
                    hasContent(title) &&
                        h(
                            headingTag(props.headingLevel, 'UiPanelBentoTile'),
                            { key: 'title', class: uiClass(parts.title) },
                            [title]
                        ),
                    props.text && (
                        <p key="text" class={uiClass(parts.text)}>
                            {props.text}
                        </p>
                    ),
                    slots.default?.(),
                    !isOnTop && media
                ])
            );
        };
    }
});

/** A tile of css-ui's bento grid. A block, or one link with `href` or `to`. */
export const UiPanelBentoTile = UiPanelBentoTileRaw as unknown as PublicComponent<
    typeof UiPanelBentoTileRaw,
    AnchorHTMLAttributes
>;

/** What `UiPanelBentoTile` takes beside the native attributes of its root. */
export type UiPanelBentoTileProps = OwnProps<typeof UiPanelBentoTileRaw>;
