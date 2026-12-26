/**
 * @module
 * The advice several components give, in the same words everywhere. A text only one component needs
 * stays beside its check.
 */
import type { RootState } from './links';

/** The kinds of root a user can reach: `link` or `button`. */
type Control = NonNullable<RootState['control']>;

/** `openOn` and `animate` are both set: css-ui would draw the label for closed doors. */
export const OPEN_ON_WINS = '`openOn` takes the place of `animate`: give only one.';

/** A `label` on a root that is neither a link nor a button. */
export const LABEL_ON_PLAIN_ELEMENT =
    '`label` is written on a link or a button only: a plain element cannot carry a name.';

/** A form control, or a group of them, that nothing names. */
export const NO_CONTROL_NAME = 'it has no name: put it in a UiField or give it a `label`.';

/** The native `value` on a control whose value the component writes. */
export const VALUE_NOT_WRITTEN = '`value` is not written: use `model-value` or `v-model`.';

/** `pressed` on a root that is a link. */
export const LINK_NOT_PRESSED =
    'a link cannot be `pressed`. For the link to where the user is, use `current`.';

/**
 * An option that is set and waits for another one.
 *
 * @param what - the option in backticks, or `the effect`
 * @param needed - what it waits for, in backticks
 *
 * @example neverShows('`pushDown`') // '`pushDown` never shows without `animate`.'
 */
export const neverShows = (what: string, needed = '`animate`'): string =>
    `${what} never shows without ${needed}.`;

/**
 * A link or a button that says nothing to a screen reader.
 *
 * @param control - what the root is
 * @param remedies - what gives it a name, joined by "or"
 */
export const hasNoName = (control: Control, remedies: readonly string[]): string =>
    `a ${control} without words has no name for a screen reader: ${remedies.join(', or ')}.`;

/**
 * A link or a control inside another one.
 *
 * @param control - what the root is
 */
export const holdsControl = (control: Control): string =>
    control === 'link'
        ? 'a link cannot hold another link or a control. Put the two side by side, or leave out `href` and `to`.'
        : 'a button may not hold a link or another control. Put the two side by side.';
