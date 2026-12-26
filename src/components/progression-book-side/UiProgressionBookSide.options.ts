/**
 * @module
 * What each option of `UiProgressionBookSide` writes, the classes it always has, and the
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

/** The root, the covers and the list of pages. */
export const parts = {
    root: 'progression-book-side',
    book: 'book',
    pages: 'pages'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'progression-book-side',
    names: {
        /** Width of the whole drawing, a length; the height is 0.65 times this. A percentage is of the text size, not of the container. */
        size: 'css',
        /** Time of one whole loop, forth and back. */
        duration: 'css',
        /** Colour of the book, three numbers without an opacity. Wins over `color`. */
        'main-color': 'triplet',
        /** Opacity of the whole book, from 0 to 1. Not used while `disabled`, which has its own. */
        'main-color-opacity': 'number'
    }
} as const satisfies VarTable;
