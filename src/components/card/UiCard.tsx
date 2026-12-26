/**
 * @module
 * css-ui's card, as a block or as one link: its sections written from props and slots, with one
 * free slot directly under its root.
 */
import {
    type AnchorHTMLAttributes,
    defineComponent,
    h,
    type HTMLAttributes,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNode,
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
    borderKeys,
    type CardBorder,
    classProp,
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
    type ImageSource,
    neverShows,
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
import { options, parts, vars } from './UiCard.options';

/** The rows of the root, and the two that belong to a row of buttons inside it. */
const { actionsAlign, cornerColumn, ...rootRows } = options;

/** An svg or a picture is an icon. A component may be a button, so it gets nothing by itself. */
const iconClass = ({ type }: VNode): string | undefined =>
    type === 'svg' || type === 'img' ? parts.icon : undefined;

/** In the alert everything is an icon but a picture, which css-ui sizes by itself. */
const alertClass = ({ type }: VNode): string | undefined =>
    type === 'img' ? undefined : parts.icon;

/** A picture, with css-ui's classes if it has any. */
const drawPicture = (picture: ImageSource, ...classes: string[]): VNode => (
    <img {...picture} alt={picture.alt} {...classProp(classes)} />
);

/** The card as declared: what the API tables read. */
export const UiCardRaw = defineComponent({
    name: 'UiCard',
    props: {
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
        /** Large corners, on the pictures too. Unset: css-ui's small ones. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Blurs what is behind the card. Only seen with `outlined`, `plain` or `transparent`. */
        blurred: { type: Boolean, default: false },
        /**
         * A line on one side or on all, always, while `active`, or on hover and keyboard focus. Give
         * a list for several sides. Unset: none.
         */
        border: {
            type: [Object, Array] as PropType<CardBorder | readonly CardBorder[]>,
            default: undefined
        },
        /**
         * Colour role. Unset: the page's surface and text. A button inside needs a role of its own,
         * or it is lost on the card.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the card answers: on hover and keyboard focus, while `active`, or always. Unset: it
         * stays still.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** The engaged card moves down instead of rising. Needs `animate`. */
        pushDown: { type: Boolean, default: false },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Borders with `when: 'active'` answer to it too.
         */
        active: { type: Boolean, default: false },
        /**
         * The card does not react. A link card loses its link; on any other card, links and buttons
         * inside still work.
         */
        disabled: { type: Boolean, default: false },
        /** Tag of the card. Ignored when the card is a link. */
        as: { type: String as PropType<'div' | 'article' | 'section' | 'li'>, default: 'div' },
        /** Makes the whole card one link. Put no other link or button in it. */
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
        /** The heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** A quiet line under the title, never a heading. The slot `subtitle` wins. Unset: none. */
        subtitle: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * Where the title stands. `header`: in the row on top, with the subtitle inside the heading.
         * It writes no class. Unset: in the content.
         *
         * @docDefault content
         */
        titlePlacement: { type: String as PropType<'content' | 'header'>, default: undefined },
        /** A picture above or beside the text; `alt` is required. Unset: none. */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * A picture behind the text: add `overlay`, or the text may not be readable. Unset: none.
         */
        background: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * A second picture, shown over `image` or `background` while the card is engaged. Needs
         * `animate`. Unset: none.
         */
        activeImage: { type: Object as PropType<ImageSource>, default: undefined },
        /** The picture grows a little while the card is engaged. Needs `animate`. */
        mediaZoom: { type: Boolean, default: false },
        /** A dark layer over `background`, with white text on it. */
        overlay: { type: Boolean, default: false },
        /**
         * How the sections lie. `media-left` and `media-right` put the picture beside the text.
         * Unset: one under the other. Beside a picture, a header or footer that comes later draws the
         * content anew: a slot that always holds something avoids it.
         *
         * @docDefault column
         */
        direction: {
            type: String as PropType<OptionValue<typeof options, 'direction'>>,
            default: undefined
        },
        /** Where the slot `alert` stands. Unset: css-ui gives the slot no place. */
        alert: {
            type: String as PropType<OptionValue<typeof options, 'alert'>>,
            default: undefined
        },
        /** Centres the alert in its column. */
        alertCentered: { type: Boolean, default: false },
        /**
         * Where the slot `actions` stands. It writes no class. Unset: in the footer.
         *
         * @docDefault footer
         */
        actionsPlacement: {
            type: String as PropType<'footer' | 'header' | 'content'>,
            default: undefined
        },
        /**
         * Where the actions stand in their row. In the header it moves the title too. Unset: at the
         * start.
         *
         * @docDefault start
         */
        actionsAlign: {
            type: String as PropType<OptionValue<typeof options, 'actionsAlign'>>,
            default: undefined
        },
        /** Stacks what is in the slot `corner`. */
        cornerColumn: { type: Boolean, default: false },
        /** Attributes for the content section, `class` and `style` included. Unset: none. */
        contentAttrs: { type: Object as PropType<HTMLAttributes>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The text of the card, after title and subtitle. */
        default?: () => VNodeChild;
        /** What stands inside the heading. */
        title?: () => VNodeChild;
        /** What stands inside the subtitle. */
        subtitle?: () => VNodeChild;
        /** First in the top row; an `<svg>` or `<img>` becomes an icon. */
        header?: () => VNodeChild;
        /** First in the bottom row, before the actions. */
        footer?: () => VNodeChild;
        /**
         * Buttons and icons, placed by `actionsPlacement`. An `<svg>` or `<img>` becomes an icon.
         */
        actions?: () => VNodeChild;
        /**
         * Icons or buttons pinned to the upper end corner; they take no room, so keep the text beside
         * them short. An `<svg>` or `<img>` becomes an icon.
         */
        corner?: () => VNodeChild;
        /** An icon in a column of its own. Needs the prop `alert`. */
        alert?: () => VNodeChild;
        /** A video, or a `<div>` around pictures, after `image`. */
        media?: () => VNodeChild;
        /** A video or picture behind the text, after `background`. */
        background?: () => VNodeChild;
        /**
         * Free content directly under the card, after the pictures and before the text: belts,
         * ribbons, shapes, sections of your own.
         */
        root?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCard', tag: 'div' });

        useColorCheck('UiCard', element, () => props.color);

        useNameCheck('UiCard', element, root);

        useNestedControlCheck('UiCard', element, root);

        /** Whether the last render drew the slot `alert`. */
        let hasAlert = false;

        useMisuseCheck(() => {
            if (hasAlert && !props.alert)
                warn(
                    'UiCard',
                    'the slot `alert` has no place: set `alert` to `top`, `bottom`, `left` or `right`.'
                );
            if (props.animate) return;
            const waiting = {
                pushDown: props.pushDown,
                mediaZoom: props.mediaZoom,
                activeImage: props.activeImage
            };
            for (const [option, isSet] of Object.entries(waiting))
                if (isSet) warn('UiCard', neverShows(`\`${option}\``));
        });

        /** css-ui's column for an icon. */
        const drawAlert = (): VNodeChild => {
            const alert = slots.alert?.();
            hasAlert = hasContent(alert);
            return (
                hasAlert && <div class={uiClass(parts.alert)}>{slotClass(alert, alertClass)}</div>
            );
        };

        /** What lies behind the text. The second picture is here only when there is no first one. */
        const drawBackground = (): VNodeChild[] => [
            props.background && drawPicture(props.background, parts.background),
            slotClass(slots.background?.(), parts.background),
            props.activeImage &&
                !props.image &&
                drawPicture(props.activeImage, parts.background, parts.showOnActive)
        ];

        /** The picture above or beside the text: in a box, where css-ui has to cut or stack it. */
        const drawImage = (): VNodeChild => {
            if (!props.image) return undefined;
            if (!props.mediaZoom && !props.activeImage)
                return drawPicture(props.image, parts.media);
            return (
                <div class={uiClass(parts.media)}>
                    {drawPicture(props.image)}
                    {props.activeImage && drawPicture(props.activeImage, parts.showOnActive)}
                </div>
            );
        };

        /** The app's own media. It grows only inside a box. */
        const drawMedia = (): VNodeChild => {
            const media = slots.media?.();
            if (!props.mediaZoom) return slotClass(media, parts.media);
            return hasContent(media) && <div class={uiClass(parts.media)}>{media}</div>;
        };

        /** The heading, with the subtitle inside it when given one. */
        const drawHeading = (title: VNodeChild, subtitle?: VNodeChild): VNodeChild =>
            h(headingTag(props.headingLevel, 'UiCard'), { class: uiClass(parts.title) }, [
                title,
                hasContent(subtitle) && [
                    ' ',
                    <span class={uiClass(parts.subtitle)}>{subtitle}</span>
                ]
            ]);

        /**
         * Header, content and footer. Each has a key: the content keeps its state, and what the user
         * typed in it, when another section comes later.
         */
        const drawSections = (): VNodeChild[] => {
            const title = orText(slots.title?.(), props.title);
            const hasTitle = hasContent(title);
            const isTitleInHeader = hasTitle && props.titlePlacement === 'header';

            const subtitle = orText(slots.subtitle?.(), props.subtitle);

            const actionsSlot = slots.actions?.();
            const align = optionClasses({ actionsAlign }, props);
            /** Where the actions stand; nowhere when there are none. */
            const place = hasContent(actionsSlot) && (props.actionsPlacement ?? 'footer');
            const actions = place && (
                <div class={uiClass(parts.actions, place === 'content' && align)}>
                    {slotClass(actionsSlot, iconClass)}
                </div>
            );

            const header = [
                slotClass(slots.header?.(), iconClass),
                isTitleInHeader && drawHeading(title, subtitle),
                place === 'header' && actions
            ];
            const content = [
                hasTitle && !isTitleInHeader && drawHeading(title),
                hasContent(subtitle) && !isTitleInHeader && (
                    <div class={uiClass(parts.subtitle)}>{subtitle}</div>
                ),
                slots.default?.(),
                place === 'content' && actions
            ];
            const footer = [slots.footer?.(), place === 'footer' && actions];

            return [
                hasContent(header) && (
                    <div key="header" class={uiClass(parts.header, place === 'header' && align)}>
                        {inPlaces(header)}
                    </div>
                ),
                hasContent(content) &&
                    h(
                        'div',
                        mergeProps(
                            { key: 'content', class: uiClass(parts.content) },
                            { ...props.contentAttrs }
                        ),
                        inPlaces(content)
                    ),
                hasContent(footer) && (
                    <div key="footer" class={uiClass(parts.footer, place === 'footer' && align)}>
                        {footer}
                    </div>
                )
            ];
        };

        /** The sections, in one plain box where they are a column beside something else. */
        const drawText = (): VNodeChild[] => {
            const sections = drawSections();
            const isBeside =
                props.direction === 'media-left' ||
                props.direction === 'media-right' ||
                props.alert === 'left' ||
                props.alert === 'right';
            return isBeside && sections.filter(Boolean).length > 1
                ? [h('div', { key: 'text' }, inPlaces(sections))]
                : sections;
        };

        /** What is pinned to the corner. */
        const drawCorner = (): VNodeChild => {
            const corner = slots.corner?.();
            return (
                hasContent(corner) && (
                    <div class={uiClass(parts.corner, optionClasses({ cornerColumn }, props))}>
                        {slotClass(corner, iconClass)}
                    </div>
                )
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
                        optionClasses(rootRows, {
                            ...props,
                            border: borderKeys(props.border),
                            active: isActive,
                            // A link that is off says so by its ARIA state, which css-ui reads.
                            disabled: props.disabled && !isLink
                        }),
                        roleClass(props.color)
                    )
                },
                inPlaces([
                    drawAlert(),
                    ...drawBackground(),
                    drawImage(),
                    drawMedia(),
                    slots.root?.(),
                    ...drawText(),
                    drawCorner()
                ])
            );
        };
    }
});

/** css-ui's card. A block, or one link with `href` or `to`. */
export const UiCard = UiCardRaw as unknown as PublicComponent<
    typeof UiCardRaw,
    AnchorHTMLAttributes
>;

/** What `UiCard` takes beside the native attributes of its root. */
export type UiCardProps = OwnProps<typeof UiCardRaw>;
