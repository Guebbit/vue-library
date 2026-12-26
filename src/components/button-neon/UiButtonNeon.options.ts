/**
 * @module
 * What each option of `UiButtonNeon` writes, the classes it always has, and the css-ui variables it
 * offers. Every row shared with `UiButton` is read from its table, one by one: a new option of that
 * button does not arrive here unseen.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { options as button, parts as buttonParts } from '../button/UiButton.options.ts';

/**
 * Every look css-ui's Button Neon draws. No `filled`: it has no fill. No `chip`: css-ui takes the
 * box of a chip's icon for a line.
 */
export const options = {
    variant: {
        outlined: button.variant.outlined,
        plain: button.variant.plain,
        transparent: button.variant.transparent
    },
    size: button.size,
    shape: button.shape,
    elevation: button.elevation,
    iconOnly: button.iconOnly,
    column: button.column,
    glow: { true: 'button-neon-glow' },
    calm: { true: 'button-neon-calm' },
    animate: button.animate,
    active: button.active
} as const satisfies OptionTable;

/** The root, and the class on the icon or the picture itself. The four lines have no class. */
export const parts = {
    root: 'button-neon',
    icon: buttonParts.icon,
    image: buttonParts.image
} as const satisfies PartList;

/** css-ui's public variables, without those of a fill and of a chip. */
export const vars = {
    prefix: 'button-neon',
    names: {
        /** Time the four lines take to go once round the button. Unset: `1.2s`. */
        'animation-duration': 'css',
        /** The same time while the button is engaged. Unset: `0.6s`. */
        'active-animation-duration': 'css',
        /** Padding. The gap and every size derive from it. */
        padding: 'css',
        /** Corner radius. Wins over `shape`. A radius set here does not stop the lines, only `shape` does. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of the change of colour. */
        duration: 'css',
        /** How many times the padding stands above and below the label. Wins over `size`. */
        'scale-y': 'number',
        /** How many times the padding stands at the sides. Wins over `size`. */
        'scale-x': 'number',
        /** Border width of a button that is not outlined: it draws a solid line. */
        'border-width': 'css',
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        edge: 'css',
        /** Border colour, of an outlined button too. */
        'border-color': 'triplet',
        /** Opacity of the border colour. */
        'border-color-opacity': 'number',
        /** Border width of `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** Colour of the text and the lines. */
        'main-color': 'triplet',
        /** Colour of the text, the lines and the tint while engaged. */
        'active-main-color': 'triplet',
        /** Opacity of the text and the lines. */
        'main-color-opacity': 'number',
        /** Opacity of the text and the lines while engaged. */
        'active-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
