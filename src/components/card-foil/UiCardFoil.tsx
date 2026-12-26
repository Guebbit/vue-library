/**
 * @module
 * css-ui's collectible card with foil: a plate with number and rarity, a picture with a seal, and a
 * plate for the texts. A block, or one link.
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
    present,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiCardFoil.options';

/** One fact of the card. */
export interface FoilDetail {
    label: string;
    value: string;
}

/** The card as declared: what the API tables read. */
export const UiCardFoilRaw = defineComponent({
    name: 'UiCardFoil',
    props: {
        /**
         * The number, at the start of the top plate. Unset: not drawn; without `rarity` too there
         * is no top plate.
         */
        number: { type: String, default: undefined },
        /** The rarity, at the end of the top plate. Unset: not drawn. */
        rarity: { type: String, default: undefined },
        /**
         * The picture, cropped to fit; `alt` is required. The slot `media` wins. Unset: no picture.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /** The title, drawn as a heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** A short text under the title. Unset: not drawn. */
        text: { type: String, default: undefined },
        /**
         * A few facts in a row, each a label and its value. Unset or empty: not drawn.
         *
         * @docType readonly { label: string; value: string }[]
         */
        details: { type: Array as PropType<readonly FoilDetail[]>, default: undefined },
        /**
         * The foil: soft `bands`, fine upright `lines`, or `cracked` like broken glass. Unset:
         * `bands`.
         *
         * @docDefault bands
         */
        pattern: {
            type: String as PropType<OptionValue<typeof options, 'pattern'>>,
            default: undefined
        },
        /**
         * One metal in place of the rainbow, with any pattern: the role's colour, silver without a
         * role, or your own with the variable `metal-color`.
         */
        metal: { type: Boolean, default: false },
        /** Foil on the frame and the emblem only: the picture stays as it is. */
        frameOnly: { type: Boolean, default: false },
        /** Colour role of the card and its plates. Unset: the page's surface and text. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the card tilts and shines: on hover and keyboard focus, while `active`, or always.
         * Unset: it stays still.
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
         * The card does not react; at rest it looks the same. A link card loses its link; on any
         * other card links and buttons inside still work.
         */
        disabled: { type: Boolean, default: false },
        /** Tag of the card. Ignored when it is a link. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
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
        /** One `<svg>`, `<video>` or `<img>` in place of `image`. */
        media?: () => VNodeChild;
        /**
         * A sign or two letters in the round seal on the picture's lower corner. Needs a picture.
         * Give an `<svg>` that only decorates `aria-hidden="true"`.
         */
        emblem?: () => VNodeChild;
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /**
         * Last in the text plate, for a link or a button. It brings its own space above and its own
         * colour.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardFoil', tag: 'div' });

        useColorCheck('UiCardFoil', element, () => props.color);

        useNameCheck('UiCardFoil', element, root);

        useNestedControlCheck('UiCardFoil', element, root);

        /** Whether the last render had an emblem and no picture to put it on. */
        let hasLostEmblem = false;

        useMisuseCheck(() => {
            if (hasLostEmblem)
                warn(
                    'UiCardFoil',
                    'the slot `emblem` needs a picture: give `image` or the slot `media`.'
                );
        });

        /** Number and rarity, on the plate at the top. */
        const drawHeader = (): VNodeChild => {
            const hasNumber = hasContent(props.number);
            const hasRarity = hasContent(props.rarity);
            return (
                (hasNumber || hasRarity) && (
                    <div key="header" class={uiClass(parts.header)}>
                        {hasNumber && <span class={uiClass(parts.number)}>{props.number}</span>}
                        {hasRarity && <span class={uiClass(parts.rarity)}>{props.rarity}</span>}
                    </div>
                )
            );
        };

        /** The picture and its seal. Without a picture neither, or css-ui keeps the empty room. */
        const drawMedia = (): VNodeChild => {
            const own = slots.media?.();
            const picture = hasContent(own)
                ? own
                : props.image && <img {...props.image} alt={props.image.alt} />;
            const emblem = slots.emblem?.();
            const hasPicture = hasContent(picture);
            hasLostEmblem = !hasPicture && hasContent(emblem);
            return (
                hasPicture && (
                    <div key="media" class={uiClass(parts.media)}>
                        {picture}
                        {hasContent(emblem) && (
                            <span key="emblem" class={uiClass(parts.emblem)}>
                                {emblem}
                            </span>
                        )}
                    </div>
                )
            );
        };

        const drawDetails = (): VNodeChild => {
            const details = present(props.details);
            return (
                details.length > 0 && (
                    <dl key="details" class={uiClass(parts.details)}>
                        {details.map(({ label, value }) => (
                            <div>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                )
            );
        };

        /** The plate for the texts. css-ui counts on it right after the picture. */
        const drawContent = (): VNodeChild => {
            const title = orText(slots.title?.(), props.title);
            const hasText = hasContent(props.text);
            const details = drawDetails();
            const rest = slots.default?.();
            return (
                (hasContent(title) || hasText || hasContent(details) || hasContent(rest)) &&
                h(
                    'div',
                    { key: 'content', class: uiClass(parts.content) },
                    inPlaces([
                        hasContent(title) &&
                            h(
                                headingTag(props.headingLevel, 'UiCardFoil'),
                                { key: 'title', class: uiClass(parts.title) },
                                [title]
                            ),
                        hasText && (
                            <p key="text" class={uiClass(parts.text)}>
                                {props.text}
                            </p>
                        ),
                        details,
                        rest
                    ])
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
                        optionClasses(options, {
                            ...props,
                            active: isActive,
                            // A link that is off says so by its ARIA state, which css-ui reads.
                            disabled: props.disabled && !isLink
                        }),
                        roleClass(props.color)
                    )
                },
                inPlaces([drawHeader(), drawMedia(), drawContent()])
            );
        };
    }
});

/** css-ui's collectible card with foil. A block, or one link with `href` or `to`. */
export const UiCardFoil = UiCardFoilRaw as unknown as PublicComponent<
    typeof UiCardFoilRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardFoil` takes beside the native attributes of its root. */
export type UiCardFoilProps = OwnProps<typeof UiCardFoilRaw>;
