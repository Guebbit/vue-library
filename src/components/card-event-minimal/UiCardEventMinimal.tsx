/**
 * @module
 * css-ui's smallest event card, from one date: date, title and one action in a row. A block, or one
 * link.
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
    type HeadingLevel,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiCardEventMinimal.options';

/** The card as declared: what the API tables read. */
export const UiCardEventMinimalRaw = defineComponent({
    name: 'UiCardEventMinimal',
    props: {
        /**
         * The day of the event. Drawn as day, short weekday and short month. A screen reader gets
         * the whole date, with the time if it holds one. One that cannot be read is not drawn, and
         * warns. `null` or `undefined`: it is still loading, no date and no warning.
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
        /**
         * Colour role: fill and text. It also reaches a button inside, which is then lost on the
         * card: give the button its own, such as `surface`. Unset: no fill, the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the line below the card shows: always, while `active`, or on hover and keyboard
         * focus. The fill stays. An engaged card (see `animate`) always shows it, so `active` and
         * `hover` are for a card without `animate`. Unset: only while engaged.
         */
        line: {
            type: String as PropType<OptionValue<typeof options, 'line'>>,
            default: undefined
        },
        /**
         * Date, title and actions one above the other, centred, at any width. Without it one row,
         * which wraps when the card has no room.
         */
        stacked: { type: Boolean, default: false },
        /**
         * When the card answers, with the role's active colour and the line below: on hover and
         * keyboard focus, while `active`, or always. Unset: it does not react.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * `line="active"` answers to it too.
         */
        active: { type: Boolean, default: false },
        /**
         * The card does not react; it is not dimmed. A link card loses its link; on any other card,
         * a button inside still works.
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
         * What is drawn in the date, in place of the three texts: three elements, placed by their
         * order (large at the start, then two small ones, one above the other). The accessible name
         * stays the whole date, or `dateLabel`.
         */
        date?: (parts: DateParts) => VNodeChild;
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /**
         * The button, at the far edge. No box is put around it: each element is a part of the row.
         * Not in a link card.
         */
        actions?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardEventMinimal', tag: 'div' });

        useColorCheck('UiCardEventMinimal', element, () => props.color);

        useNameCheck('UiCardEventMinimal', element, root);

        useNestedControlCheck('UiCardEventMinimal', element, root);

        const { drawTitle, drawDate } = useEventParts('UiCardEventMinimal', props, slots, {
            parts,
            // css-ui styles the three by their order.
            pieces: ({ day, weekdayShort, monthShort }) => [
                <span>{day}</span>,
                <span>{weekdayShort}</span>,
                <span>{monthShort}</span>
            ]
        });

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
                inPlaces([drawDate(), drawTitle(), slots.actions?.()])
            );
        };
    }
});

/** css-ui's smallest event card. A block, or one link with `href` or `to`. */
export const UiCardEventMinimal = UiCardEventMinimalRaw as unknown as PublicComponent<
    typeof UiCardEventMinimalRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardEventMinimal` takes beside the native attributes of its root. */
export type UiCardEventMinimalProps = OwnProps<typeof UiCardEventMinimalRaw>;
