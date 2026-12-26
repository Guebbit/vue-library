/**
 * @module
 * A theme as one line of text, and the css it puts on this site: the part of the theme editor that
 * every page loads. What only the editor needs, the contrast and the advice, is in `model.ts`.
 *
 * The line stands in a link and in the browser's store. It holds hex digits and nothing else, and one
 * wrong character refuses it whole: no text of a stranger ever reaches the css.
 */

/** css-ui's colour roles. */
export const ROLES = ['primary', 'secondary', 'success', 'error', 'surface'] as const;

/** Red, green and blue, each from 0 to 255. */
export const channelsOf = (hex: string): number[] =>
    [0, 2, 4].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));

/** Relative luminance. https://www.w3.org/TR/WCAG22/#dfn-relative-luminance */
export const luminanceOf = (hex: string): number => {
    const [red, green, blue] = channelsOf(hex).map((channel) =>
        // 10.31 is 0.04045 of 255.
        channel < 10.31 ? channel / 3294.6 : ((channel / 255 + 0.055) / 1.055) ** 2.4
    );
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** Whether white is easier to read on a colour than black. Between them, at 1.05 × 0.05, both are the same. */
export const isDarkColor = (hex: string): boolean => (luminanceOf(hex) + 0.05) ** 2 < 0.0525;

/** The digits of each role in a line, five for the light page and five for the dark one. */
export const rolesIn = (line: string): string[] => line.split('.').slice(1);

/** The six-digit colours of a role: the colour, its text, and the two under the pointer. */
export const colorsIn = (digits: string): string[] => digits.match(/.{6}/g)!;

/**
 * Whether a text, from a link or a store, is the line of a theme. A pair under the pointer stands on
 * both pages or on none, see `withEngaged`.
 */
export const isThemeLine = (text: string): boolean =>
    /^1(?:\.(?:[\da-f]{12}){1,2}){10}$/.test(text) &&
    rolesIn(text).every(({ length }, at, roles) => length === roles[(at + 5) % 10].length);

/** A colour as css-ui takes it: `0 188 212`. */
export const tripletOf = (hex: string): string => channelsOf(hex).join(' ');

/** What stands before the name of a role, in the order of `colorsIn`. */
export const PREFIXES = ['--', '--on-', '--active-', '--active-on-'];

/**
 * The css that puts a theme on this site: stronger than its own values, and on `brand` too, the role
 * most examples wear. `initial` takes away the site's own pair under the pointer. It reads the line
 * and not the theme, so that the script in the head of every page stays small.
 *
 * `--worn-scheme` says whether its surface is a light or a dark one: see `demo/stage.css`.
 *
 * @param line - of `writeTheme`, or one that `isThemeLine` accepts
 */
export const siteCssOf = (line: string): string => {
    // Five for the light page and five for the dark one, `surface` the last of each.
    const roles = rolesIn(line).map((digits) => colorsIn(digits));
    // `brand` comes sixth, and takes the colours of the first.
    const names = [...ROLES, 'brand'];
    return ['', '.dark']
        .map((page, half) => {
            const values = names.flatMap((name, at) => {
                const colors = roles[half * 5 + (at % 5)];
                return PREFIXES.map(
                    (prefix, one) =>
                        `${prefix}${name}:${colors[one] ? tripletOf(colors[one]) : 'initial'}`
                );
            });
            const scheme = isDarkColor(roles[half * 5 + 4][0]) ? 'dark' : 'light';
            return `html:root${page}{${values.join(';')};--worn-scheme:${scheme}}`;
        })
        .join('');
};
