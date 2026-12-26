/**
 * @module
 * What each option of `UiPanelBento` writes, the class of its root, and the css-ui variables it
 * offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. */
export const options = {
    variant: { surface: null, tonal: 'panel-bento-tonal', outlined: 'panel-bento-outlined' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    }
} as const satisfies OptionTable;

/** The grid. Its tiles are components of their own. */
export const parts = { root: 'panel-bento' } as const satisfies PartList;

/** css-ui's public variables, all written on the grid. */
export const vars = {
    prefix: 'panel-bento',
    names: {
        /** Space between two tiles. Unset: `16px`. */
        gap: 'css',
        /** Least height of a tile, where the grid has two or three columns. Unset: `15em`. */
        'row-height': 'css',
        /** Padding of a tile. Unset: `24px`. */
        padding: 'css',
        /** Corner of a tile. Unset: `24px`. */
        'border-radius': 'css',
        /**
         * Width of the tile's edge line. No line is `0px`, with the unit: a bare `0` also loses the
         * round corners of the media. Unset: `1px`.
         */
        'border-width': 'css',
        /** Least height of the media. Unset: `9em`. */
        'media-height': 'css',
        /** Width of the light on the edge of the engaged tile. Unset: `2px`. */
        'edge-width': 'css',
        /** Time a scene plays, and the light takes around the edge. Unset: `1s`. */
        duration: 'css',
        /** Size of the tiles that step back; `1` keeps them still. Unset: `0.98`. */
        'back-scale': 'number',
        /** Opacity of the media in the tiles that step back. Unset: `0.45`. */
        'back-opacity': 'number',
        /**
         * Colour of the scenes, of the tint and of a filled tile. Unset: the role, then the page's
         * text colour.
         */
        'main-color': 'triplet',
        /** Text of a filled tile. Unset: the role's, then the page's surface. */
        'on-main-color': 'triplet',
        /**
         * Light on the engaged edge, and an engaged filled tile. Unset: the role's, then the resting
         * colour.
         */
        'active-main-color': 'triplet',
        /** Text of an engaged filled tile. Unset: the role's, then the resting colour. */
        'active-on-main-color': 'triplet',
        /** Outer margin of the grid. Unset: the page's `--margin`, then none. */
        margin: 'css'
    }
} as const satisfies VarTable;
