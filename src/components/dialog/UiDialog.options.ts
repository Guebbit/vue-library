/**
 * @module
 * What each option of `UiDialog` writes, the classes it always has, and the css-ui variables it
 * offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every place and width css-ui's Dialog draws. The middle and the medium size have no class. */
export const options = {
    placement: {
        center: null,
        start: 'dialog-start',
        end: 'dialog-end',
        bottom: 'dialog-bottom'
    },
    size: { sm: 'dialog-sm', md: null, lg: 'dialog-lg' }
} as const satisfies OptionTable;

/** The `<dialog>` and what stands inside it. */
export const parts = {
    root: 'dialog',
    header: 'dialog-header',
    title: 'dialog-title',
    close: 'dialog-close',
    content: 'dialog-content',
    footer: 'dialog-footer'
} as const satisfies PartList;

/** css-ui's public variables. The private ones of its motion are left out. */
export const vars = {
    prefix: 'dialog',
    names: {
        /** Width of the box, a drawer or a sheet; never more than the screen. Wins over `size`. */
        width: 'css',
        /** The least distance between the box and the edge of the screen. */
        inset: 'css',
        /** Padding of the parts. Half of it lies between two parts. */
        padding: 'css',
        /** Corner of the box. A drawer and a sheet have none at the edge of the screen. */
        'border-radius': 'css',
        /** Height of the coloured line along the first edge. With a unit: `'0px'` for none, not `'0'`. */
        'border-width': 'css',
        /** Colour of that line, in place of the role's. */
        'main-color': 'triplet',
        /** Opacity of the layer over the page behind, 0 to 1. */
        'overlay-opacity': 'number',
        /** Colour of that layer. */
        'overlay-color': 'triplet',
        /** How high (z-index) a dialog with `nonModal` lies. A modal one is over everything. */
        layer: 'number',
        /** Time of the opening. Closing takes two thirds of it. */
        duration: 'css'
    }
} as const satisfies VarTable;
