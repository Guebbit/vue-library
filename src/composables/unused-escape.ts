/**
 * @module
 * Which Escape closes something of ours.
 */

/**
 * Whether a key is an Escape that nobody has used yet: neither to end a text that is being composed,
 * nor, with `preventDefault`, for something of their own.
 */
export const isUnusedEscape = (event: KeyboardEvent): boolean =>
    event.key === 'Escape' && !event.isComposing && !event.defaultPrevented;
