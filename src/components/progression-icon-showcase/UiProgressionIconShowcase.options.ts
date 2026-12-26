/**
 * @module
 * What each option of `UiProgressionIconShowcase` writes, the classes it always has, and the
 * css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every state css-ui draws. */
export const options = {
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
export const parts = { root: 'progression-icon-showcase' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'progression-icon-showcase',
    names: {
        /** Width and height of the whole disc, a length and not a percentage. The ring is 0.8 of it, a letter 0.4. Unset: 4em. */
        size: 'css',
        /** Time of one loop of the three items. The ring turns four times in it. Unset: 4s. */
        duration: 'css',
        /** Outer margin. Unset: the theme's, else none. */
        margin: 'css',
        /** Colour of the ring. */
        'main-color': 'triplet',
        /** Colour of the notch in the ring. Unset: the role's text colour, else the colour of the disc. */
        'on-main-color': 'triplet',
        /** Colour of the ring while `animate` is at work. Unset: the role's active colour, else the resting one. */
        'active-main-color': 'triplet',
        /** Colour of the notch while `animate` is at work. Unset: as the ring's. */
        'active-on-main-color': 'triplet',
        /** Opacity of the ring, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the notch, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of the ring while `animate` is at work. Unset: the resting one. */
        'active-main-color-opacity': 'number',
        /** Opacity of the notch while `animate` is at work. Unset: the resting one. */
        'active-on-main-color-opacity': 'number',
        /** Colour of the disc behind ring and items. Unset: the page's surface colour. */
        surface: 'triplet',
        /** Colour of the items: letters and svg. Unset: the page's text colour, never the role. */
        'on-surface': 'triplet'
    }
} as const satisfies VarTable;
