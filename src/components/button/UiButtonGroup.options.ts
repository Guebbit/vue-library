/**
 * @module
 * `UiButtonGroup` has no look of its own: what it takes, it hands to its buttons.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Empty: `variant`, `size` and `animate` are written by each button, from its own table. */
export const options = {} as const satisfies OptionTable;

/** The wrapper. */
export const parts = { root: 'button-group' } as const satisfies PartList;

/** The one variable of css-ui's button that the wrapper reads. */
export const vars = {
    prefix: 'button',
    names: {
        /** Corner of the whole group. */
        'border-radius': 'css'
    }
} as const satisfies VarTable;
