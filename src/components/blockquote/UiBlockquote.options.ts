/**
 * @module
 * What each option of `UiBlockquote` writes, the class it always has, and the css-ui variables it
 * offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui's Blockquote draws. */
export const options = {
    border: {
        left: 'border-left',
        right: 'border-right',
        top: 'border-top',
        bottom: 'border-bottom'
    },
    quotes: { left: 'quote-left', right: 'quote-right', both: 'quote-left quote-right' },
    quotePlacement: { sides: 'quote-sides', center: 'center-quote' },
    citeAlign: { right: 'cite-right', center: 'cite-center' },
    citeTag: { true: 'cite-tag' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' }
} as const satisfies OptionTable;

/** The root. The `<cite>` has no class of its own. */
export const parts = { root: 'blockquote' } as const satisfies PartList;

/** css-ui's variables, all of them public. */
export const vars = {
    prefix: 'blockquote',
    names: {
        /** Width of the borders drawn by `border`. */
        'border-size': 'css',
        /**
         * Padding. A quote mark widens its own side to 3em, `quotePlacement="center"` the top and
         * the bottom.
         */
        padding: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Duration of the colour change. */
        duration: 'css',
        /** Colour of cite, quote marks, badge and borders. */
        'main-color': 'triplet',
        /** Opacity of that colour, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Text of the badge. */
        'on-main-color': 'triplet',
        /** Fill when engaged. Unset: the main colour. */
        'active-main-color': 'triplet',
        /** Text, cite and quote marks when engaged. */
        'active-on-main-color': 'triplet',
        /** Corner radius. */
        'border-radius': 'css',
        /** Border width of the sides that `border` does not name. */
        'border-width': 'css',
        /** Border colour. It wins over the colour role. */
        'border-color': 'triplet',
        /** Opacity of the border colour, from 0 to 1. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
