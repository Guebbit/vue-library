/**
 * @module
 * What each option of `UiHighlightRollup` writes, the class it always has, the css-ui variables it
 * offers, and the classes of an element around it.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** What moves, where it comes from, and what sets it off. */
export const options = {
    kind: { fill: null, doors: 'highlight-rollup-doors', mirror: 'highlight-rollup-mirror' },
    from: {
        bottom: null,
        top: 'highlight-rollup-reverse',
        left: 'highlight-rollup-horizontal highlight-rollup-reverse',
        right: 'highlight-rollup-horizontal',
        'top-left': 'highlight-rollup-skew-top-left',
        'top-right': 'highlight-rollup-skew-top-right',
        'bottom-left': 'highlight-rollup-skew-bottom-left',
        'bottom-right': 'highlight-rollup-skew-bottom-right'
    },
    invert: { true: 'highlight-invert' },
    vertical: { true: 'highlight-rollup-doors-vertical' },
    // Two classes, as in css-ui's examples: the second gives the open doors the engaged colour.
    openOn: {
        hover: 'highlight-rollup-doors-open-on-hover animate-on-hover',
        active: 'highlight-rollup-doors-open-on-active animate-on-active',
        always: 'highlight-rollup-doors-open-active animate-active'
    },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** Fill, doors and sweep are pseudo-elements: there is only the root. */
export const parts = { root: 'highlight-rollup' } as const satisfies PartList;

/** On an element around doors or mirrors: `highlightRollupHostClass`. */
export const hostOptions = {
    doors: {
        hover: 'highlight-rollup-doors-animate-on-hover',
        active: 'highlight-rollup-doors-animate-on-active',
        always: 'highlight-rollup-doors-animate-active'
    },
    'doors-open': {
        hover: 'highlight-rollup-doors-animate-open-on-hover',
        active: 'highlight-rollup-doors-animate-open-on-active',
        always: 'highlight-rollup-doors-animate-open-active'
    },
    mirror: {
        hover: 'highlight-rollup-mirror-animate-on-hover',
        active: 'highlight-rollup-mirror-animate-on-active',
        always: 'highlight-rollup-mirror-animate-active'
    }
} as const satisfies OptionTable;

/** css-ui's public variables. */
export const vars = {
    prefix: 'highlight-rollup',
    names: {
        /** Padding, on an element that brings none. Fill only. Unset: `1em 2em`. */
        padding: 'css',
        /** Time the movement takes. Unset: the theme's `--duration`, then `0.3s`. */
        duration: 'css',
        /** Slant of the four corner fills. Unset: `-45deg`. */
        skew: 'css',
        /** How far outside the element a corner fill waits. Unset: `-20px`. */
        'skew-distance': 'css',
        /** Tilt of the doors. Unset: `15deg`. */
        tilt: 'css',
        /** Opacity of the mirror's sweep at rest. Unset: `0.2`. */
        opacity: 'number',
        /** Opacity of the sweep while engaged. Unset: `0.2`. */
        'active-opacity': 'number',
        /** Rotation of the sweep at rest. Unset: `35deg`. */
        rotation: 'css',
        /** Rotation of the sweep while engaged. Unset: `10deg`. */
        'active-rotation': 'css',
        /** Top offset of the sweep at rest. Unset: `-70%`. */
        'position-top': 'css',
        /** Top offset of the sweep while engaged. Unset: `-40%`. */
        'active-position-top': 'css',
        /** Colour of fill, doors and sweep at rest. Unset: the role's, then the page's text colour. */
        'main-color': 'triplet',
        /** The same while engaged. Unset: the role's, then the resting colour. */
        'active-main-color': 'triplet',
        /** Text on it at rest. Unset: the role's, then the page's surface colour. */
        'on-main-color': 'triplet',
        /** The same while engaged. Unset: the role's, then the resting colour. */
        'active-on-main-color': 'triplet',
        /** Opacity of fill, doors and sweep at rest. Unset: `1`. */
        'main-color-opacity': 'number',
        /** The same while engaged. Unset: the resting opacity. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text on it at rest. Unset: `1`. */
        'on-main-color-opacity': 'number',
        /** The same while engaged. Unset: the resting opacity. */
        'active-on-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
