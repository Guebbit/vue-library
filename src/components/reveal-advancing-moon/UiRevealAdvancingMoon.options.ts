/**
 * @module
 * What each option of `UiRevealAdvancingMoon` writes, the class it always has, the css-ui variables
 * it offers, and the classes of an element around it.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The two ways, the pair of pictures, and what sets it off. */
export const options = {
    leaving: { true: 'animation-inverted' },
    swap: { true: 'reveal-advancing-moon-swap' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** On the element that holds the moon: `revealAdvancingMoonHostClass`. */
export const hostOptions = {
    animate: {
        hover: 'reveal-advancing-moon-animate-on-hover',
        active: 'reveal-advancing-moon-animate-on-active',
        always: 'reveal-advancing-moon-animate-active'
    }
} as const satisfies OptionTable;

/** The moon. What is inside it has no class of css-ui's. */
export const parts = { root: 'reveal-advancing-moon' } as const satisfies PartList;

/** css-ui's variables, without their prefix. Those of the two poses are the props `start` and `end`. */
export const vars = {
    prefix: 'reveal-advancing-moon',
    names: {
        /**
         * Time of the fade when the moon comes. The journey takes ten times as long, the blur two
         * and a half times. Unset: `1s`.
         */
        duration: 'css',
        /** The same on the way back. Unset: `duration`. */
        'duration-return': 'css',
        /** Easing of fade, blur and journey. Unset: `ease`. */
        easing: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of the blur when the moon comes, in times `duration`. Unset: `2.5`. */
        'reveal-filter-factor': 'number',
        /** Time of the journey when the moon comes, in times `duration`. Unset: `10`. */
        'reveal-transform-factor': 'number',
        /** Time of the blur on the way back, in times `duration-return`. Unset: `2.5`. */
        'hide-filter-factor': 'number',
        /** Time of the journey on the way back, in times `duration-return`. Unset: `10`. */
        'hide-transform-factor': 'number'
    }
} as const satisfies VarTable;

/** Written from the props `start` and `end`. Not offered in `vars`. */
export const ownVars = {
    prefix: 'reveal-advancing-moon',
    names: {
        'slide-x-start': 'css',
        'slide-y-start': 'css',
        'scale-start': 'number',
        'blur-start': 'css',
        'opacity-start': 'number',
        'slide-x-end': 'css',
        'slide-y-end': 'css',
        'scale-end': 'number',
        'blur-end': 'css',
        'opacity-end': 'number'
    }
} as const satisfies VarTable;
