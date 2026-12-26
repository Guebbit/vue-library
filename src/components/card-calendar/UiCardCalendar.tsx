/**
 * @module
 * css-ui's leaf of a tear-off calendar, from one date: month and year in the head, weekday, day and
 * time in the body. A block, or one link.
 */
import {
    type AnchorHTMLAttributes,
    computed,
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
    type Color,
    type DateInput,
    type DateParts,
    dateParts,
    hasContent,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiCardCalendar.options';

/** The card as declared: what the API tables read. */
export const UiCardCalendarRaw = defineComponent({
    name: 'UiCardCalendar',
    props: {
        /**
         * The date. A day such as `'2030-12-31'` is the same day everywhere; an instant is shown in
         * `timeZone`. One that cannot be read draws an empty card and warns. `null` or
         * `undefined`: it is still loading, an empty card without a warning.
         */
        date: {
            // Vue would warn about the `null` of a required prop; `dateParts` says what is no date.
            type: null as PropType<DateInput | null | undefined> | null,
            required: true
        },
        /**
         * Language of the names, such as `it`. Unset: `en`.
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
         * Leaves out the head with month and year: a small date badge. The slot `head` is not drawn
         * either. Writes no class.
         */
        hideHead: { type: Boolean, default: false },
        /** Short names of month and weekday: `Aug`, `Thu`. Writes no class. */
        short: { type: Boolean, default: false },
        /**
         * Draws hours and minutes, 24 hours, under the day. Needs a `date` with a time. Writes no
         * class.
         */
        showTime: { type: Boolean, default: false },
        /** Draws the time small and dimmed. Does nothing without `showTime`. Writes no class. */
        mutedTime: { type: Boolean, default: false },
        /**
         * Colour role of the head; body and clips are tints of it. Unset turns the page round: its
         * text colour as fill, its surface as text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When it rises and takes the engaged colours: on hover and keyboard focus, while `active`,
         * or always. Unset: it never reacts.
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
        /** No reaction. A link loses its address and is announced as disabled. */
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
        /** What stands in the head, in place of month and year. Put the year in a `<small>`. */
        head?: (parts: DateParts) => VNodeChild;
        /**
         * What stands in the body, in place of weekday, day and time. The accessible name stays the
         * whole date.
         */
        date?: (parts: DateParts) => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardCalendar', tag: 'div' });

        useColorCheck('UiCardCalendar', element, () => props.color);

        useNameCheck('UiCardCalendar', element, root);

        useNestedControlCheck('UiCardCalendar', element, root);

        /** The pieces of the date; `undefined`, with a warning, where it cannot be read. */
        const date = computed(() => dateParts(props.date, props, 'UiCardCalendar'));

        useMisuseCheck(() => {
            if (props.showTime && date.value && date.value.hour === undefined)
                warn(
                    'UiCardCalendar',
                    '`showTime` needs a `date` with a time, like "2030-12-31T20:00".'
                );
        });

        /** Month and year, over the body. */
        const drawHead = (day: DateParts): VNodeChild => {
            const own = slots.head?.(day);
            return (
                // Outside a section a `<header>` is the banner of the page, and each leaf would be one.
                <header class={uiClass(parts.head)} role="none">
                    {hasContent(own)
                        ? own
                        : [
                              props.short ? day.monthShort : day.month,
                              ' ',
                              <small>{day.year}</small>
                          ]}
                </header>
            );
        };

        /** Hours and minutes; css-ui writes the colon between them. */
        const drawTime = ({ hour, minute }: DateParts): VNodeChild =>
            h(props.mutedTime ? 'small' : 'div', { class: uiClass(parts.time) }, [
                <span>{hour}</span>,
                <span>{minute}</span>
            ]);

        /** Weekday, day and time: one picture of words, whose name is the whole date. */
        const drawBody = (day: DateParts): VNodeChild => {
            const own = slots.date?.(day);
            return (
                <time
                    class={uiClass(parts.body)}
                    datetime={day.datetime}
                    role="img"
                    aria-label={day.full}
                >
                    {hasContent(own)
                        ? own
                        : [
                              <div>{props.short ? day.weekdayShort : day.weekday}</div>,
                              <div class={uiClass(parts.day)}>{day.day}</div>,
                              props.showTime && day.hour !== undefined && drawTime(day)
                          ]}
                </time>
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
                date.value && [!props.hideHead && drawHead(date.value), drawBody(date.value)]
            );
        };
    }
});

/** css-ui's calendar leaf. A block, or one link with `href` or `to`. */
export const UiCardCalendar = UiCardCalendarRaw as unknown as PublicComponent<
    typeof UiCardCalendarRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardCalendar` takes beside the native attributes of its root. */
export type UiCardCalendarProps = OwnProps<typeof UiCardCalendarRaw>;
