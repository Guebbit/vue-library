/**
 * @module
 * The group writes no class: css-ui draws none, and its looks are handed to the radios inside it.
 */
import type { OptionTable, PartList } from '../../internal/index';

/** None: `UiInputChoiceRadio` writes them. */
export const options = {} as const satisfies OptionTable;

/** No css-ui class on the group: the app arranges it. */
export const parts = {} as const satisfies PartList;
