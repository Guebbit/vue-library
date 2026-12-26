/**
 * @module
 * What each option of `UiInputSelectChips` writes. css-ui draws no box around chips, so there is no
 * fill, no line and no ring.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { boxOptions } from './UiInputSelect.options.ts';

/** The looks of each chip. */
export const options = {
    size: boxOptions.size,
    shape: boxOptions.shape,
    status: boxOptions.status
} as const satisfies OptionTable;

/** The place of the chips, and one chip. */
export const parts = {
    root: 'input-select',
    chips: 'input-select-chips',
    chip: 'input-select-chip'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-select',
    names: {
        /** Room in a chip. The gap and every size derive from it. */
        padding: 'css',
        /** Corner of a chip. Wins over `shape`. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of every change. */
        duration: 'css',
        /** Colour of a chosen chip. Unset takes the role. */
        'accent-color': 'triplet',
        /** Colour of the error state. Unset takes the theme's `--error`. */
        'error-color': 'triplet',
        /** Colour of the success state. Unset takes the theme's `--success`. */
        'success-color': 'triplet'
    }
} as const satisfies VarTable;
