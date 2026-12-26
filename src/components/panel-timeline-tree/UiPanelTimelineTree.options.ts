/**
 * @module
 * What each option of `UiPanelTimelineTree` writes, the class of its root, and the css-ui variables
 * it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. It never combines two decorations. */
export const options = {
    alternate: { true: 'timeline-tree-alternate' },
    size: { sm: 'timeline-tree-sm', md: null },
    decoration: {
        balloon: 'timeline-with-balloon',
        line: 'timeline-with-line',
        border: 'timeline-with-border'
    },
    animate: { hover: animateClasses.hover, active: animateClasses.active }
} as const satisfies OptionTable;

/** The list. Its steps are components of their own. */
export const parts = { root: 'panel-timeline-tree' } as const satisfies PartList;

/** css-ui's public variables, all written on the list. */
export const vars = {
    prefix: 'panel-timeline-tree',
    names: {
        /** Size of the icons, or of the dots. With a unit. Unset: `40px`, small `16px`. */
        'pillar-icon-size': 'css',
        /**
         * Thickness of the pillar, the lines and the borders. With a unit. Unset: `4px`, small `2px`.
         */
        'pillar-line-size': 'css',
        /** Distance of the pillar from the edge. With a unit. Unset: centred under the icons. */
        'pillar-distance': 'css',
        /**
         * Space between two steps, and between an icon and its item. With a unit: `0px`, not `0`.
         * Unset: `24px`, small `16px`.
         */
        'slot-distance': 'css',
        /**
         * Pushes the icons down, to meet the first line of the items. With a unit: `0px`, not `0`.
         * Unset: `0px`; small: the middle of the first line.
         */
        'pillar-icon-offset': 'css',
        /** Time of every change. Unset: the page's `--duration`, then `0.3s`. */
        duration: 'css',
        /** Outer margin. Unset: the page's `--margin`, then none. */
        margin: 'css',
        /**
         * Icons, lines and borders; the pillar at 30%. Unset: the role, then the page's text colour.
         */
        'main-color': 'triplet',
        /** What stands on an icon. Unset: the role's, then the page's surface. */
        'on-main-color': 'triplet',
        /**
         * Icon and line of an engaged step. Unset: the role's active colour, then the resting one.
         */
        'active-main-color': 'triplet',
        /**
         * What stands on the icon of an engaged step. Unset: the role's active one, then the resting
         * one.
         */
        'active-on-main-color': 'triplet',
        /**
         * Fill of the items and of the balloon's arrow, any CSS colour. Not with
         * `decoration="border"`. Unset: no fill, so no arrow either.
         */
        'slot-color': 'color',
        /** Text of the items, any CSS colour. Unset: the text colour of the place. */
        'slot-on-color': 'color',
        /** Fill of the item of an engaged step, any CSS colour. Unset: the resting one. */
        'active-slot-color': 'color',
        /** Text of the item of an engaged step, any CSS colour. Unset: the resting one. */
        'active-slot-on-color': 'color'
    }
} as const satisfies VarTable;
