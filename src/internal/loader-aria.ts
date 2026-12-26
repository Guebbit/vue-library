/**
 * @module
 * When a loader speaks: one rule for the six drawings of a wait. Imported by its path.
 */

/** Whether a value can be a name: a text that is not blank. */
const isName = (value: unknown): value is string =>
    typeof value === 'string' && value.trim() !== '';

/**
 * The screen-reader attributes of a loader. With a name it is a progress indicator without a value,
 * because nobody knows how far the work is; without one it is hidden. The app's own attributes
 * arrive after these, by Vue's fallthrough, and win.
 *
 * Call it inside the render: `attrs` is not reactive, but a change of it renders again.
 *
 * @param label - the prop; a blank one counts as unset
 * @param attrs - the native attributes, which may hold a name too
 */
export const loaderAria = (
    label: string | undefined,
    attrs: Readonly<Record<string, unknown>>
): Record<string, string> => {
    if (isName(label)) return { role: 'progressbar', 'aria-label': label };
    if (isName(attrs['aria-label']) || isName(attrs['aria-labelledby']))
        return { role: 'progressbar' };
    return { 'aria-hidden': 'true' };
};
