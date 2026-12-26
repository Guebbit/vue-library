/**
 * @module
 * What each option of `UiInputChoiceSegmented` writes, and the classes of its segments.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { lookOptions, lookVars } from './UiInputChoiceCheckbox.options.ts';

/** Every look css-ui draws for a segmented control. */
export const options = {
    ...lookOptions,
    variant: { outlined: 'input-choice-outlined' }
} as const satisfies OptionTable;

/** The box, one label in it, and its icon. */
export const parts = {
    root: 'input-choice input-choice-segmented',
    segment: 'input-choice-segment',
    icon: 'input-choice-icon'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-choice',
    names: {
        ...lookVars,
        /** Line of the outlined box takes half of it. */
        'border-width': 'css',
        /** Step of the distances inside a segment. */
        padding: 'css',
        /** Text of the chosen segment. */
        'on-main-color': 'triplet',
        /** Corner of the box. */
        'border-radius': 'css'
    }
} as const satisfies VarTable;
