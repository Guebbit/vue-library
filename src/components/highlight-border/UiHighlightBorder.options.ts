/**
 * @module
 * What each option of `UiHighlightBorder` writes, on the root or on its lines, the class it always
 * has, and the css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The first three are written on the lines, the others on the root. */
export const options = {
    lines: {
        top: 'highlight-border-top',
        bottom: 'highlight-border-bottom',
        left: 'highlight-border-left',
        right: 'highlight-border-right'
    },
    reverse: {
        top: 'highlight-border-reverse',
        bottom: 'highlight-border-reverse',
        left: 'highlight-border-reverse',
        right: 'highlight-border-reverse'
    },
    reveal: { true: 'highlight-border-reveal' },
    invert: { true: 'highlight-invert' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** A line has no class but its options'. */
export const parts = { root: 'highlight-border' } as const satisfies PartList;

/** css-ui's public variables. */
export const vars = {
    prefix: 'highlight-border',
    names: {
        /** Thickness of the lines. */
        size: 'css',
        /** Time a line takes to leave. It arrives in one and a half times that. */
        duration: 'css',
        /** Padding of a box that brings none of its own. */
        padding: 'css',
        /** Outer margin of a box that brings none of its own. */
        margin: 'css',
        /** Colour of the lines at rest. For your own colour set `active-main-color` too. */
        'main-color': 'triplet',
        /** Opacity of the resting colour. */
        'main-color-opacity': 'number',
        /** Colour of the lines while they are drawn, which is when they are seen. */
        'active-main-color': 'triplet',
        /** Opacity of the colour while drawn. */
        'active-main-color-opacity': 'number',
        /** Any CSS background for the lines, such as a gradient, in place of the colour. */
        background: 'css',
        /** Corner of a box that brings none of its own. The lines stay straight. */
        'border-radius': 'css',
        /** Width of a steady border around the box, beside the lines. */
        'border-width': 'css',
        /** Colour of that steady border. */
        'border-color': 'triplet',
        /** Opacity of that steady border. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
