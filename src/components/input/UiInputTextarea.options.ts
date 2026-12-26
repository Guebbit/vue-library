/**
 * @module
 * The options of `UiInputTextarea`: those of `UiInput`, and two more variables for its height.
 */
import type { VarTable } from '../../internal/index';
import {
    options as inputOptions,
    parts as inputParts,
    vars as inputVars
} from './UiInput.options.ts';

/** Every look css-ui draws: the same box. */
export const options = inputOptions;

/** The box, and what may stand in it beside the control. */
export const parts = inputParts;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input',
    names: {
        ...inputVars.names,
        /** Lowest height, in lines. Unset: 3. */
        'textarea-rows': 'number',
        /** The height in lines at which it stops growing and scrolls. Unset: 10. */
        'textarea-max-rows': 'number'
    }
} as const satisfies VarTable;
