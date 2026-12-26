/**
 * @module
 * What each option of `UiAnimationStatusCircle` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `filled` is what unset looks like. */
export const options = {
    variant: { filled: null, outlined: 'animation-status-circle-outlined' },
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
export const parts = { root: 'animation-status-circle' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'animation-status-circle',
    names: {
        /** Time of one pulse. */
        duration: 'css',
        /** Opacity of the halo at rest, from 0 to 1. */
        opacity: 'number',
        /** Colour of the dot and of its halo. */
        'main-color': 'triplet',
        /** Colour of the dot and of its halo while it pulses, and after `once`. */
        'active-main-color': 'triplet',
        /** Opacity of the dot, from 0 to 1. The halo does not follow it. */
        'main-color-opacity': 'number',
        /** Opacity of the dot while it pulses, and after `once`, from 0 to 1. */
        'active-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
