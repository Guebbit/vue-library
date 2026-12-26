/**
 * @module
 * What each option of `UiPopover` writes, the classes it always has, and the css-ui variables it
 * offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { popoverParts, popoverRows } from './popover-base.options.ts';

/** Every place and look css-ui's Popover draws. Below the button, in the middle, needs no class. */
export const options = { ...popoverRows } as const satisfies OptionTable;

/** The box and what stands inside it. */
export const parts = { root: 'popover', ...popoverParts } as const satisfies PartList;

/** css-ui's public variables. The private ones of its fill, line and arrow are left out. */
export const vars = {
    prefix: 'popover',
    names: {
        /** Padding at the edge of the box. Half of it lies between two parts. */
        padding: 'css',
        /** Corner of the box. */
        'border-radius': 'css',
        /** Line around the box and its arrow, with its unit. */
        'border-width': 'css',
        /** The same line with `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** How far the arrow reaches out of the box. With a unit: `'0px'` for none, not `'0'`. */
        'arrow-size': 'css',
        /** Distance between the arrow and the button. */
        gap: 'css',
        /** Never wider than this, nor than the screen. */
        'max-width': 'css',
        /** Never taller than this, nor than the room there is: then the text scrolls. */
        'max-height': 'css',
        /** Share of the role in the fill of `variant="tonal"`: a percentage, `'12%'`. */
        'tonal-opacity': 'css',
        /** It arrives in two thirds of this time and leaves in half. */
        duration: 'css',
        /** Colour of the box, in place of the role's. */
        'main-color': 'triplet',
        /** Colour of its text. */
        'on-main-color': 'triplet'
    }
} as const satisfies VarTable;
