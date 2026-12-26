/**
 * @module
 * What `UiListOpeningHours` takes for each of its rows.
 */
import type { DateParts } from '../../internal/index';

/** A day of the week: 1 is Monday, 7 is Sunday. JavaScript's `getDay()` gives 0 for Sunday. */
export type Weekday = DateParts['weekdayNumber'];

/** One row: a day and its hours. */
export interface OpeningHoursItem {
    /** A number is named in `locale`, a text is drawn as it is. */
    readonly day: Weekday | string;
    /** Drawn as it is. Without it, and not `closed`, the row is a note. */
    readonly hours?: string;
    /** The stripe of a closed day. */
    readonly closed?: boolean;
    /** Wins over the prop `today`, both ways. For rows whose day is a text. */
    readonly today?: boolean;
    /** Engaged while the list has `active` in `animate`. */
    readonly active?: boolean;
    /** Dimmed, no reaction. */
    readonly disabled?: boolean;
    /** This row is always engaged. */
    readonly animate?: 'always';
}
