/**
 * @module
 * A date as css-ui draws it: one picture of words, whose name is the whole date.
 */
import { h, type VNode, type VNodeChild } from 'vue';
import { uiClass } from './classes';
import type { DateParts } from './dates';

/** What differs between the components that draw a date. */
interface DatePictureSettings {
    /** The class of the date, from the component's own parts. */
    className: string;
    /** What a screen reader hears in place of the whole date. Unset or blank: the whole date. */
    label: string | null | undefined;
    /** What is seen: the pieces, or what the app drew. */
    content: VNodeChild;
}

/**
 * Draws a `<time>`. The pieces in it are not read one by one: `role="img"` makes them one name.
 *
 * @param day - the date, as `dateParts` or `monthParts` read it
 * @param settings - what differs between the components
 */
export const drawDatePicture = (
    day: Pick<DateParts, 'datetime' | 'full'>,
    { className, label, content }: DatePictureSettings
): VNode =>
    h(
        'time',
        {
            key: 'date',
            class: uiClass(className),
            datetime: day.datetime,
            role: 'img',
            'aria-label': label?.trim() ? label : day.full
        },
        [content]
    );
