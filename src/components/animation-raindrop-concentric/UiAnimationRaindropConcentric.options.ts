/**
 * @module
 * What each option of `UiAnimationRaindropConcentric` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `even` is what unset looks like. */
export const options = {
    pattern: {
        even: null,
        irregular: 'animate-irregular',
        drift: 'animation-raindrop-concentric-drift'
    },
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
export const parts = { root: 'animation-raindrop-concentric' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'animation-raindrop-concentric',
    names: {
        /** Diameter a ring is drawn at. A running ring grows from nothing to five times this. */
        size: 'css',
        /** Thickness of the line. It grows with the ring, to five times this. In `em` it follows `size`. */
        'border-size': 'css',
        /** Time one ring takes from the centre to its full size. With `pattern="drift"`, the time of the slowest ring. */
        duration: 'css',
        /** Outer margin. It moves the point. */
        margin: 'css',
        /** Colour of the rings. */
        'main-color': 'triplet',
        /** Opacity of the rings, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Colour of the rings while they run. With `pattern="drift"`, the colour they end in. */
        'active-main-color': 'triplet',
        /** Opacity of that colour, from 0 to 1. */
        'active-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
