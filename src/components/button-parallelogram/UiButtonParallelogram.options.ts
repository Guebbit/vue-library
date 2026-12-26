/**
 * @module
 * What each option of `UiButtonParallelogram` writes, the class it always has, and the css-ui
 * variables it offers. It takes nothing from `UiButton` but the behaviour.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui's Button Parallelogram draws. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    ends: { hover: 'focus-on-hover', active: 'focus-on-active', always: 'focus-active' },
    active: { true: 'active' }
} as const satisfies OptionTable;

/** The shape is a pseudo-element: there is only the root. */
export const parts = { root: 'button-parallelogram' } as const satisfies PartList;

/** css-ui's public variables. Its private `role-fill` is left out. */
export const vars = {
    prefix: 'button-parallelogram',
    names: {
        /** Slant of the shape at rest, an angle: `'10deg'`. */
        tilt: 'css',
        /** Slant of the shape while engaged. Needs `animate`. */
        'active-tilt': 'css',
        /** Space above and below the label. The sides take four times this value, the coloured ends two and a half. */
        padding: 'css',
        /** Time of every change. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Colour of the shape. Its opacity has a variable of its own. */
        'main-color': 'triplet',
        /** Second colour: of the shape while engaged, or of the ends when only they react. */
        'active-main-color': 'triplet',
        /** Opacity of the colour, from 0 to 1, before css-ui halves it. */
        'main-color-opacity': 'number',
        /** The same while engaged. On the shape it works only with a colour. */
        'active-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
