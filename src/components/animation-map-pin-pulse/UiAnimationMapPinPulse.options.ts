/**
 * @module
 * What each option of `UiAnimationMapPinPulse` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. There is no `always`: unset already pulses without end. */
export const options = {
    entrance: { drop: 'animation-drop', bounce: 'animation-bounce' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        once: animateClasses.once
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the only class of its own. */
export const parts = { root: 'animation-map-pin-pulse' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'animation-map-pin-pulse',
    names: {
        /** Width of the pin's head. The whole box is 1.8 times as wide and 2.1 times as high. */
        size: 'css',
        /** Time of the drop or bounce. One pulse of the ring takes twice as long. */
        duration: 'css',
        /** Colour of the pin. */
        'main-color': 'triplet',
        /** Colour of the dot in the middle of the pin. */
        'on-main-color': 'triplet',
        /** Opacity of the pin, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the dot, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Colour the ring is made from: it is drawn half way to white. The role does not change it. */
        'pulse-color': 'triplet',
        /** Colour of the shadow under the pin, drawn at 0.3. The role does not change it. */
        'shadow-color': 'triplet'
    }
} as const satisfies VarTable;
