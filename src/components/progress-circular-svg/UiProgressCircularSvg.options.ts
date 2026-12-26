/**
 * @module
 * What each option of `UiProgressCircularSvg` writes, the classes of its parts, and the css-ui
 * variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** When the active colours show, and the two states. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the middle with the number in it, and the drawing. */
export const parts = {
    root: 'progress-circular-svg',
    header: 'progress-bar-header',
    body: 'progress-bar-body'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'progress-circular-svg',
    names: {
        /** Width of the ring. Unset: as wide as its container, and 300px in a flex row. */
        size: 'css',
        /** Width of the filled line, a percentage of the ring's width. Unset: `3%`. */
        thickness: 'css',
        /** Width of the track under it, a percentage of the ring's width. Unset: `4%`. */
        'track-thickness': 'css',
        /** Time the ring takes to reach a new value, and of the colour changes. Unset: `0.5s`. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Opacity of the veil over the picture, from 0 to 1. Unset: no veil. */
        'overlay-opacity': 'number',
        /** Opacity of the veil while `animate` shows the active colours. Unset: as at rest. */
        'active-overlay-opacity': 'number',
        /** Colour of the veil: three numbers, no opacity. Unset: the page's surface. */
        'overlay-color': 'triplet',
        /** Colour of the filled line: three numbers. With an opacity the line is not drawn. */
        'main-color': 'triplet',
        /**
         * Colour of the track: three numbers. With an opacity the track is not drawn. Unset: the
         * page's text colour, at 20% opacity without a role.
         */
        'on-main-color': 'triplet',
        /** Colour of the filled line while `animate` shows it: three numbers, no opacity. */
        'active-main-color': 'triplet',
        /** Colour of the track while `animate` shows it: three numbers, no opacity. */
        'active-on-main-color': 'triplet'
    }
} as const satisfies VarTable;

/** Written from the prop `value`, together with what is read aloud. Not offered in `vars`. */
export const ownVars = {
    prefix: 'progress-circular-svg',
    names: { value: 'number' }
} as const satisfies VarTable;
