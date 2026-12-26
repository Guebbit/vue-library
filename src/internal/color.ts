/**
 * @module
 * Colour: the roles as an interface an app can extend, and the two shapes of a colour value.
 */
import { warn } from './warn';

/**
 * The colour roles, one key each. An app adds its own, together with a class `use-<key>` in its
 * theme:
 *
 * @example in any `.ts` file of the app
 * // Without this line `declare module` replaces our types instead of adding to them.
 * import type {} from '@guebbit/vue-ui';
 *
 * declare module '@guebbit/vue-ui' {
 *     interface ColorMap {
 *         brand: true;
 *     }
 * }
 */
export interface ColorMap {
    primary: true;
    secondary: true;
    success: true;
    error: true;
    surface: true;
}

/** What the prop `color` takes: a key of {@link ColorMap}, an app's own included. Never any text. */
export type Color = Extract<keyof ColorMap, string>;

/**
 * A css-ui colour: three numbers without commas, or a variable that holds them. The form with an
 * opacity is only for the variables whose css-ui page shows one.
 *
 * @example '0 188 212'
 * @example '128 128 128 / 0.5'
 */
export type ColorTriplet =
    | `${number} ${number} ${number}`
    | `${number} ${number} ${number} / ${number}`
    | `var(--${string})`;

/**
 * A whole CSS colour, for the few variables that take one. Closed on purpose: a triplet here is a
 * type error.
 *
 * @example 'rgb(0 188 212)'
 * @example '#00bcd4'
 */
export type CssColor =
    `#${string}` | `${string}(${string})` | 'currentColor' | 'transparent' | 'black' | 'white';

/** `#rgb` or `#rrggbb`: one or two digits per channel. */
const HEX = /^#(?:([\da-f])([\da-f])([\da-f])|([\da-f]{2})([\da-f]{2})([\da-f]{2}))$/i;

/** The three channels of a hex colour; none when it is not one. */
const hexChannels = (color: string): number[] =>
    (HEX.exec(color)?.slice(1) ?? [])
        .filter(Boolean)
        .map((digits) => Number.parseInt(digits.length === 1 ? digits + digits : digits, 16));

/**
 * Writes a colour as css-ui wants it: the one place that knows the format. Reads `#rgb`, `#rrggbb`
 * or three numbers from 0 to 255. Anything else warns in development and gives `undefined`.
 *
 * @example toTriplet('#00bcd4') // '0 188 212'
 */
export const toTriplet = (
    color: `#${string}` | readonly [red: number, green: number, blue: number]
): ColorTriplet | undefined => {
    const channels = typeof color === 'string' ? hexChannels(color) : [color].flat();
    const [red, green, blue] = channels;
    if (channels.length === 3 && channels.every((channel) => channel >= 0 && channel <= 255))
        return `${red} ${green} ${blue}`;
    warn(
        'toTriplet',
        `cannot read the colour "${String(color)}": give #rgb, #rrggbb or three numbers from 0 to 255.`
    );
    return undefined;
};
