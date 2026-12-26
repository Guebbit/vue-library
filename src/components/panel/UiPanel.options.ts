/**
 * @module
 * What each option of `UiPanel` writes, the classes of its parts, and the css-ui variables it
 * offers: the shared tables of all panels, whole.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { panelParts, panelRows, panelVars } from './panel-base.options.ts';

/** Every look css-ui's Panel draws. */
export const options = {
    overlay: panelRows.overlay,
    placement: panelRows.placement,
    sizeFromMedia: panelRows.sizeFromMedia,
    textShadow: panelRows.textShadow
} as const satisfies OptionTable;

/** The root, and the parts of every panel. */
export const parts = { root: 'panel', ...panelParts } as const satisfies PartList;

/** The variables of every panel. */
export const vars = {
    prefix: 'panel',
    names: { ...panelVars.names }
} as const satisfies VarTable;
