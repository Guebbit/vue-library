/**
 * @module
 * What a row of the list says about a file: its name in two parts, the badge, the size.
 */
import { formatNumber } from '../../internal/index';

/** A name up to this many characters is drawn whole. */
const WHOLE = 24;

/** How far from the end the second part may begin. */
const REACH = 12;

/** Where the second part begins when the name has no place to cut at. */
const TAIL = 8;

/** What belongs to the character before it: marks, skin tones, joiners. */
const FOLLOWS = /^[\p{M}\u{1F3FB}-\u{1F3FF}\u200D]$/u;

const JOINER = '\u200D';

/**
 * A long name in two parts: css-ui cuts the first where the row ends and keeps the second whole, so
 * that `…-03.jpg` can be read. Never inside a character.
 *
 * @returns one part or two; joined they are the name
 */
export const splitName = (name: string): readonly string[] => {
    // eslint-disable-next-line @typescript-eslint/no-misused-spread -- what a cut could tear apart is looked at below, the same way on server and browser.
    const letters = [...name];
    if (letters.length <= WHOLE) return [name];
    const before = Math.max(...['-', '_', ' '].map((mark) => letters.lastIndexOf(mark, -2))) + 1;
    let cut = before >= letters.length - REACH ? before : letters.length - TAIL;
    while (cut > 0 && (FOLLOWS.test(letters[cut] ?? '') || letters[cut - 1] === JOINER)) cut -= 1;
    return cut === 0 ? [name] : [letters.slice(0, cut).join(''), letters.slice(cut).join('')];
};

/** The ending in capitals, up to four letters. A longer one is not cut: `TORR` says nothing. */
export const badgeOf = (name: string): string | undefined =>
    /\.([^.\s]{1,4})$/.exec(name)?.[1]?.toUpperCase();

/** From here on a size is said in the next unit, because it would round up to 1000. */
const UNTIL_KILOBYTES = 1000;

const UNTIL_MEGABYTES = 999_500;

const UNTIL_GIGABYTES = 999_950_000;

/**
 * A size in words, counted in thousands as the systems of phones and Macs do.
 *
 * @example sizeInWords(840_000) // '840 kB'
 */
export const sizeInWords = (bytes: number, locale: string | undefined): string => {
    const write = (value: number, unit: string, digits: number): string =>
        formatNumber(
            value,
            {
                ...(locale && { locale }),
                style: 'unit',
                unit,
                // The short word for one byte is "byte", also for many.
                unitDisplay: unit === 'byte' ? 'long' : 'short',
                maximumFractionDigits: digits
            },
            'UiInputUploadList'
        );
    if (bytes < UNTIL_KILOBYTES) return write(bytes, 'byte', 0);
    if (bytes < UNTIL_MEGABYTES) return write(bytes / 1e3, 'kilobyte', 0);
    if (bytes < UNTIL_GIGABYTES) return write(bytes / 1e6, 'megabyte', 1);
    return write(bytes / 1e9, 'gigabyte', 1);
};
