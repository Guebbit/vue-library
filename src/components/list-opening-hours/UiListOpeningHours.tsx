/**
 * @module
 * css-ui's week of opening hours: a row per day, with today and the closed days marked.
 */
import {
    defineComponent,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck, useToday } from '../../composables/index';
import {
    classProp,
    type Color,
    dateParts,
    hasContent,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import type { OpeningHoursItem, Weekday } from './opening-hours-item';
import { options, parts, vars } from './UiListOpeningHours.options';

/** What makes a row react. */
type HoursAnimate = OptionValue<typeof options, 'animate'>;

/** What stands in a row. */
interface Row {
    /** The day in words. */
    text: string;
    /** Its short name; for a day given as text the same as `text`. */
    short: string;
    hours: string;
    today: boolean;
}

/** Whether it is a day of the week, as a number. Any other number warns. */
const isWeekday = (day: unknown): day is Weekday => {
    if (typeof day !== 'number') return false;
    if (Number.isInteger(day) && day >= 1 && day <= 7) return true;
    warn('UiListOpeningHours', `${String(day)} is not a weekday: 1 is Monday, 7 is Sunday.`);
    return false;
};

/**
 * The names of a day in a language. A weekday is read off a fixed week, whose first day was a
 * Monday, so no clock and no time zone has a say.
 */
const dayNames = (
    day: OpeningHoursItem['day'],
    locale: string | undefined
): Pick<Row, 'text' | 'short'> => {
    const names = isWeekday(day)
        ? dateParts(`2024-01-0${day}`, { locale }, 'UiListOpeningHours')
        : undefined;
    return { text: names?.weekday ?? String(day), short: names?.weekdayShort ?? String(day) };
};

/** The opening hours as declared: what the API tables read. */
export const UiListOpeningHoursRaw = defineComponent({
    name: 'UiListOpeningHours',
    props: {
        /** The rows, drawn in the order given. */
        items: { type: Array as PropType<readonly OpeningHoursItem[]>, required: true },
        /**
         * Which day is today: `'auto'` finds it in `timeZone` once the page has loaded, a number (1
         * is Monday, 7 is Sunday) marks that day in the server's HTML too. Unset marks no row.
         */
        today: { type: [String, Number] as PropType<'auto' | Weekday>, default: undefined },
        /**
         * Language of the day names. Unset means `en`.
         *
         * @docDefault en
         */
        locale: { type: String, default: undefined },
        /**
         * Time zone of the shop, not of the visitor, for `today="auto"`. Unset means `UTC`.
         *
         * @docDefault UTC
         */
        timeZone: { type: String, default: undefined },
        /** What a closed row says when its item has no `hours`. */
        closedLabel: { type: String, default: 'Closed' },
        /**
         * Which rows get a deeper stripe: under the pointer or the keyboard, those with `active`, or
         * all. Unset, no row reacts.
         */
        animate: {
            type: [String, Array] as PropType<HoursAnimate | readonly HoursAnimate[]>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** The stripes run to both edges of the window. */
        infinite: { type: Boolean, default: false },
        /** Rows side by side. */
        horizontal: { type: Boolean, default: false },
        /** `elevated`: a shadow under each row. Unset casts none. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** Rows as wide as their content; the engaged row stretches. */
        spring: { type: Boolean, default: false },
        /**
         * Colour role of the ordinary stripes. Unset takes the role around the list, or the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * What stands in the day's place. `short` is the short name; for a text day it equals
         * `text`.
         */
        day?: (day: {
            item: OpeningHoursItem;
            text: string;
            short: string;
            today: boolean;
        }) => VNodeChild;
        /** What stands in the place of the hours. `text` is empty on a note. */
        hours?: (hours: { item: OpeningHoursItem; text: string; today: boolean }) => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        const current = useToday(() => ({ timeZone: props.timeZone }));

        useColorCheck('UiListOpeningHours', root, () => props.color);

        useMisuseCheck(() => {
            if (props.today === 'auto' && !props.timeZone)
                warn(
                    'UiListOpeningHours',
                    '`today="auto"` has no `timeZone`, so it is the day in UTC. Give the zone of the shop, like "Europe/Rome", or "UTC".'
                );
        });

        /** The day to mark; `undefined` for none, and with `'auto'` until the page has loaded. */
        const markedDay = (): Weekday | undefined => {
            if (props.today === 'auto') return current.value?.weekdayNumber;
            return isWeekday(props.today) ? props.today : undefined;
        };

        /** Reads an item. A closed row always has words: css-ui's stripe alone does not say it. */
        const readItem = (item: OpeningHoursItem, marked: Weekday | undefined): Row => {
            const closedLabel = props.closedLabel as string | null;
            return {
                ...dayNames(item.day, props.locale),
                hours: item.hours || (item.closed ? (closedLabel ?? 'Closed') : ''),
                today: item.today ?? (marked !== undefined && item.day === marked)
            };
        };

        const drawRow = (item: OpeningHoursItem, index: number, row: Row): VNodeChild => {
            const { text, short, hours, today } = row;
            const shownHours = orText(slots.hours?.({ item, text: hours, today }), hours);
            return (
                // eslint-disable-next-line jsx-a11y-x/role-supports-aria-props -- css-ui's own markup. ARIA 1.2 deprecates `aria-disabled` on a list item without forbidding it, and without it nothing but the fading says that the row is off.
                <li
                    key={index}
                    {...classProp(
                        today && parts.today,
                        item.closed && parts.closed,
                        item.active && parts.active,
                        item.disabled && parts.disabled,
                        item.animate === 'always' && options.animate.always
                    )}
                    aria-current={today ? 'date' : undefined}
                    aria-disabled={item.disabled ? 'true' : undefined}
                >
                    <span>{orText(slots.day?.({ item, text, short, today }), text)}</span>
                    {hasContent(shownHours) && <span>{shownHours}</span>}
                </li>
            );
        };

        return () => {
            const marked = markedDay();
            // Data that is not there yet, the list or one of its rows, draws nothing.
            const items = (props.items as readonly (OpeningHoursItem | null)[] | null) ?? [];
            return (
                <ul
                    ref={root}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                    {...varStyle(vars, props.vars)}
                >
                    {items.map(
                        (item, index) => item && drawRow(item, index, readItem(item, marked))
                    )}
                </ul>
            );
        };
    }
});

/** css-ui's opening hours, on a `<ul>`. */
export const UiListOpeningHours = UiListOpeningHoursRaw as unknown as PublicComponent<
    typeof UiListOpeningHoursRaw,
    HTMLAttributes
>;

/** What `UiListOpeningHours` takes beside the native attributes of a list. */
export type UiListOpeningHoursProps = OwnProps<typeof UiListOpeningHoursRaw>;
