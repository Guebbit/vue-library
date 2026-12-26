/**
 * @module
 * What each option of `UiInputChoiceSwitch` writes.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { boxVars, labelOptions, markVars } from './UiInputChoiceCheckbox.options.ts';

/** Every look css-ui draws for a switch. */
export const options = {
    ...labelOptions,
    reverse: { true: 'input-choice-reverse' }
} as const satisfies OptionTable;

/** The label around the control, and the second line. */
export const parts = {
    root: 'input-choice input-choice-switch',
    note: 'input-choice-text'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-choice',
    names: {
        ...boxVars,
        ...markVars,
        /** Length of the track. */
        'switch-width': 'css'
    }
} as const satisfies VarTable;
