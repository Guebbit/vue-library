/**
 * @module
 * What each option of `UiCardDiorama` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. */
export const options = {
    reverse: { true: 'card-diorama-reverse' },
    portrait: { true: 'card-diorama-portrait' },
    drift: { true: 'card-diorama-drift' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always,
        once: animateClasses.once
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, its planes and its texts. */
export const parts = {
    root: 'card-diorama',
    layer: 'card-diorama-layer',
    content: 'card-diorama-content',
    overline: 'card-diorama-subtitle',
    title: 'card-diorama-title'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. A length always has a unit. */
export const vars = {
    prefix: 'card-diorama',
    names: {
        /**
         * Length of one step of depth. `7cqi` is 7 % of the card's width; `0px` makes the scene
         * flat.
         */
        'depth-step': 'css',
        /**
         * Angle of the card at rest, around its upright axis. Under about `20deg` the text stays
         * easy to read.
         */
        turn: 'css',
        /** Angle its top leans back at rest. */
        lean: 'css',
        /** Distance of the eye. Smaller is stronger. */
        perspective: 'css',
        /** Time the card takes to turn. */
        duration: 'css',
        /** Time of one sway of `drift`, from one side to the other. */
        'drift-duration': 'css',
        /** Width to height of the card: `4 / 3`. Wins over `portrait`. */
        ratio: 'css',
        /**
         * Width of the frame. No frame is `0px`, with the unit: a bare `0` also loses the round
         * corners.
         */
        'frame-width': 'css',
        /** Thickness of the frame: its inner side shows while the card is turned. */
        'frame-depth': 'css',
        /** Corner radius of the card. */
        'border-radius': 'css',
        /** Padding of the texts. */
        padding: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Colour of the ground under the texts. */
        'overlay-color': 'triplet',
        /**
         * Opacity of that ground. Under `0.7` white text is no longer sure to be read on a light
         * picture.
         */
        'overlay-opacity': 'number',
        /** Colour of the texts. */
        'on-overlay-color': 'triplet',
        /** Colour of the frame. Unset: the role, then a light tone of the page. */
        'main-color': 'triplet',
        /** Colour of the engaged frame. Unset: the role's, then the resting one. */
        'active-main-color': 'triplet'
    }
} as const satisfies VarTable;

/** Written on one plane, from its `depth`. Not offered in `vars`. */
export const ownVars = {
    prefix: 'card-diorama',
    names: { depth: 'number' }
} as const satisfies VarTable;
