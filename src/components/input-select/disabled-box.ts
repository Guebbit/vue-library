/**
 * @module
 * What the box of a disabled List or of disabled Tags says about itself: the controls in it are out of
 * reach, so the box takes their name.
 */

/**
 * The attributes of the box: a group with the name of the control.
 *
 * @param label - the control's own label
 * @param labelId - the id of the label of a Field around it
 */
export const disabledBox = (
    label: string | undefined,
    labelId: string | undefined
): Record<string, string> => ({
    role: 'group',
    ...(label ? { 'aria-label': label } : labelId && { 'aria-labelledby': labelId }),
    'aria-disabled': 'true'
});
