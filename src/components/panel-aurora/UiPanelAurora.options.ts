/**
 * @module
 * What each option of `UiPanelAurora` writes, the classes of its parts, and the css-ui variables it
 * offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { panelParts, panelRows } from '../panel/panel-base.options.ts';

/** Every look css-ui draws. */
export const options = {
    sky: { clouds: null, horizon: 'panel-aurora-horizon', curtain: 'panel-aurora-curtain' },
    placement: { center: panelRows.placement.center, bottom: panelRows.placement.bottom },
    shape: { rounded: 'panel-aurora-rounded' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always,
        once: animateClasses.once
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the pocket with its texts, and the pause control. */
export const parts = {
    root: 'panel-aurora',
    content: panelParts.content,
    overline: 'panel-label',
    title: 'panel-title',
    text: 'panel-text',
    actions: 'panel-actions',
    pause: 'panel-pause'
} as const satisfies PartList;

/** css-ui's public variables. Panel's variables for a scrim do nothing here. */
export const vars = {
    prefix: 'panel-aurora',
    names: {
        /** Time of one sway of the light. The curtain crosses the panel in 2.5 times this. Unset: `24s`. */
        duration: 'css',
        /** Space around the text. A percentage is of the panel's width. Unset: `clamp(24px, 7%, 72px)`. */
        padding: 'css',
        /** Least height of the panel. Unset: `26em`. */
        'min-height': 'css',
        /** Longest line of the title and the text. Unset: `34em`. */
        'text-width': 'css',
        /**
         * Corner radius. Works without `shape` too, and wins over it. Unset: `28px` with
         * `shape="rounded"`, else the page's `--border-radius`, then none.
         */
        'border-radius': 'css',
        /** Strength of the light, 0 to 1. Unset: 0.8. */
        'glow-opacity': 'number',
        /**
         * How much of the ground lies between the light and the text, 0 to 1. Under 0.64 the text may
         * be hard to read. Unset: 0.68.
         */
        'pocket-opacity': 'number',
        /** Strength of the film grain, 0 to 1. Unset: 0.1. */
        'grain-opacity': 'number',
        /** First colour of the light. Unset: the role's main colour, then the text colour. */
        'main-color': 'triplet',
        /** Second colour of the light. Unset: the role's active colour, then a hue beside the first. */
        'active-main-color': 'triplet',
        /** Third colour of the light. Unset: a hue made from the first two. */
        'third-color': 'triplet'
    }
} as const satisfies VarTable;
