/**
 * @module
 * What the option of `UiHighlightBelt` writes, the class it always has, and the css-ui variables it
 * offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The folds, by the end of the belt they hang from. */
export const options = {
    bend: {
        top: 'bend-top',
        bottom: 'bend-bottom',
        'top-left': 'bend-top-left',
        'top-right': 'bend-top-right',
        'bottom-left': 'bend-bottom-left',
        'bottom-right': 'bend-bottom-right'
    }
} as const satisfies OptionTable;

/** The folds are pseudo-elements, the label a bare `<b>`: there is only the root. */
export const parts = { root: 'highlight-belt' } as const satisfies PartList;

/** css-ui's public variables, without `translate`, which it works out itself. */
export const vars = {
    prefix: 'highlight-belt',
    names: {
        /** Least height of the belt. A label on two lines makes it higher. */
        size: 'css',
        /** Height of the folds, and part of how far the belt passes its card. It is not a border. */
        'border-width': 'css',
        /** The belt is wider than its card by this and `border-width` together, less 6px. */
        angle: 'css',
        /** Radius of the corners without a fold. */
        'border-radius': 'css',
        /** Colour of the belt. Set `on-main-color` with it, so that the text can be read. */
        'main-color': 'triplet',
        /** Colour of the text. */
        'on-main-color': 'triplet',
        /** Opacity of the belt, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the text, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Colour of the folds: a whole colour, such as `#036`. Unset: the belt's colour, darker. */
        'fold-color': 'color',
        /** Colour of the shadow. */
        'shadow-color': 'triplet',
        /** Outer margin. */
        margin: 'css'
    }
} as const satisfies VarTable;
