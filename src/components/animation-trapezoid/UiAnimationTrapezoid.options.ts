/**
 * @module
 * What each option of `UiAnimationTrapezoid` writes, the class it always has, the css-ui variables
 * it offers, and the classes of the element that holds it.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `filled` is what unset looks like. */
export const options = {
    variant: { filled: null, outlined: 'animation-trapezoid-outlined' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** On the element that holds the shape: `animationTrapezoidHostClass`. */
export const hostOptions = {
    animate: {
        hover: 'animation-trapezoid-animate-on-hover',
        active: 'animation-trapezoid-animate-on-active',
        always: 'animation-trapezoid-animate-active'
    }
} as const satisfies OptionTable;

/** One empty element. */
export const parts = { root: 'animation-trapezoid' } as const satisfies PartList;

/** css-ui's variables, without their prefix. Those of a text inside the shape are left out: it has none. */
export const vars = {
    prefix: 'animation-trapezoid',
    names: {
        /** Opacity of the whole shape, from 0 to 1. */
        opacity: 'number',
        /**
         * Distance of the tilt, a length. A larger one bends the shape less: on a tall element take
         * about a fifth of its height. Unset: `10px`, twice that on a phone.
         */
        perspective: 'css',
        /** Tilt. A negative angle turns the shape upside down. Unset: `2deg`. */
        'transform-rotate': 'css',
        /** Size, `1` is as large as the element that holds it. */
        'transform-scale': 'number',
        /** Distance from the top of the element that holds it. Unset: `5%`. */
        'position-top': 'css',
        /** Distance from the left of the element that holds it. Unset: `0`. */
        'position-left': 'css',
        /** Line width of an outlined shape. Unset: `2px`. */
        'border-size': 'css',
        /** Corner radius. Unset: `6px`. */
        'border-radius': 'css',
        /** Tilt while engaged. It does not follow `transform-rotate`: set both. */
        'active-transform-rotate': 'css',
        /** Size while engaged. Unset: `1.04`, whatever `transform-scale` is. */
        'active-transform-scale': 'number',
        /** Distance from the top while engaged. It does not follow `position-top`: set both. */
        'active-position-top': 'css',
        /** Distance from the left while engaged. It does not follow `position-left`: set both. */
        'active-position-left': 'css',
        /** Line width while engaged. It does not follow `border-size`: set both. */
        'active-border-size': 'css',
        /** Time of the change. Unset: the theme's `--duration`, then `0.3s`. */
        duration: 'css',
        /**
         * Fill, or the line of an outlined shape. In an element with a role set `active-main-color`
         * too, or the role's engaged colour takes its place.
         */
        'main-color': 'triplet',
        /** Fill or line while engaged. */
        'active-main-color': 'triplet',
        /** Opacity of the fill or line, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the fill or line while engaged. Unset: the resting one. */
        'active-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
