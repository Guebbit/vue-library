/**
 * @module
 * What each option of `UiInputChoiceCard` writes, and the classes of its lines.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { boxVars, labelOptions, markVars } from './UiInputChoiceCheckbox.options.ts';

/** Every look css-ui draws for a card. */
export const options = {
    ...labelOptions
} as const satisfies OptionTable;

/** The label that is the whole tile, and what stands in it. */
export const parts = {
    root: 'input-choice input-choice-card',
    icon: 'input-choice-icon',
    title: 'input-choice-title',
    note: 'input-choice-text',
    meta: 'input-choice-meta'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-choice',
    names: {
        ...boxVars,
        ...markVars,
        /** Corner of the card and of its box. */
        'border-radius': 'css'
    }
} as const satisfies VarTable;
