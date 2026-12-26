/**
 * @module
 * The props that are not word lists: their names, types and meaning. A component declares
 * the ones it takes itself, with these comments, because lint, defaults and the API tables read
 * the literal.
 */
import type { Color } from './color';
import type { To } from './links';
import { warn } from './warn';

/** The level of a heading: the tag, no class. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** The level a component with a `title` takes when the app gives none. */
export type DefaultHeadingLevel = 3;

/** The levels HTML has. */
const HEADING_LEVELS: readonly HeadingLevel[] = [1, 2, 3, 4, 5, 6];

/**
 * The tag of a heading level. Anything but 1 to 6 warns and gives the default: `<h7>` is no heading.
 *
 * @param level - the prop; a text that holds the number counts as one
 * @param component - the component's Vue name, for the warning
 *
 * @example headingTag(props.headingLevel, 'UiCard') // 'h2'
 */
export const headingTag = (
    level: HeadingLevel | null | undefined,
    component: string
): `h${HeadingLevel}` => {
    const known = HEADING_LEVELS.find((one) => one === Number(level));
    if (known === undefined && (level ?? undefined) !== undefined)
        warn(component, `\`headingLevel\` is ${String(level)}, so 3 is used. Give 1 to 6.`);
    return `h${known ?? 3}`;
};

/**
 * A picture. The keys are the native attributes: `<img {...props.image} />`. `alt` is required and
 * may be `''`; a bare address is not accepted, because it would hide a missing `alt`.
 */
export interface ImageSource {
    src: string;
    alt: string;
    width?: number | string;
    height?: number | string;
    srcset?: string;
    sizes?: string;
    loading?: 'lazy' | 'eager';
    /** `high`: the browser fetches it before the others, for the large picture a page opens with. */
    fetchpriority?: 'high' | 'low' | 'auto';
    decoding?: 'async' | 'sync' | 'auto';
    crossorigin?: 'anonymous' | 'use-credentials' | '';
    referrerpolicy?:
        | ''
        | 'no-referrer'
        | 'no-referrer-when-downgrade'
        | 'origin'
        | 'origin-when-cross-origin'
        | 'same-origin'
        | 'strict-origin'
        | 'strict-origin-when-cross-origin'
        | 'unsafe-url';
}

/** The shared props. A component never renames one or gives it another meaning. */
export interface SharedProps {
    /** Colour role. */
    color?: Color;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Default `false`. A button root takes the native attribute, a link root loses its `href`. */
    disabled?: boolean;
    /** Working: `aria-busy="true"`, and nothing can be pressed. Default `false`. */
    loading?: boolean;
    /** Input family. Default `false`. */
    readonly?: boolean;
    /**
     * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not
     * marked.
     */
    current?: boolean;
    /** Opened. Default `undefined`: the component or the browser decides. */
    open?: boolean;
    /** The picture. More than a picture goes in the slot `media`, which wins where there is one place. */
    image?: ImageSource;
    /** The accessible name, or a control's visible label. */
    label?: string;
    /** Small visible text above a title. */
    overline?: string;
    /** The heading text, drawn with `headingLevel`. The slot `title` wins over it. */
    title?: string;
    /** Default {@link DefaultHeadingLevel}. */
    headingLevel?: HeadingLevel;
    /** Language of dates and numbers. Unset is `en`. */
    locale?: string;
    /** Time zone of dates. Unset is `UTC`. */
    timeZone?: string;
    /** The motion is stopped: the named model `v-model:paused`. */
    paused?: boolean;
    /** Accessible name of the pause control. Default `'Pause animation'`. */
    pauseLabel?: string;
    /**
     * Router address: makes it a link. Wins over `href`. No `default` in the runtime props, not even
     * `undefined`. The docs generator reads the component's own comment, so copy the tag there.
     *
     * @docType string | RouteLocationRaw
     */
    to?: To;
    /** Plain link. */
    href?: string;
}
