/**
 * @module
 * What each option of `UiProgressionSolarSystem` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every state css-ui draws. */
export const options = {
    orbits: { true: 'progression-solar-system-orbits' },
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
export const parts = { root: 'progression-solar-system' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'progression-solar-system',
    names: {
        /** Width of the whole drawing, as a length: `'120px'`. A percentage does not follow the column. */
        size: 'css',
        /** Time of one turn of the first planet. The second takes twice as long, the fourth four times. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Colour of the sun and of the planets. */
        'main-color': 'triplet',
        /** Opacity of the sun and of the planets, from 0 to 1. The orbit lines keep their own. */
        'main-color-opacity': 'number',
        /** Colour of the planets and of their orbits alone. Unset: the sun's colour. */
        'satellite-color': 'triplet'
    }
} as const satisfies VarTable;
