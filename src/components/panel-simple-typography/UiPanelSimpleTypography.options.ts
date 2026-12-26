/**
 * @module
 * What each option of `UiPanelSimpleTypography` writes, the classes of its parts, and the css-ui
 * variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' }
} as const satisfies OptionTable;

/** The root, and its three kinds of text. */
export const parts = {
    root: 'panel-simple-typography',
    overline: 'panel-category',
    title: 'panel-title',
    text: 'panel-text'
} as const satisfies PartList;

/** css-ui's public variables. `category` is its word for the overline. */
export const vars = {
    prefix: 'panel-simple-typography',
    names: {
        /** Longest line of text. `none`: as wide as its place. Unset: `65ch`. */
        'max-width': 'css',
        /** Outer margin. `0 auto` puts the panel in the middle of a wider place. Unset: `0`. */
        margin: 'css',
        /** Padding. Unset: the page's `--padding`, then none. */
        padding: 'css',
        /** Time of the colour change. Unset: the page's `--duration`, then `0.3s`. */
        duration: 'css',
        /** Overline and its short line. Unset: the role's active colour, then its main colour, then the text colour. */
        'category-color': 'triplet',
        /** Overline and its short line while engaged. Unset: the resting colour. */
        'active-category-color': 'triplet',
        /** Title. Unset: the role's main colour, then the text colour. */
        'title-color': 'triplet',
        /** Title while engaged. Unset: `title-color`, then the role's active colour, then the resting colour. */
        'active-title-color': 'triplet',
        /** The role's main colour, for this panel only. */
        'main-color': 'triplet',
        /** The role's active colour, for this panel only. Unset: the page's, then the main colour. */
        'active-main-color': 'triplet'
    }
} as const satisfies VarTable;
