/**
 * @module
 * The classes of `UiDropdownGroup`. Its title is Popover's.
 */
import type { OptionTable, PartList } from '../../internal/index';
import { popoverParts } from '../popover/popover-base.options.ts';

/** None: css-ui's group is one class. */
export const options = {} as const satisfies OptionTable;

/** The `<ul>` of the group, and the heading before it. */
export const parts = {
    root: 'dropdown-group',
    title: popoverParts.title
} as const satisfies PartList;
