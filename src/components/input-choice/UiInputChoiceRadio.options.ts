/**
 * @module
 * What each option of `UiInputChoiceRadio` writes. `UiInputChoiceRadioGroup` takes the same words.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { boxVars, labelOptions } from './UiInputChoiceCheckbox.options.ts';

/** Every look css-ui draws for a radio. Its point has no drawing of its own. */
export const options = {
    ...labelOptions,
    reverse: { true: 'input-choice-reverse' }
} as const satisfies OptionTable;

/** The label around the control, and the second line. */
export const parts = {
    root: 'input-choice',
    note: 'input-choice-text'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-choice',
    names: boxVars
} as const satisfies VarTable;
