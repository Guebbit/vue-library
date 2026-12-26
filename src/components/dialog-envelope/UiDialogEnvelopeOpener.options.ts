/**
 * @module
 * What each option of `UiDialogEnvelopeOpener` writes, the class it always has, and the css-ui
 * variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The envelope as it lies on the page. */
export const options = {
    airmail: { true: 'dialog-envelope-airmail' },
    animate: { hover: animateClasses.hover }
} as const satisfies OptionTable;

/** The button. Flap, seal and folds are drawn by css-ui on the button itself. */
export const parts = { root: 'dialog-envelope-opener' } as const satisfies PartList;

/** Of css-ui's public variables those that change something on the closed envelope. */
export const vars = {
    prefix: 'dialog-envelope',
    names: {
        /** Width of the envelope on the page. Its height follows. */
        'opener-width': 'css',
        /** Corners of the envelope. */
        'border-radius': 'css',
        /** The paper. */
        'main-color': 'triplet',
        /** The text. */
        'on-main-color': 'triplet',
        /** The seal and the lining. */
        'seal-color': 'triplet',
        /** The text on the seal. */
        'on-seal-color': 'triplet',
        /** Time of the lifting flap. */
        duration: 'css'
    }
} as const satisfies VarTable;
