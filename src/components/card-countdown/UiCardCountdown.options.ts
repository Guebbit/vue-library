/**
 * @module
 * The class of `UiCardCountdown` and the css-ui variables it hands to each unit it draws. It has no
 * look of its own: every other option is a unit's.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { vars as unitVars } from './UiCardCountdownUnit.options.ts';

/** The group itself has one look. */
export const options = {} as const satisfies OptionTable;

/** The box around the units. */
export const parts = { root: 'card-countdown-group' } as const satisfies PartList;

/** A unit's variables: the group writes none on itself. */
export const vars = {
    prefix: 'card-countdown',
    names: { ...unitVars.names }
} as const satisfies VarTable;
