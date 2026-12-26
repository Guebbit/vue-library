/**
 * @module
 * css-ui's widest event card, from one date: date, picture, a text with its buttons, and icons at the
 * far edge. A block, or one link.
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
    useEventParts,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    inPlaces,
    type Color,
    type DateInput,
    type DateParts,
    hasContent,
    type HeadingLevel,
    type ImageSource,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiCardEventLong.options';

/** The one option written on the row of buttons, and those of the root. */
const { actionsAlign, ...rootOptions } = options;

/** The card as declared: what the API tables read. */
export const UiCardEventLongRaw = defineComponent({
    name: 'UiCardEventLong',
    props: {
        /**
         * The day of the event. Drawn as day, short month, year and short weekday. A screen reader
         * gets the whole date, with the time if it holds one. One that cannot be read is not drawn,
         * and warns. `null` or `undefined`: it is still loading, no date and no warning.
         */
        date: {
            // Vue would warn about the `null` of a required prop; `dateParts` says what is no date.
            type: null as PropType<DateInput | null | undefined> | null,
            required: true
        },
        /**
         * Language of the date, such as `it`. Unset: `en`.
         *
         * @docDefault en
         */
        locale: { type: String, default: undefined },
        /**
         * Time zone in which an instant is shown, such as `Europe/Rome`. It never moves a plain
         * day. Unset: `UTC`.
         *
         * @docDefault UTC
         */
        timeZone: { type: String, default: undefined },
        /**
         * The words read aloud in place of the whole date, for an event of several days or a date
         * drawn by the slot `date`: `14 to 16 August 2030`. Unset: the whole date.
         *
         * @docDefault the whole date
         */
        dateLabel: { type: String, default: undefined },
        /**
         * The name of the event, drawn as a heading. The slot `title` wins. Give one of the two.
         */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** A quiet line under the title, never a heading. Unset: none. */
        subtitle: { type: String, default: undefined },
        /**
         * The picture beside the date; it covers its square. `alt` is required: `''` when it only
         * decorates. The slot `media` wins. Unset: no picture.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * `tonal`: the card on the page's surface, the date on a tint of the role. Unset: filled with
         * the role, or with the page's surface.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Colour role. It also reaches the buttons inside: give them their own, or
         * `variant="transparent"`. Unset: the page's surface and text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Date and picture on top, the text under them, at any width. Without it only where the
         * card itself is narrower than 700px.
         */
        stacked: { type: Boolean, default: false },
        /**
         * Where the buttons stand in their row. Unset: at the start.
         *
         * @docDefault start
         */
        actionsAlign: {
            type: String as PropType<OptionValue<typeof options, 'actionsAlign'>>,
            default: undefined
        },
        /**
         * When the card takes the engaged colours: on hover and keyboard focus, while `active`, or
         * always. Unset: it does not react.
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
         * The card does not react. A link card loses its link; on any other card, links and buttons
         * inside still work.
         */
        disabled: { type: Boolean, default: false },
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
         * What is drawn in the date, in place of the four texts: four `<span>`, sized by their
         * order (largest, bold, small, smallest). The accessible name stays the whole date, or
         * `dateLabel`.
         */
        date?: (parts: DateParts) => VNodeChild;
        /**
         * In place of `image`: an `<img>` or a `<picture>`. Only an `<img>` is stretched over the
         * square; give anything else its own size.
         */
        media?: () => VNodeChild;
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /** The quiet line under the title, in place of `subtitle`. */
        subtitle?: () => VNodeChild;
        /** The text, after title and subtitle. Write `<p>` around it. */
        default?: () => VNodeChild;
        /** Buttons, at the bottom of the text. Not in a link card. */
        actions?: () => VNodeChild;
        /**
         * A column of icons at the far edge. Each is `<a href="…" aria-label="…"><svg class="card-
         * icon" aria-hidden="true">`. Give the `<a>` no class: css-ui styles only a link without
         * one. Not in a link card.
         */
        icons?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardEventLong', tag: 'div' });

        useColorCheck('UiCardEventLong', element, () => props.color);

        useNameCheck('UiCardEventLong', element, root);

        useNestedControlCheck('UiCardEventLong', element, root);

        const { drawTitle, drawDate } = useEventParts('UiCardEventLong', props, slots, {
            parts,
            // css-ui styles the four by their order.
            pieces: ({ day, monthShort, year, weekdayShort }) => [
                <span>{day}</span>,
                <span>{monthShort}</span>,
                <span>{year}</span>,
                <span>{weekdayShort}</span>
            ]
        });

        const drawMedia = (): VNodeChild => {
            const own = slots.media?.();
            const media = hasContent(own)
                ? own
                : props.image && <img {...props.image} alt={props.image.alt} />;
            return (
                hasContent(media) && (
                    <div key="media" class={uiClass(parts.media)}>
                        {media}
                    </div>
                )
            );
        };

        /** Title and subtitle in a box of their own, then the text, then the buttons. */
        const drawContent = (): VNodeChild => {
            const title = drawTitle();
            const words = orText(slots.subtitle?.(), props.subtitle);
            const subtitle = hasContent(words) && <p class={uiClass(parts.subtitle)}>{words}</p>;
            const text = slots.default?.();
            const actions = slots.actions?.();
            const hasHead = hasContent(title) || hasContent(subtitle);
            return (
                (hasHead || hasContent(text) || hasContent(actions)) &&
                h(
                    'div',
                    { key: 'content', class: uiClass(parts.content) },
                    inPlaces([
                        hasHead && (
                            <div key="head">
                                {title}
                                {subtitle}
                            </div>
                        ),
                        text,
                        hasContent(actions) && (
                            <div
                                key="actions"
                                class={uiClass(
                                    parts.actions,
                                    optionClasses({ actionsAlign }, props)
                                )}
                            >
                                {actions}
                            </div>
                        )
                    ])
                )
            );
        };

        /** The far edge. css-ui takes it only right after the text, and gives its links their look. */
        const drawIcons = (): VNodeChild => {
            const icons = slots.icons?.();
            return (
                hasContent(icons) && (
                    <div key="icons" class={uiClass(parts.icons)}>
                        {icons}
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
                        optionClasses(rootOptions, {
                            ...props,
                            active: isActive,
                            // A link that is off says so by its ARIA state, which css-ui reads.
                            disabled: props.disabled && !isLink
                        }),
                        roleClass(props.color)
                    )
                },
                inPlaces([drawDate(), drawMedia(), drawContent(), drawIcons()])
            );
        };
    }
});

/** css-ui's widest event card. A block, or one link with `href` or `to`. */
export const UiCardEventLong = UiCardEventLongRaw as unknown as PublicComponent<
    typeof UiCardEventLongRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardEventLong` takes beside the native attributes of its root. */
export type UiCardEventLongProps = OwnProps<typeof UiCardEventLongRaw>;
