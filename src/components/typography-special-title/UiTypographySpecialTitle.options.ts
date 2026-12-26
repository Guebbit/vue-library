/**
 * @module
 * What each option of `UiTypographySpecialTitle` writes, the classes a drawing brings, and css-ui's
 * variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every treatment css-ui draws but the drawing, which is a slot. */
export const options = {
    picture: {
        behind: 'title-with-picture',
        overlay: 'title-with-picture title-overlay',
        clipped: 'title-with-picture title-clipped'
    },
    letters: {
        gradient: 'title-with-gradient',
        depth: 'title-with-depth',
        outlined: 'title-outlined',
        shadow: 'title-with-shadow'
    },
    line: { true: 'title-with-line' },
    band: { true: 'title-with-band' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' }
} as const satisfies OptionTable;

/** The root, and the pair a drawing needs: one on the root, one on the drawing itself. */
export const parts = {
    root: 'typography-special-title',
    withDrawing: 'title-with-drawing',
    drawing: 'special-title-drawing'
} as const satisfies PartList;

/** css-ui's variables of the page. The picture's address is not here: `src` writes it. */
export const vars = {
    prefix: 'typography-special-title',
    names: {
        /** Room above and below the text, for a drawing or a picture taller than one line: the title does not grow with it. */
        'padding-block': 'css',
        /** Thickness of the line, not the line height of the text. */
        'line-height': 'css',
        /** Opening in the middle of the line behind a drawing. Always with a unit: `0em`. */
        'line-gap': 'css',
        /** Style of the line beside a text: `dashed`, `dotted`. */
        'border-style': 'css',
        /** How far the side of `letters="depth"` reaches. */
        depth: 'css',
        /** Thickness of the outline of `letters="outlined"`. */
        'outline-width': 'css',
        /** Direction of the gradient of `letters="gradient"`. */
        'gradient-angle': 'css',
        /** Second colour of the gradient. Unset: worked out from the role. */
        'gradient-color': 'triplet',
        /** Opacity of that second colour, from 0 to 1. */
        'gradient-color-opacity': 'number',
        /** Size of the picture, as `background-size`. */
        'image-size': 'css',
        /** Strength of the veil over the picture of `src`, from 0 to 1. */
        'overlay-opacity': 'number',
        /** Colour of the veil. */
        'overlay-color': 'triplet',
        /** Top margin of an enlarged part: a negative length lifts it. */
        adjust: 'css',
        /** Time a part takes to appear, and outlined letters to fill. */
        'line-duration': 'css',
        /** Drawing, line, gradient, side, outlined letters, coloured and highlighted parts, text on a band. */
        'main-color': 'triplet',
        /** The band, and the text of a highlighted part. */
        'on-main-color': 'triplet',
        /** Text of a title with a drawing or a picture. */
        'text-color': 'triplet',
        /** What lies behind a title with a drawing or a picture: the box of the drawing and the soft edge of the letters. */
        'background-color': 'triplet',
        /** Colour of the soft shadow. */
        'shadow-color': 'triplet',
        /** Opacity of the main colour, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the band and of the text of a highlighted part, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of the text over a drawing or a picture, from 0 to 1. */
        'text-color-opacity': 'number',
        /** Opacity of the box of the drawing. 0 shows what is behind it. */
        'background-color-opacity': 'number'
    }
} as const satisfies VarTable;

/** What `src` writes. */
export const ownVars = {
    prefix: 'typography-special-title',
    names: { image: 'css' }
} as const satisfies VarTable;
