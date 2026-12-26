/**
 * @module
 * What the credit card writes and what it is called: grouping and masking of the number, the squeeze
 * of a long text, and the description for a screen reader. No hidden digit leaves this file.
 */

/** Everything but white space, hyphens and the dot of a digit that is hidden already. */
const SIGN = /[^\s\-•]/gu;

/** How many signs of a number stay readable. */
const SHOWN = 4;

/** How many digits and dots a number must have to be called one: the shortest card has 12. */
const SHORTEST_NUMBER = 12;

/**
 * A prop as a text. Data that is not there yet, or a number from JavaScript, must not throw.
 *
 * @param value - what the app gave
 */
export const textOf = (value: string | number | null | undefined): string => String(value ?? '');

/**
 * The number as it is drawn. Only digits are grouped in fours; anything else keeps its own spacing.
 *
 * @param number - what the app gave
 * @param isWhole - unset, all but the last four signs become dots
 *
 * @example drawnNumber('5200828282828210', false) // '•••• •••• •••• 8210'
 * @example drawnNumber('3782 822463 10005', true) // '3782 822463 10005'
 */
export const drawnNumber = (number: string | undefined, isWhole: boolean): string => {
    const given = textOf(number).trim();
    const text = /^\d+$/.test(given) ? given.replaceAll(/\d{4}(?=\d)/g, '$& ') : given;
    if (isWhole) return text;
    let hidden = (text.match(SIGN)?.length ?? 0) - SHOWN;
    return text.replaceAll(SIGN, (sign) => {
        hidden -= 1;
        return hidden >= 0 ? '•' : sign;
    });
};

/**
 * css-ui's squeeze, as attributes of a `<text>`: no text in an svg wraps. It counts characters and
 * measures nothing, so a server decides the same.
 *
 * @param text - what is drawn
 * @param most - how many characters fit
 * @param width - the room, in units of the drawing
 */
export const fit = (
    text: string,
    most: number,
    width: number
): { textLength?: number; lengthAdjust?: 'spacingAndGlyphs' } =>
    (text.match(/./gsu)?.length ?? 0) > most
        ? { textLength: width, lengthAdjust: 'spacingAndGlyphs' }
        : {};

/** What a card is, for {@link describeCard}. */
interface DescribedCard {
    isEmail: boolean;
    number: string | undefined;
    email: string | undefined;
}

/**
 * All a screen reader hears of the card: never more than the last four digits, also when the whole
 * number is drawn.
 *
 * @example describeCard({ isEmail: false, number: '5200828282828210', email: undefined }) // 'Credit card ending in 8210'
 */
export const describeCard = ({ isEmail, number, email }: DescribedCard): string => {
    if (isEmail) return textOf(email).trim() ? `Card of ${textOf(email).trim()}` : 'Card';
    const text = textOf(number).replaceAll(/[\s-]/g, '');
    const [last] = /\d{4}$/.exec(text) ?? [];
    const length = text.match(/[\d•*]/g)?.length ?? 0;
    return last !== undefined && length >= SHORTEST_NUMBER
        ? `Credit card ending in ${last}`
        : 'Credit card';
};
