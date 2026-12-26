/**
 * @module
 * What each option of `UiButtonCyberpunk` writes, the class it always has, and the css-ui variables
 * it offers. It takes nothing from `UiButton` but the behaviour.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui's Button Cyberpunk draws. `md` is the size for a hero, which has no class. */
export const options = {
    size: { sm: 'button-cyberpunk-sm', md: null },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' }
} as const satisfies OptionTable;

/** Strip, corner and second word are pseudo-elements: there is only the root. */
export const parts = { root: 'button-cyberpunk' } as const satisfies PartList;

/** css-ui's public variables, without the four it calls read-only. */
export const vars = {
    prefix: 'button-cyberpunk',
    names: {
        /** Time of one round of the glitch. */
        duration: 'css',
        /** Rounds of the glitch: `'3'`, or `'infinite'` for a loop. `animate="always"` loops by itself. */
        'iteration-count': 'css',
        /** Space between the edge and the label. */
        padding: 'css',
        /** Least width, where there is room for it. */
        'min-width': 'css',
        /** Size of the label. */
        'font-size': 'css',
        /** Width of the strip. */
        'strip-width': 'css',
        /** The cut corner, measured along the diagonal. */
        cut: 'css',
        /** Corner radius. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Border width. On a link nothing is drawn. */
        'border-width': 'css',
        /** Fill. */
        'main-color': 'triplet',
        /** Text. Set it when you set the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged. */
        'active-main-color': 'triplet',
        /** Text while engaged. */
        'active-on-main-color': 'triplet',
        /** Second colour: the strip, and the edge and text shadow of the glitch. Unset: the fill, darker. */
        'border-color': 'triplet',
        /** The strip while engaged, and the edge of the second word. */
        'active-border-color': 'triplet',
        /** Opacity of the fill. */
        'main-color-opacity': 'number',
        /** Opacity of the text. */
        'on-main-color-opacity': 'number',
        /** Opacity of the fill while engaged. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text while engaged. */
        'active-on-main-color-opacity': 'number',
        /** Opacity of the second colour, when you set one. */
        'border-color-opacity': 'number',
        /** Opacity of the engaged strip, when you set its colour. */
        'active-border-color-opacity': 'number',
        /** The slice at rest: nothing. A `clip-path` shape, as the next five. */
        'slice-0': 'css',
        /** The first slice the glitch shows. */
        'slice-1': 'css',
        /** The second slice. */
        'slice-2': 'css',
        /** The third slice. */
        'slice-3': 'css',
        /** The fourth slice. */
        'slice-4': 'css',
        /** The fifth slice. */
        'slice-5': 'css'
    }
} as const satisfies VarTable;
