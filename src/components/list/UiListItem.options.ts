/**
 * @module
 * What each option of `UiListItem` writes, and the class of the icon in it. The `<li>` has no class
 * of its own, and css-ui's variables go on the list.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList } from '../../internal/index';

/** The states of one row, written on its `<li>`. */
export const options = {
    animate: { always: animateClasses.always },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The icon the app puts in a row. */
export const parts = { icon: 'icon' } as const satisfies PartList;
