/**
 * @module
 * What each option of `UiInputSelectList` writes, and the classes of what stands in its box and its
 * list. A disabled one writes `aria-disabled`, not a class.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import {
    boxOptions,
    boxVars,
    listVars,
    options as selectOptions,
    parts as selectParts
} from './UiInputSelect.options.ts';

/** The looks of the box, and the one line of `compact`. */
export const options = {
    ...boxOptions,
    readonly: selectOptions.readonly,
    compact: { true: 'input-select-compact' }
} as const satisfies OptionTable;

/** The box, what stands in it, and the rows of the list. */
export const parts = {
    ...selectParts,
    paired: 'input-select-paired',
    tag: 'input-select-tag',
    remove: 'input-select-remove',
    toggle: 'input-select-toggle',
    placeholder: 'input-select-placeholder',
    count: 'input-select-count',
    list: 'input-select-list',
    filter: 'input-select-filter',
    group: 'input-select-group',
    option: 'input-select-option',
    empty: 'input-select-empty'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-select',
    names: {
        ...boxVars,
        ...listVars,
        /** Corner of a tag. `'5em'` for a pill. */
        'tag-radius': 'css',
        /** Opacity of the placeholder. */
        'placeholder-opacity': 'number',
        /** How high (z-index) a box whose list is open lies over the rest. Not with `popover`. */
        layer: 'number'
    }
} as const satisfies VarTable;
