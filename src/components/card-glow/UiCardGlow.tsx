/**
 * @module
 * css-ui's card with light on its edge, as a block or as one link: at rest a short light goes
 * around it, engaged the edge opens into a ring.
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
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiCardGlow.options';

/** The card as declared: what the API tables read. */
export const UiCardGlowRaw = defineComponent({
    name: 'UiCardGlow',
    props: {
        /**
         * Where the light is. `edge`: one colour on the edge. `spectrum`: every hue, from the
         * role's own and around. `backlit`: none on the edge, a soft one behind the card. Unset
         * looks like `edge`.
         *
         * @docDefault edge
         */
        glow: { type: String as PropType<OptionValue<typeof options, 'glow'>>, default: undefined },
        /**
         * Holds the light where it is; the ring still opens. Use it to let people stop the motion.
         * Without it the light moves whenever `animate` is set.
         */
        paused: { type: Boolean, default: false },
        /**
         * A short label with a point of light: over the title, or beside the icon when the slot
         * `icon` is used. The slot `overline` wins. Unset: none.
         */
        overline: { type: String, default: undefined },
        /** The heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** A quiet line under the title, never a heading. The slot `subtitle` wins. Unset: none. */
        subtitle: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** The picture at the top; `alt` is required. The slot `media` wins. Unset: none. */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /** Round corners, which the light follows. Unset: css-ui's soft ones. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /**
         * `flat`: no shadow and no light on the page, so `glow="backlit"` shows no light at rest.
         * Unset: css-ui's shadow.
         */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /**
         * Colour role of the light; the body keeps the page's surface. Unset: the light has the
         * colour of the text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Any word makes the light travel; it says when the ring opens: on hover and keyboard
         * focus, while `active`, always, or `once`: open, one turn, then still. Unset: the light
         * rests and nothing reacts.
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
        /**
         * No light and no reaction. A link loses its address and is announced as disabled; on any
         * other card it is only a look, and what is inside still works.
         */
        disabled: { type: Boolean, default: false },
        /** Tag of the card. Ignored when the card is a link. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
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
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** A video or a box of pictures, in place of `image`. It gets css-ui's class by itself. */
        media?: () => VNodeChild;
        /**
         * The whole header row. With it the slot `icon` is not drawn, and the overline stands over
         * the title.
         */
        header?: () => VNodeChild;
        /**
         * An svg, a picture or an icon component, in the header row beside the overline. It gets
         * css-ui's class by itself.
         */
        icon?: () => VNodeChild;
        /** What stands inside the label, in place of `overline`. */
        overline?: () => VNodeChild;
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /**
         * What stands inside the quiet line, in place of `subtitle`. Text and inline elements only.
         */
        subtitle?: () => VNodeChild;
        /** The text, after title and subtitle. */
        default?: () => VNodeChild;
        /** The bottom row, for buttons. */
        footer?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardGlow', tag: 'div' });

        useColorCheck('UiCardGlow', element, () => props.color);

        useNameCheck('UiCardGlow', element, root);

        useNestedControlCheck('UiCardGlow', element, root);

        /** The picture at the top, or what the app puts there. */
        const drawMedia = (): VNodeChild => {
            const media = slots.media?.();
            if (hasContent(media)) return slotClass(media, parts.media);
            return (
                props.image && (
                    <img {...props.image} alt={props.image.alt} class={uiClass(parts.media)} />
                )
            );
        };

        /** Header, content and footer, each with a key: the text keeps its state when another comes later. */
        const drawSections = (): VNodeChild[] => {
            const header = slots.header?.();
            const icon = slots.icon?.();
            const overline = orText(slots.overline?.(), props.overline);
            const title = orText(slots.title?.(), props.title);
            const subtitle = orText(slots.subtitle?.(), props.subtitle);
            const footer = slots.footer?.();
            const isIconRow = !hasContent(header) && hasContent(icon);
            const tag = hasContent(overline) && (
                <span class={uiClass(parts.overline)}>{overline}</span>
            );
            const row = isIconRow ? inPlaces([slotClass(icon, parts.icon), tag]) : header;
            const content = [
                !isIconRow && tag,
                hasContent(title) &&
                    h(
                        headingTag(props.headingLevel, 'UiCardGlow'),
                        { class: uiClass(parts.title) },
                        [title]
                    ),
                hasContent(subtitle) && <p class={uiClass(parts.subtitle)}>{subtitle}</p>,
                slots.default?.()
            ];
            return [
                hasContent(row) && (
                    <div key="header" class={uiClass(parts.header)}>
                        {row}
                    </div>
                ),
                hasContent(content) &&
                    h('div', { key: 'content', class: uiClass(parts.content) }, inPlaces(content)),
                hasContent(footer) && (
                    <div key="footer" class={uiClass(parts.footer)}>
                        {footer}
                    </div>
                )
            ];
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
                inPlaces([drawMedia(), ...drawSections()])
            );
        };
    }
});

/** css-ui's card with light on its edge. A block, or one link with `href` or `to`. */
export const UiCardGlow = UiCardGlowRaw as unknown as PublicComponent<
    typeof UiCardGlowRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardGlow` takes beside the native attributes of its root. */
export type UiCardGlowProps = OwnProps<typeof UiCardGlowRaw>;
