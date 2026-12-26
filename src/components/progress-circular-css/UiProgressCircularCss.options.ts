/**
 * @module
 * What each option of `UiProgressCircularCss` writes, the classes it always has, and the css-ui
 * variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `number` is what unset looks like. */
export const options = {
    display: { number: null, numberless: 'numberless-mode', simplified: 'simplified-mode' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always,
        once: animateClasses.once
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root. `unknown` is written while the value is not known. */
export const parts = {
    root: 'progress-circular-css',
    unknown: 'progress-circular-css-indeterminate'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'progress-circular-css',
    names: {
        /** Width of the ring. Unset: `100%`, the width of its container. */
        size: 'css',
        /** Width of the band: a percentage of the ring's width, or a length. Unset: `11%`. */
        thickness: 'css',
        /** Time of the fill on load, and of a later change of the value. Unset: `0.5s`. */
        duration: 'css',
        /** Time of one turn while the value is unknown. Unset: `1.2s`. */
        'turn-duration': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Colour of the part done. */
        'main-color': 'triplet',
        /**
         * Colour of the part still to do; the role does not change it. Three numbers only: with an
         * opacity (`0 0 0 / 0.5`) the ring disappears.
         */
        'on-main-color': 'triplet',
        /** Colour of the part done while `animate` shows the active colours. */
        'active-main-color': 'triplet',
        /**
         * Colour of the part still to do while `animate` shows the active colours. Three numbers
         * only: with an opacity the ring disappears.
         */
        'active-on-main-color': 'triplet'
    }
} as const satisfies VarTable;

/** Written from the prop `value`, together with what is read aloud. Not offered in `vars`. */
export const ownVars = {
    prefix: 'progress-circular-css',
    names: { value: 'number' }
} as const satisfies VarTable;
