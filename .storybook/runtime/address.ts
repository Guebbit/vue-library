/**
 * @module
 * What the address of a story carries. The rule is Storybook's own, and it guards the reader: an
 * address may come from anybody, and a slot takes html.
 * https://storybook.js.org/docs/writing-stories/args#setting-args-through-the-url
 */

/** Letters without accents, digits, blanks, `_` and `-`. */
const PLAIN = /^[\w -]*$/;

const NUMBER = /^-?\d+(?:\.\d+)?$/;

const HEX = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;

/** With commas, as the colour field writes it. */
const COLOR = /^(?:rgba?|hsla?)\(\d{1,3},\s?\d{1,3}%?,\s?\d{1,3}%?,?\s?(?:\d(?:\.\d{1,2})?)?\)$/i;

/**
 * Whether an address carries a value. Storybook leaves any other out, and says so in the console only.
 *
 * @param value - of an arg
 */
export const isCarried = (value: unknown): boolean => {
    if (value === undefined || value === null) return true;
    if (typeof value === 'string')
        return [PLAIN, NUMBER, HEX, COLOR].some((shape) => shape.test(value));
    if (typeof value === 'object')
        return Object.entries(value).every(
            // The key of an item of a list is its place.
            ([key, one]) => PLAIN.test(key) && isCarried(one)
        );
    return typeof value === 'number' || typeof value === 'boolean';
};
