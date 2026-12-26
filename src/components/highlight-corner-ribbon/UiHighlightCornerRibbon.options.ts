/**
 * @module
 * What each option of `UiHighlightCornerRibbon` writes, the class it always has, and the css-ui
 * variables it offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Where the ribbon lies, and css-ui's two sizes. */
export const options = {
    corner: {
        'top-left': 'ribbon-top-left',
        'top-right': 'ribbon-top-right',
        'bottom-left': 'ribbon-bottom-left',
        'bottom-right': 'ribbon-bottom-right'
    },
    size: { sm: 'highlight-corner-ribbon-sm', md: null }
} as const satisfies OptionTable;

/** Band and text are bare `<span>`s: there is only the root. */
export const parts = { root: 'highlight-corner-ribbon' } as const satisfies PartList;

/** css-ui's public variables. */
export const vars = {
    prefix: 'highlight-corner-ribbon',
    names: {
        /** Side of the square corner the ribbon covers. Band and text follow it, but not with `size="sm"`: there they keep their own sizes. */
        size: 'css',
        /** Least height of the band. For a thinner band lower the padding too. */
        height: 'css',
        /** Text size. */
        'font-size': 'css',
        /** Space above and below the text. */
        padding: 'css',
        /** Colour of the band. */
        'main-color': 'triplet',
        /** Colour of the text. */
        'on-main-color': 'triplet',
        /** Opacity of the band. */
        'main-color-opacity': 'number',
        /** Opacity of the text. */
        'on-main-color-opacity': 'number',
        /** Colour of the two folds, a whole CSS colour. Unset: a darker shade of the band. */
        'fold-color': 'color'
    }
} as const satisfies VarTable;
