/**
 * @module
 * What each option of `UiPanelAction` writes, the classes of its parts, and the css-ui variables it
 * offers. It is css-ui's Panel with a title and a row of actions, so most comes from there.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { panelParts, panelRows, panelVars } from '../panel/panel-base.options.ts';

/** Every look css-ui draws. The shadow on the text is always on, so it is no option here. */
export const options = {
    overlay: panelRows.overlay,
    placement: panelRows.placement,
    sizeFromMedia: panelRows.sizeFromMedia,
    actionsPlacement: { below: null, left: 'panel-left-actions', right: 'panel-right-actions' }
} as const satisfies OptionTable;

/** The root, the parts of every panel, and the two of this one. */
export const parts = {
    root: 'panel-action',
    ...panelParts,
    title: 'panel-title',
    actions: 'panel-actions'
} as const satisfies PartList;

/** The variables of every panel, and the length of a line. */
export const vars = {
    prefix: 'panel-action',
    names: {
        ...panelVars.names,
        /** Padding of the content, and the space before the actions. Half of it lies between two other parts, and between two actions. */
        padding: 'css',
        /** Longest line of the title and of the text. `none`: the whole panel. */
        'text-width': 'css'
    }
} as const satisfies VarTable;
