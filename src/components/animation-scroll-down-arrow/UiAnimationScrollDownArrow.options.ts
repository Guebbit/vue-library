/**
 * @module
 * What each option of `UiAnimationScrollDownArrow` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every state css-ui draws. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always,
        once: animateClasses.once
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, and the words above the chevrons. */
export const parts = {
    root: 'animation-scroll-down-arrow',
    text: 'scroll-down-text'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'animation-scroll-down-arrow',
    names: {
        /** Width of a chevron; its thickness and its fall follow it. Unset: `2em`. */
        size: 'css',
        /** Time of one loop at rest. Unset: `3s`. */
        'animation-duration': 'css',
        /** Time of one loop while engaged. Unset: `1.5s`. */
        'active-animation-duration': 'css',
        /** Time of the colour change, not of the loop. Unset: the page's `--duration`, then `0.3s`. */
        duration: 'css',
        /** Chevrons. Unset: the role's colour, then the page's text colour. */
        'main-color': 'triplet',
        /** Chevrons while engaged. Unset: the role's active colour, then the resting colour. */
        'active-main-color': 'triplet',
        /** Opacity of the resting colour. Unset: `1`. */
        'main-color-opacity': 'number',
        /** Opacity of the engaged colour. Unset: the resting opacity. */
        'active-main-color-opacity': 'number',
        /** Outer margin. Unset: the page's `--margin`, then none. */
        margin: 'css',
        /** Space around words and chevrons, inside the link. Unset: the page's `--padding`, then none. */
        padding: 'css',
        /** Corner of the box and of the focus ring. Unset: the page's `--border-radius`, then none. */
        'border-radius': 'css',
        /** Border width. Seen only with a `border-style` of your own. Unset: the page's `--border-width`, then `0`. */
        'border-width': 'css',
        /** Colour of that border. Unset: the resting colour, then the page's `--border-color`, then the text colour. */
        'border-color': 'triplet',
        /** Opacity of that border. Unset: the opacity of the resting colour, then `1`. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
