/**
 * @module
 * What `UiDisclosureGroup` writes itself. The words it hands to its rows are those of
 * `UiDisclosure.options.ts`: each row writes its own classes.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** None: css-ui's group is one class. */
export const options = {} as const satisfies OptionTable;

/** The element around the rows. */
export const parts = { root: 'disclosure-group' } as const satisfies PartList;

/** Of css-ui's Disclosure variables only the one that it reads on the group. */
export const vars = {
    prefix: 'disclosure',
    names: {
        /** Corner of the whole group. */
        'border-radius': 'css'
    }
} as const satisfies VarTable;
