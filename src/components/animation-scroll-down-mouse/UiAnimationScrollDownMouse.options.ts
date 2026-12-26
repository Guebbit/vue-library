/**
 * @module
 * What each option of `UiAnimationScrollDownMouse` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `glyph` is a text, so its class is a part. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always,
        once: animateClasses.once
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' },
    chevron: { true: 'mouse-with-chevron' }
} as const satisfies OptionTable;

/** The root, and the class that goes with `glyph`. */
export const parts = {
    root: 'animation-scroll-down-mouse',
    glyph: 'mouse-custom-dot'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'animation-scroll-down-mouse',
    names: {
        /** Height of the mouse; everything else follows it. Unset: `50px`. */
        size: 'css',
        /** Time of one loop. Unset: `1.5s`. */
        duration: 'css',
        /** Outline, dot and chevron. Unset: the role's colour, then the page's text colour. */
        'main-color': 'triplet',
        /** Outline, dot and chevron while engaged. Unset: the role's active colour, then the resting colour. */
        'active-main-color': 'triplet',
        /** The outline alone, at rest and engaged. Unset: the two colours above. */
        'outline-color': 'triplet',
        /** Opacity of the resting colour. Unset: `1`. */
        'main-color-opacity': 'number',
        /** Opacity of the engaged colour. Unset: the resting opacity. */
        'active-main-color-opacity': 'number',
        /** Outer margin. Unset: the page's `--margin`, then none. */
        margin: 'css',
        /** Space around the mouse, inside the link. Unset: the page's `--padding`, then none. */
        padding: 'css',
        /** Corner of the focus ring. Unset: it follows the outline. */
        'border-radius': 'css'
    }
} as const satisfies VarTable;
