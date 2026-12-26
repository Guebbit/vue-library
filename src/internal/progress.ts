/**
 * @module
 * How a progress is counted, drawn and read: one rule for both rings and for the
 * rows of an upload. The number on the screen and the one a screen reader says are the same.
 */
import { warn } from './warn';

/** What a ring draws, and what it tells a screen reader. */
export interface ProgressState {
    /** The whole number to draw, 0 to 100. `undefined`: nobody knows how far it is. */
    value: number | undefined;
    /** For the root: role and name, and the range once there is a number. */
    attrs: Readonly<Record<string, string | number | undefined>>;
}

/**
 * The whole number to draw, between 0 and 100. 100 comes only when it is really reached: 99.6 is
 * not done yet.
 *
 * @param component - the component's Vue name, for the warnings
 * @param value - what the app gave
 * @param prop - the name of the prop, for the warnings
 * @returns `undefined` when `value` is no finite number, as `0 / 0` of an empty upload
 *
 * @example progressNumber('UiProgressCircularCss', 28.999999) // 29
 */
export const progressNumber = (
    component: string,
    value: number,
    prop = 'value'
): number | undefined => {
    // The texts hold no value: `warn` speaks once per text, and a moving ring would warn at each step.
    if (!Number.isFinite(value)) {
        warn(
            component,
            `\`${prop}\` is not a number, so no progress is shown. Is it a division by zero?`
        );
        return undefined;
    }
    if (value < 0 || value > 100) warn(component, `\`${prop}\` goes from 0 to 100.`);
    return value >= 100 ? 100 : Math.min(99, Math.max(0, Math.round(value)));
};

/** What a ring without a name is told. */
export const UNNAMED_PROGRESS =
    '`label` is empty: say what is measured, or a screen reader reads a number without a meaning.';

/**
 * The number of a ring and the attributes of its root. Without a number the root has a role and a
 * name only: a range would promise a value that is not there.
 *
 * @param component - the component's Vue name, for the warnings
 * @param value - `null` and `undefined`: not known
 * @param label - what is measured; blank counts as unset
 */
export const progressState = (
    component: string,
    value: number | null | undefined,
    label: string | null | undefined
): ProgressState => {
    const known = typeof value === 'number' ? progressNumber(component, value) : undefined;
    return {
        value: known,
        attrs: {
            role: 'progressbar',
            ...(label?.trim() && { 'aria-label': label }),
            ...(known !== undefined && {
                'aria-valuenow': known,
                'aria-valuemin': 0,
                'aria-valuemax': 100
            })
        }
    };
};
