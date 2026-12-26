/**
 * @module
 * What each option of `UiButtonIconFocus` writes, the classes it always has, and the css-ui
 * variables it offers. Every row shared with `UiButton` is read from its table, one by one: a new
 * option of that button does not arrive here unseen.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { options as button, parts as buttonParts } from '../button/UiButton.options.ts';

/** Every look css-ui's Button Icon Focus draws. */
export const options = {
    variant: {
        filled: button.variant.filled,
        outlined: button.variant.outlined,
        plain: button.variant.plain,
        transparent: button.variant.transparent
    },
    size: button.size,
    shape: button.shape,
    elevation: button.elevation,
    iconPlacement: { start: 'button-icon-focus-reverse', end: null },
    chip: button.chip,
    animate: button.animate,
    active: button.active
} as const satisfies OptionTable;

/** The root, and the class on the icon or the picture itself. */
export const parts = {
    root: 'button-icon-focus',
    icon: buttonParts.icon,
    image: buttonParts.image
} as const satisfies PartList;

/** css-ui's public variables, without those of a chip's icon box, which is never drawn here. */
export const vars = {
    prefix: 'button-icon-focus',
    names: {
        /** Padding. Every size derives from it. */
        padding: 'css',
        /** Corner radius. Wins over `shape`. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of every change, the slide and the growth too. */
        duration: 'css',
        /** How many times the padding stands above and below the label. Wins over `size`. */
        'scale-y': 'number',
        /** How many times the padding stands at the two sides of the label. Wins over `size`. */
        'scale-x': 'number',
        /** Border width of a button that is not outlined. */
        'border-width': 'css',
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        edge: 'css',
        /** Border colour, of an outlined button too. Without a main colour, on a filled button also the line before the icon. */
        'border-color': 'triplet',
        /** Opacity of the border colour. */
        'border-color-opacity': 'number',
        /** Width of the border of an outlined button, and of the line before the icon. */
        'outlined-border-width': 'css',
        /** Fill; the text colour of outlined and plain. */
        'main-color': 'triplet',
        /** Text and icon on the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged. */
        'active-main-color': 'triplet',
        /** Text and icon while engaged. */
        'active-on-main-color': 'triplet',
        /** Opacity of the fill. */
        'main-color-opacity': 'number',
        /** Opacity of the text. */
        'on-main-color-opacity': 'number',
        /** Opacity of the fill while engaged. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text while engaged. */
        'active-on-main-color-opacity': 'number',
        /** The padding of a chip: its sizes derive from it. */
        'chip-padding': 'css',
        /** Corner radius of a chip with `shape="pill"`. */
        'chip-rounded-border-radius': 'css'
    }
} as const satisfies VarTable;
