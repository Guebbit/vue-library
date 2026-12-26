/**
 * @module
 * What each option of `UiProgressionBookFront` writes, the classes it always has, and the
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

/** The root, the only class of its own. */
export const parts = { root: 'progression-book-front' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'progression-book-front',
    names: {
        /** Width of the whole book, a length; the height is about 0.65 times this. In `em` it follows the text around it. A percentage is of the text size, not of the container. */
        size: 'css',
        /** Time of one loop: every page turns once in it. */
        duration: 'css',
        /** Corner radius of the book and its pages. Use a length: with a percentage the pages do not match the book. */
        'border-radius': 'css',
        /** Outer margin. In `em` it counts from the size of the book, not from the text. */
        margin: 'css',
        /** Fill of cover and pages. Wins over `color`. */
        'main-color': 'triplet',
        /** Opacity of the fill, from 0 to 1. Below 1 the lines behind a page show through. */
        'main-color-opacity': 'number',
        /** Colour of the outline and the page edges. Unset: the page's text colour, whatever `color` is. */
        'on-main-color': 'triplet',
        /** Opacity of the lines, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Fill while an `animate` word is at work. Unset: the role's active colour, else the resting fill. */
        'active-main-color': 'triplet',
        /** Opacity of that fill. Unset: the resting opacity. */
        'active-main-color-opacity': 'number',
        /** Colour of the lines while an `animate` word is at work. Unset: the resting colour. */
        'active-on-main-color': 'triplet',
        /** Opacity of those lines. Unset: the resting opacity. */
        'active-on-main-color-opacity': 'number',
        /** Shade a page takes while it lifts. Unset: `on-main-color`, else the role's text colour, else the page's. */
        'shadow-color': 'triplet',
        /** Strength of that shade, from 0 to 1. css-ui: 0.08. */
        'shadow-color-opacity': 'number'
    }
} as const satisfies VarTable;
