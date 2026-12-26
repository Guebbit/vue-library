/**
 * @module
 * What each option of `UiButton` writes, the classes it always has, and the css-ui variables it
 * offers. The five buttons built on this one read the same tables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui's Button draws. `md` is the medium size, which has no class. */
export const options = {
    variant: {
        filled: null,
        tonal: 'button-tonal',
        outlined: 'button-outlined',
        plain: 'button-plain',
        transparent: 'button-transparent'
    },
    size: { xs: 'button-xs', sm: 'button-sm', md: null, lg: 'button-lg', xl: 'button-xl' },
    shape: { rounded: 'button-rounded', circular: 'button-circular', pill: 'button-pill' },
    elevation: { flat: 'button-flat', elevated: 'button-elevated' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    iconOnly: { true: 'button-icon-only' },
    chip: { true: 'button-chip' },
    column: { true: 'button-column' },
    block: { true: 'button-block' }
} as const satisfies OptionTable;

/** The root, and what stands inside it: an icon, a picture, the box a chip puts around either. */
export const parts = {
    root: 'button',
    icon: 'button-icon',
    image: 'button-image',
    chipIcon: 'text-icon'
} as const satisfies PartList;

/** css-ui's public variables. Its private `engaged-fill` is left out. */
export const vars = {
    prefix: 'button',
    names: {
        /** Padding. The gap and every size derive from it. */
        padding: 'css',
        /** Corner radius. Wins over `shape`. For buttons in a group set it on the group. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of every change. */
        duration: 'css',
        /** How many times the padding stands above and below the label. Wins over `size`. */
        'scale-y': 'number',
        /** How many times the padding stands at the sides. Wins over `size`. */
        'scale-x': 'number',
        /** Border width of a button that is not outlined. */
        'border-width': 'css',
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        edge: 'css',
        /** Border colour, of an outlined button too. */
        'border-color': 'triplet',
        /** Opacity of the border colour. */
        'border-color-opacity': 'number',
        /** Border width of `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        'tonal-opacity': 'css',
        /** Share of the role colour in the fill of a tonal button while engaged or selected: `'24%'`. */
        'active-tonal-opacity': 'css',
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
        'chip-rounded-border-radius': 'css',
        /** Turn of a chip's icon: `'10deg'`. */
        'chip-icon-rotate': 'css',
        /** Scale of a chip's icon. */
        'chip-icon-scale': 'number',
        /** Shift of a chip's icon on x: `'2px'`. */
        'chip-icon-slide-x': 'css',
        /** Shift of a chip's icon on y. */
        'chip-icon-slide-y': 'css',
        /** Turn of a chip's icon while engaged. */
        'chip-icon-active-rotate': 'css',
        /** Scale of a chip's icon while engaged. */
        'chip-icon-active-scale': 'number',
        /** Shift of a chip's icon on x while engaged. */
        'chip-icon-active-slide-x': 'css',
        /** Shift of a chip's icon on y while engaged. */
        'chip-icon-active-slide-y': 'css'
    }
} as const satisfies VarTable;
