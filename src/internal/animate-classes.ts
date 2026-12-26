/**
 * @module
 * The motion classes css-ui shares between all its components. Options files import them by value,
 * with the `.ts` ending, so that plain Node can read the table.
 */

/**
 * The class of each word of `animate`. A table takes the words its component draws.
 *
 * @example animate: { hover: animateClasses.hover }
 */
export const animateClasses = {
    hover: 'animate-on-hover',
    active: 'animate-on-active',
    always: 'animate-active',
    once: 'animate-once'
} as const;
