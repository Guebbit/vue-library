/**
 * @module
 * What each option of `UiAnimationRotatingSquares` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every state css-ui draws. There is no `always`: unset already turns without end. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        once: animateClasses.once
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the only class of its own. */
export const parts = { root: 'animation-rotating-squares' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'animation-rotating-squares',
    names: {
        /** Side of a square. The turning corners reach 21 % further out on every side. Unset: 200px; beside a text 24px to 48px. */
        size: 'css',
        /** Thickness of the frame. Unset: 2.5 % of the size, at least 2px. */
        'border-width': 'css',
        /** Added to the thickness of the frame, inside it. Always with a unit, `0px` too. */
        'border-gap': 'css',
        /** Corner radius of a square. Always with a unit, `0px` too. */
        'border-radius': 'css',
        /** Time of one full turn. The next turn goes back. Unset: 2s. */
        duration: 'css',
        /** Outer margin: the room for the turning corners. Unset: 21 % of the size. With `0` they cross what stands beside. */
        margin: 'css',
        /** Colour of the frames. */
        'main-color': 'triplet',
        /** Opacity of the frames, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Inside of a frame, a whole colour: the one of the ground behind it. `transparent` gives solid squares. A variable that holds three numbers goes in `rgb()`: `rgb(var(--surface))`. Unset: the page's surface colour. */
        'main-background': 'color'
    }
} as const satisfies VarTable;
