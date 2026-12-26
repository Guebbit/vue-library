/**
 * @module
 * What css-ui's three event cards share: the heading, and the date beside it.
 */
import { computed, h, type VNodeChild } from 'vue';
import { uiClass } from '../internal/classes';
import { drawDatePicture } from '../internal/date-picture';
import { type DateInput, type DateParts, dateParts } from '../internal/dates';
import { type HeadingLevel, headingTag } from '../internal/shared-props';
import { hasContent, orText } from '../internal/slot-class';
import { warn } from '../internal/warn';
import { useMisuseCheck } from './use-misuse-check';

/** The props it reads. A component declares them with these names. */
export interface EventPartsProps {
    date?: DateInput | null;
    dateLabel?: string;
    locale?: string;
    timeZone?: string;
    title?: string;
    headingLevel: HeadingLevel;
}

/** The slots it draws. */
export interface EventPartsSlots {
    date?: (parts: DateParts) => VNodeChild;
    title?: () => VNodeChild;
}

/** What a component tells `useEventParts` about itself. */
export interface EventPartsSettings {
    /** The component's own list of parts. */
    parts: Readonly<Record<'date' | 'title', string>>;
    /** The pieces of the date in css-ui's order, where the slot `date` draws nothing. */
    pieces: (day: DateParts) => VNodeChild[];
}

/** What it gives back, for the render. */
export interface EventParts {
    /** The heading; `false` without words for it. */
    drawTitle: () => VNodeChild;
    /** The date; `undefined` where there is none, or none that can be read. */
    drawDate: () => VNodeChild;
}

/**
 * Draws heading and date of an event card, and warns about a card without a heading.
 *
 * @param component - the component's Vue name
 * @param props - the component's props
 * @param slots - its slots
 * @param settings - its classes, and the pieces of its date
 *
 * @example
 * const { drawTitle, drawDate } = useEventParts('UiCardEventLong', props, slots, {
 *     parts,
 *     pieces: ({ day, monthShort }) => [<span>{day}</span>, <span>{monthShort}</span>]
 * });
 */
export const useEventParts = (
    component: string,
    props: Readonly<EventPartsProps>,
    slots: Readonly<EventPartsSlots>,
    { parts, pieces }: EventPartsSettings
): EventParts => {
    /** The pieces of the date; `undefined`, with a warning, where it cannot be read. */
    const date = computed(() => dateParts(props.date, props, component));

    /** Whether the last render drew a heading. */
    let hasTitle = false;

    useMisuseCheck(() => {
        if (!hasTitle)
            warn(
                component,
                'give it a `title`, or words in the slot `title`: people who use a screen reader find the event by its heading.'
            );
    });

    return {
        drawTitle: () => {
            const title = orText(slots.title?.(), props.title);
            hasTitle = hasContent(title);
            return (
                hasTitle &&
                h(headingTag(props.headingLevel, component), { class: uiClass(parts.title) }, [
                    title
                ])
            );
        },
        drawDate: () => {
            const day = date.value;
            if (!day) return undefined;
            const own = slots.date?.(day);
            return drawDatePicture(day, {
                className: parts.date,
                label: props.dateLabel,
                content: hasContent(own) ? own : pieces(day)
            });
        }
    };
};
