/**
 * @module
 * What each option of `UiInputSelectTags` writes, and the classes of its tags. css-ui reads a
 * disabled box from `aria-disabled` and a read-only one from the text box, so neither has a class.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { boxOptions, boxVars } from './UiInputSelect.options.ts';

/** The looks of the box. */
export const options = { ...boxOptions } as const satisfies OptionTable;

/** The box, a tag, and the cross on it. */
export const parts = {
    root: 'input-select',
    tag: 'input-select-tag',
    tagError: 'input-select-tag-error',
    remove: 'input-select-remove'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-select',
    names: {
        ...boxVars,
        /** Corner of a tag. `'5em'` for a pill. */
        'tag-radius': 'css',
        /** Opacity of the placeholder. */
        'placeholder-opacity': 'number'
    }
} as const satisfies VarTable;
