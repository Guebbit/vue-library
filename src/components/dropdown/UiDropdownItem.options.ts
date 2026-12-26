/**
 * @module
 * What each option of `UiDropdownItem` writes, and the classes of the entry and its parts.
 */
import type { OptionTable, PartList } from '../../internal/index';

/** The chosen look comes from `aria-current` or `aria-pressed`; the class `active` is the third way. */
export const options = {
    danger: { true: 'dropdown-danger' },
    active: { true: 'active' }
} as const satisfies OptionTable;

/** The link or button, and what stands at its two ends. The `<li>` around it has no class. */
export const parts = {
    item: 'dropdown-item',
    icon: 'dropdown-icon',
    note: 'dropdown-note'
} as const satisfies PartList;
