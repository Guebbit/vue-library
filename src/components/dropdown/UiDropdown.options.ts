/**
 * @module
 * What each option of `UiDropdown` writes, the class it always has, and the css-ui variables it
 * offers. The places and looks are Popover's.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { popoverRows } from '../popover/popover-base.options.ts';

/** `variant` has no `filled`: the box is a sheet of the page, never filled with the role. */
export const options = {
    placement: popoverRows.placement,
    align: { start: null, center: 'popover-align-center', end: 'popover-align-end' },
    variant: { outlined: popoverRows.variant.outlined, tonal: popoverRows.variant.tonal }
} as const satisfies OptionTable;

/** The box. */
export const parts = { root: 'dropdown' } as const satisfies PartList;

/** css-ui's public variables. The private ones of its fill, line and rows are left out. */
export const vars = {
    prefix: 'dropdown',
    names: {
        /** Space above and below the text of an entry. One and a half times it at its sides. */
        'item-padding': 'css',
        /** Space between the edge of the box and its entries. */
        padding: 'css',
        /** Corner of the box. An entry has it less the padding. */
        'border-radius': 'css',
        /** Line around the box, with its unit. */
        'border-width': 'css',
        /** The same line with `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** Distance between the box and its button. */
        gap: 'css',
        /** Never wider than this, unless its button is, nor than the screen. */
        'max-width': 'css',
        /** Taller than this it scrolls. Never more than the room there is. */
        'max-height': 'css',
        /** Share of the role in the fill of `variant="tonal"`: a percentage, `'12%'`. */
        'tonal-opacity': 'css',
        /** It arrives in two thirds of this time and leaves in half. */
        duration: 'css',
        /** Colour of the icons and the chosen entry, and the fill of an entry that reacts. */
        'main-color': 'triplet',
        /** Text of an entry that reacts. */
        'on-main-color': 'triplet',
        /** Another fill for the entry that reacts. */
        'active-main-color': 'triplet',
        /** The text on that fill. */
        'active-on-main-color': 'triplet',
        /** Colour of the entries with `danger`. */
        'danger-color': 'triplet'
    }
} as const satisfies VarTable;
