/**
 * @module
 * css-ui's event in one row, from one date: picture, date, place and buttons. A block, or one link.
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
import { options, parts, vars } from './UiCardEventLite.options';

/** The card as declared: what the API tables read. */
export const UiCardEventLiteRaw = defineComponent({
    name: 'UiCardEventLite',
    props: {
        /**
         * The day of the event. Drawn as day, short month and year. A screen reader gets the whole
         * date, with the time if it holds one. One that cannot be read is not drawn, and warns.
         * `null` or `undefined`: it is still loading, no date and no warning.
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
        /** Draws day and month only. The year is still read aloud. Writes no class. */
        hideYear: { type: Boolean, default: false },
        /**
         * The name of the event, drawn as a heading. The slot `title` wins. Give one of the two.
         */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * The picture, cropped to a square. `alt` is required: `''` when it only decorates. The
         * slot `media` wins. Unset: no picture.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * Takes the fill away and draws a line: always, only while `active`, or on hover and on
         * keyboard focus of the card itself. Unset: a filled card without a line.
         */
        outline: {
            type: String as PropType<OptionValue<typeof options, 'outline'>>,
            default: undefined
        },
        /**
         * The phone layout at any width: the parts one above the other. Without it css-ui uses it
         * by itself in a window of 600px or less.
         */
        stacked: { type: Boolean, default: false },
        /**
         * Colour role of the fill, or of the line with `outline`. Buttons inside take it too: on a
         * filled card give them their own, such as `surface`. Unset: the page's surface and text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the card takes the engaged colours and a deeper shadow: on hover and keyboard focus,
         * while `active`, or always. Unset: never.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * `outline="active"` answers to it too.
         */
        active: { type: Boolean, default: false },
        /**
         * The card does not react; it does not fade. A link card loses its link. On any other card,
         * links and buttons inside still work.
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
         * One `<img>` or `<video>` of your own, in place of `image`. It gets css-ui's class by
         * itself. Not a `<picture>`: css-ui sizes only the element with the class, and the picture
         * inside spills out.
         */
        media?: () => VNodeChild;
        /**
         * What stands inside the date, in place of day, month and year. Use css-ui's classes
         * `event-date-day`, `event-date-month` and `event-date-year`: size and phone layout hang on
         * them. The accessible name stays the whole date, or `dateLabel`.
         */
        date?: (parts: DateParts) => VNodeChild;
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /** The lines under the title: time, place. Give each a `<p>`. */
        default?: () => VNodeChild;
        /** The buttons, at the far edge or on a row of their own. Not in a link card. */
        actions?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardEventLite', tag: 'div' });

        useColorCheck('UiCardEventLite', element, () => props.color);

        useNameCheck('UiCardEventLite', element, root);

        useNestedControlCheck('UiCardEventLite', element, root);

        const { drawTitle, drawDate } = useEventParts('UiCardEventLite', props, slots, {
            parts,
            pieces: ({ day, monthShort, year }) => [
                <span class={uiClass(parts.day)}>{day}</span>,
                <span class={uiClass(parts.month)}>{monthShort}</span>,
                !props.hideYear && <span class={uiClass(parts.year)}>{year}</span>
            ]
        });

        /** The slot, or the picture; either with css-ui's class on the element itself. */
        const drawMedia = (): VNodeChild => {
            const media = slots.media?.();
            if (hasContent(media)) return slotClass(media, parts.image);
            return (
                props.image && (
                    <img {...props.image} alt={props.image.alt} class={uiClass(parts.image)} />
                )
            );
        };

        /** The heading and the lines under it. */
        const drawPlace = (): VNodeChild => {
            const title = drawTitle();
            const lines = slots.default?.();
            return (
                (hasContent(title) || hasContent(lines)) && (
                    <div key="place" class={uiClass(parts.place)}>
                        {title}
                        {lines}
                    </div>
                )
            );
        };

        const drawActions = (): VNodeChild => {
            const actions = slots.actions?.();
            return (
                hasContent(actions) && (
                    <div key="actions" class={uiClass(parts.actions)}>
                        {actions}
                    </div>
                )
            );
        };

        return () => {
            const { tag, attrs, isActive } = root.value;
            return h(
                tag,
                {
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        // `disabled` on a link too: css-ui's line on hover does not read its ARIA state.
                        optionClasses(options, {
                            ...props,
                            active: isActive
                        }),
                        roleClass(props.color)
                    )
                },
                inPlaces([drawMedia(), drawDate(), drawPlace(), drawActions()])
            );
        };
    }
});

/** css-ui's event in one row. A block, or one link with `href` or `to`. */
export const UiCardEventLite = UiCardEventLiteRaw as unknown as PublicComponent<
    typeof UiCardEventLiteRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardEventLite` takes beside the native attributes of its root. */
export type UiCardEventLiteProps = OwnProps<typeof UiCardEventLiteRaw>;
