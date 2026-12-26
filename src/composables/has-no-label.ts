/**
 * @module
 * Finds a native control without a name: a screen reader then says only its kind.
 */

/** The attributes that can name a control without a `<label>`. */
const NAMING = ['aria-label', 'aria-labelledby', 'title', 'placeholder'];

/**
 * Whether a control is there and neither a `<label>` nor an attribute names it. The label of a Field
 * may come a moment later: ask `isNamedByField` first.
 */
export const hasNoLabel = (
    control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
): boolean =>
    control !== null &&
    !control.labels?.length &&
    NAMING.every((name) => !control.getAttribute(name)?.trim());
