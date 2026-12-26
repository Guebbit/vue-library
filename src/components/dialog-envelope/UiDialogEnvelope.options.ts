/**
 * @module
 * What each option of `UiDialogEnvelope` writes, the classes it always has, and the css-ui variables
 * it offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { options as dialog, parts as dialogParts } from '../dialog/UiDialog.options.ts';

/** Every envelope css-ui draws. The medium size has no class. */
export const options = {
    size: dialog.size,
    airmail: { true: 'dialog-envelope-airmail' },
    confetti: { true: 'dialog-envelope-confetti' }
} as const satisfies OptionTable;

/** The `<dialog>` is the envelope; everything else stands in the letter. */
export const parts = {
    root: 'dialog-envelope',
    letter: 'dialog-envelope-letter',
    media: 'dialog-envelope-media',
    header: dialogParts.header,
    title: dialogParts.title,
    close: dialogParts.close,
    content: dialogParts.content,
    footer: dialogParts.footer
} as const satisfies PartList;

/** css-ui's public variables. The private ones of its folds, flight and confetti are left out. */
export const vars = {
    prefix: 'dialog-envelope',
    names: {
        /** Width of the open envelope; never more than the screen. The letter is a little narrower. Wins over `size`. */
        width: 'css',
        /** The least distance to the edge of the screen. */
        inset: 'css',
        /** Padding inside the letter. */
        padding: 'css',
        /** Corners of the envelope and of the letter. */
        'border-radius': 'css',
        /** Height of the line along the top of the letter. With a unit: `'0px'` for none, not `'0'`. */
        'border-width': 'css',
        /** The paper of the envelope and the line of the letter. */
        'main-color': 'triplet',
        /** What reads on the paper: here it only shades the side folds. Give it the opener's. */
        'on-main-color': 'triplet',
        /** The seal and the lining. */
        'seal-color': 'triplet',
        /** The text on the seal. */
        'on-seal-color': 'triplet',
        /** Opacity of the layer over the page behind, 0 to 1. */
        'overlay-opacity': 'number',
        /** Colour of that layer. */
        'overlay-color': 'triplet',
        /** How high (z-index) one with `nonModal` lies. A modal one is over everything. */
        layer: 'number',
        /** Time of the closing. The opening takes twice as long, the confetti four times. */
        duration: 'css'
    }
} as const satisfies VarTable;

/** Written by the prop `seal`, not offered in `vars`. The opener writes it too. */
export const ownVars = {
    prefix: 'dialog-envelope',
    names: { seal: 'css' }
} as const satisfies VarTable;
