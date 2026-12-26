/**
 * @module
 * The time left, split into the units a countdown shows. Plain arithmetic: no clock and no Vue.
 */

/** The units css-ui's countdown has, from large to small. */
export const countdownUnits = ['days', 'hours', 'minutes', 'seconds'] as const;

/** One unit of a countdown. */
export type CountdownUnit = (typeof countdownUnits)[number];

/** The shown units and their numbers: `{ hours: 10, minutes: 45 }`. */
export type CountdownTime = Partial<Record<CountdownUnit, number>>;

/** One second in milliseconds. */
const SECOND_MS = 1000;

/** Each unit in milliseconds. */
const UNIT_MS: Record<CountdownUnit, number> = {
    days: 86_400 * SECOND_MS,
    hours: 3600 * SECOND_MS,
    minutes: 60 * SECOND_MS,
    seconds: SECOND_MS
};

/** The word under the number when the app gives none. */
export const unitNames: Record<CountdownUnit, string> = {
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds'
};

/**
 * Splits the time left. The smallest unit is rounded up, so zero means the end; a unit left out goes
 * into the next smaller one.
 *
 * @param left - milliseconds; below zero counts as zero
 * @param units - the units shown, from large to small
 *
 * @example splitTime(61_000, ['days', 'minutes']) // { days: 0, minutes: 2 }
 */
export const splitTime = (left: number, units: readonly CountdownUnit[]): CountdownTime => {
    const smallest = units.at(-1);
    if (!smallest) return {};
    const step = UNIT_MS[smallest];
    let rest = Math.ceil(Math.max(0, left) / step) * step;
    const time: CountdownTime = {};
    for (const unit of units) {
        time[unit] = Math.floor(rest / UNIT_MS[unit]);
        rest %= UNIT_MS[unit];
    }
    return time;
};

/**
 * How long until the time left is a whole second less: above 0, at most 1000. A timeout that fires a
 * little early corrects itself.
 *
 * @param left - milliseconds, above zero
 */
export const toNextSecond = (left: number): number =>
    left - (Math.ceil(left / SECOND_MS) - 1) * SECOND_MS;
