/**
 * @module
 * Reads what the colour field of Storybook writes: hex, `rgb()` and `hsl()`, and any name a reader
 * types there.
 */

/** A colour, and how much of it covers what lies under it. */
export interface ReadColor {
    hex: `#${string}`;
    /** From 0 to 1. */
    alpha: number;
}

/** Colours of the place they stand in: here they would be those of the page. */
const OF_THE_PLACE = /^(?:inherit|initial|unset|revert|revert-layer|currentcolor)$|\bvar\(/i;

/** The field takes a hex colour without its sign too. */
const BARE_HEX = /^(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;

const toDigits = (channel: string): string =>
    Math.round(Number(channel)).toString(16).padStart(2, '0');

/**
 * Lets the browser read a colour: it knows every notation and every name.
 *
 * @param text - as it stands in the field
 * @returns `undefined` for what is no colour
 */
export const readColor = (text: string): ReadColor | undefined => {
    const written = text.trim();
    if (OF_THE_PLACE.test(written)) return undefined;
    const probe = document.createElement('i');
    probe.style.color = BARE_HEX.test(written) ? `#${written}` : written;
    // The browser takes no value it does not understand.
    if (probe.style.color === '') return undefined;
    document.body.append(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    // `oklch()` and its like stay what they are, and may lie outside of what a hex colour can say.
    if (!/^rgba?\(/.test(computed)) return undefined;
    const [red, green, blue, alpha = '1'] = computed.match(/[\d.]+/g)!;
    return {
        hex: `#${[red, green, blue].map((channel) => toDigits(channel)).join('')}`,
        alpha: Number(alpha)
    };
};
