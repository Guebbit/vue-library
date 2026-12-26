/**
 * @module
 * The class of `UiCardPricingGroup` and css-ui's variables of the row. It has no options.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** None: css-ui draws the row in one way. */
export const options = {} as const satisfies OptionTable;

/** The root, its only class. */
export const parts = { root: 'card-pricing-group' } as const satisfies PartList;

/** css-ui writes them under the plan's prefix. */
export const vars = {
    prefix: 'card-pricing',
    names: {
        /** Space between two plans. Unset: `24px`. */
        'group-gap': 'css',
        /** The narrowest a plan gets before the row wraps. Unset: `15em`. */
        'group-min': 'css'
    }
} as const satisfies VarTable;
