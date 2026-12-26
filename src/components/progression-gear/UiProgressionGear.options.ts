/**
 * @module
 * What each option of `UiProgressionGear` writes, the classes it always has, and the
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
export const parts = { root: 'progression-gear' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'progression-gear',
    names: {
        /** Width of the whole drawing, a length; the height is 0.84 times this. In `em` it follows the text beside it. A percentage is of the text size, not of the container. */
        size: 'css',
        /** Time of one full turn. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Colour of both gears, three numbers without an opacity. Wins over `color`. */
        'main-color': 'triplet',
        /** Opacity of the whole drawing, from 0 to 1. Not used while `disabled`, which has its own. */
        'main-color-opacity': 'number'
    }
} as const satisfies VarTable;
