/**
 * @module
 * css-ui's paper theatre: two to five pictures at different depths behind a frame, the texts in front.
 * A block, or one link. The motion is all css-ui's: nothing here reads the pointer.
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
    slotClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, ownVars, parts, vars } from './UiCardDiorama.options';

/** One plane of the scene. */
export type DioramaLayer = ImageSource & { depth?: number };

/** Two to five planes, the farthest first. */
export type DioramaLayers = readonly [
    DioramaLayer,
    DioramaLayer,
    DioramaLayer?,
    DioramaLayer?,
    DioramaLayer?
];

/** The card as declared: what the API tables read. */
export const UiCardDioramaRaw = defineComponent({
    name: 'UiCardDiorama',
    props: {
        /**
         * The pictures of the scene, two to five, the farthest first. `depth` sets how many steps a
         * picture stands behind the frame: `0` does not move, a larger number moves more, a
         * negative one stands in front. Without it: from the order. The slot `layers` wins.
         *
         * @docType two to five of ImageSource & { depth?: number | undefined }
         */
        layers: {
            type: Array as PropType<
                readonly (DioramaLayer | undefined)[]
            > as PropType<DioramaLayers>,
            default: undefined
        },
        /** Small text above the title: the place, the date, the kind. Unset: not drawn. */
        overline: { type: String, default: undefined },
        /** The title. The slot `title` wins. Unset: not drawn. */
        title: { type: String, default: undefined },
        /**
         * Level of the heading, 1 to 6. The size stays the same. No effect on a link card, whose
         * title is no heading.
         */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** Turned to the other side. */
        reverse: { type: Boolean, default: false },
        /** An upright window, 3 to 4. Without it 4 to 3, lying. */
        portrait: { type: Boolean, default: false },
        /**
         * Engaged, the card sways from side to side and does not turn to face you. It moves only
         * with `animate`.
         */
        drift: { type: Boolean, default: false },
        /** Colour role of the frame. Unset: a light tone of the page. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the card is engaged: on hover and keyboard focus, while `active`, always, or `once`
         * for one sway there and back, only with `drift`. Unset: it stays turned.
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
         * The card does not react. A link card loses its link; on any other card links inside still
         * work.
         */
        disabled: { type: Boolean, default: false },
        /** Tag of the card. Ignored when it is a link. */
        as: { type: String as PropType<'article' | 'div'>, default: 'article' },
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
        /**
         * Your own scene in place of the pictures: `<svg>`, `<video>`, `<img>` or a `<div>` with a
         * background, the farthest first. Each gets css-ui's class by itself.
         */
        layers?: () => VNodeChild;
        /** The small line above the title, in place of `overline`. */
        overline?: () => VNodeChild;
        /** What stands inside the title, in place of `title`. */
        title?: () => VNodeChild;
        /**
         * Text after the title. Put it in elements, `<p>`, or `<span>` in a link card: bare words
         * have no space above and do not move with the scene.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardDiorama', tag: 'article' });

        useColorCheck('UiCardDiorama', element, () => props.color);

        useNameCheck('UiCardDiorama', element, root);

        useNestedControlCheck('UiCardDiorama', element, root);

        /**
         * How many pictures of the prop the last render drew; `undefined` where it drew none of
         * them.
         */
        let pictureCount: number | undefined;

        useMisuseCheck(() => {
            if (pictureCount !== undefined && (pictureCount < 2 || pictureCount > 5))
                warn(
                    'UiCardDiorama',
                    `\`layers\` takes two to five pictures, and got ${pictureCount}.`
                );
            if (props.animate === 'once' && !props.drift)
                warn(
                    'UiCardDiorama',
                    '`animate="once"` needs `drift`: without it the card stays engaged.'
                );
        });

        /** The planes. css-ui reads their depth off their order, so nothing stands between them. */
        const drawLayers = (): VNodeChild => {
            const own = slots.layers?.();
            pictureCount = undefined;
            if (hasContent(own)) return slotClass(own, parts.layer);
            // A gap is a picture that is not there yet, or that the app left out.
            const pictures = present(props.layers as readonly DioramaLayer[] | null | undefined);
            pictureCount = props.layers ? pictures.length : undefined;
            return pictures.map(({ depth, ...picture }) => (
                <img
                    {...picture}
                    alt={picture.alt}
                    {...varStyle(ownVars, { depth })}
                    class={uiClass(parts.layer)}
                />
            ));
        };

        /** The texts in front. Inside a link only text-level elements may stand. */
        const drawContent = (): VNodeChild => {
            const { isLink } = root.value;
            const title = orText(slots.title?.(), props.title);
            const rest = slots.default?.();
            const overline = orText(slots.overline?.(), props.overline);
            const hasOverline = hasContent(overline);
            const hasTitle = hasContent(title);
            const titleTag = isLink ? 'strong' : headingTag(props.headingLevel, 'UiCardDiorama');
            return (
                (hasOverline || hasTitle || hasContent(rest)) &&
                h(
                    isLink ? 'span' : 'div',
                    { key: 'content', class: uiClass(parts.content) },
                    inPlaces([
                        hasOverline &&
                            h(
                                isLink ? 'span' : 'p',
                                { key: 'overline', class: uiClass(parts.overline) },
                                [overline]
                            ),
                        hasTitle &&
                            h(titleTag, { key: 'title', class: uiClass(parts.title) }, [title]),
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
                [drawLayers(), drawContent()]
            );
        };
    }
});

/** css-ui's paper theatre. A block, or one link with `href` or `to`. */
export const UiCardDiorama = UiCardDioramaRaw as unknown as PublicComponent<
    typeof UiCardDioramaRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardDiorama` takes beside the native attributes of its root. */
export type UiCardDioramaProps = OwnProps<typeof UiCardDioramaRaw>;
