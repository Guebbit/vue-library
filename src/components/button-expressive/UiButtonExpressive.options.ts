/**
 * @module
 * What each option of `UiButtonExpressive` writes, the classes it always has, and the css-ui
 * variables it offers. Every row shared with `UiButton` is read from its table, one by one: a new
 * option of that button does not arrive here unseen.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { options as button, parts as buttonParts } from '../button/UiButton.options.ts';

/** Every look css-ui's Button Expressive draws. */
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
    iconOnly: button.iconOnly,
    chip: button.chip,
    column: button.column,
    solid: { true: 'solid-elevation' },
    pushDown: { true: 'animate-push-down' },
    // One word per effect, with every class it needs. The side is where a rollup comes from.
    effect: {
        rollup: 'rollup-button',
        'rollup-top': 'rollup-button highlight-rollup-reverse',
        'rollup-right': 'rollup-button highlight-rollup-horizontal',
        'rollup-left': 'rollup-button highlight-rollup-horizontal highlight-rollup-reverse',
        'rollup-top-left': 'rollup-button highlight-rollup-skew',
        'rollup-bottom-right': 'rollup-button highlight-rollup-skew highlight-rollup-reverse',
        doors: 'rollup-button highlight-rollup-doors',
        'doors-vertical': 'rollup-button highlight-rollup-doors highlight-rollup-doors-vertical',
        mirror: 'rollup-button highlight-rollup-mirror',
        'popup-horizontal': 'popup-button highlight-popup-horizontal',
        'popup-vertical': 'popup-button highlight-popup-vertical',
        'popup-explosion': 'popup-button highlight-popup-explosion',
        'popup-fill': 'popup-button highlight-popup-fill',
        'popup-drop': 'popup-button highlight-popup-drop',
        'popup-bounce': 'popup-button highlight-popup-bounce',
        'popup-slide': 'popup-button highlight-popup-slide'
    },
    // In place of `animate`, which only tilts the doors.
    openOn: {
        hover: 'highlight-rollup-doors-open-on-hover',
        active: 'highlight-rollup-doors-open-on-active',
        always: 'highlight-rollup-doors-open-active'
    },
    invert: { true: 'highlight-invert' },
    animate: button.animate,
    active: button.active
} as const satisfies OptionTable;

/** The root, and what stands inside it: an icon, a picture, the box a chip puts around either. */
export const parts = {
    root: 'button-expressive',
    icon: buttonParts.icon,
    image: buttonParts.image,
    chipIcon: buttonParts.chipIcon
} as const satisfies PartList;

/** css-ui's public variables. Its private `engaged-fill` is left out. */
export const vars = {
    prefix: 'button-expressive',
    names: {
        /** Padding. The gap and every size derive from it. */
        padding: 'css',
        /** Corner radius. Wins over `shape`. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Height of the solid drop, and how far `pushDown` moves the button. */
        'elevation-height': 'css',
        /** Colour of the solid drop, a whole CSS colour, the same at rest and engaged. Unset: the fill, darker. */
        'solid-color': 'color',
        /** Time of every change, the effect too. */
        duration: 'css',
        /** How many times the padding stands above and below the label. Wins over `size`. */
        'scale-y': 'number',
        /** How many times the padding stands at the sides. Wins over `size`. */
        'scale-x': 'number',
        /** Border width of a button that is not outlined. */
        'border-width': 'css',
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        edge: 'css',
        /** Border colour, of an outlined button too, at rest and engaged. */
        'border-color': 'triplet',
        /** Opacity of the border colour. */
        'border-color-opacity': 'number',
        /** Border width of `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** Fill; the text colour of outlined and plain. The effect takes it too when there is no active colour. */
        'main-color': 'triplet',
        /** Text and icon on the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged, and the colour of the effect. */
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
        /** Time of a rollup, doors or mirror alone. */
        'rollup-duration': 'css',
        /** Padding of a rollup button without a `size`. */
        'rollup-padding': 'css',
        /** Colour of the sweep, doors or reflection alone. */
        'rollup-main-color': 'triplet',
        /** The same while engaged. */
        'rollup-active-main-color': 'triplet',
        /** Colour of the text over the doors and over an inverted sweep. */
        'rollup-on-main-color': 'triplet',
        /** The same while engaged. */
        'rollup-active-on-main-color': 'triplet',
        /** Opacity of the sweep, doors or reflection. */
        'rollup-main-color-opacity': 'number',
        /** The same while engaged. */
        'rollup-active-main-color-opacity': 'number',
        /** Opacity of the text over the doors and over an inverted sweep. */
        'rollup-on-main-color-opacity': 'number',
        /** The same while engaged. */
        'rollup-active-on-main-color-opacity': 'number',
        /** Sweep on a filled button whose role has an active colour, a whole CSS colour. */
        'rollup-sweep': 'color',
        /** Sweep on a filled button whose role has no active colour, a whole CSS colour. Unset: the fill, darker. */
        'rollup-shade': 'color',
        /** Slant of the two slanted sweeps, an angle: `'-45deg'`. */
        'rollup-skew': 'css',
        /** How far outside the button a slanted sweep starts and ends: `'-20px'`. */
        'rollup-skew-distance': 'css',
        /** Slant of the two doors, an angle: `'15deg'`. */
        'rollup-tilt': 'css',
        /** Strength of the reflection of `effect="mirror"`. */
        'rollup-opacity': 'number',
        /** The same while engaged. */
        'rollup-active-opacity': 'number',
        /** Angle of the reflection: `'35deg'`. */
        'rollup-rotation': 'css',
        /** The same while engaged. */
        'rollup-active-rotation': 'css',
        /** Height at which the reflection lies: `'-70%'`. */
        'rollup-position-top': 'css',
        /** The same while engaged. */
        'rollup-active-position-top': 'css',
        /** Time of a popup alone. */
        'popup-duration': 'css',
        /** Padding of a popup button without a `size`. */
        'popup-padding': 'css',
        /** Border width of an outlined popup button. */
        'popup-border-width': 'css',
        /** Colour of the popup alone. */
        'popup-main-color': 'triplet',
        /** The same while engaged. */
        'popup-active-main-color': 'triplet',
        /** Colour of the text of an inverted popup. */
        'popup-on-main-color': 'triplet',
        /** The same while engaged. */
        'popup-active-on-main-color': 'triplet',
        /** Opacity of the popup. */
        'popup-main-color-opacity': 'number',
        /** The same while engaged. */
        'popup-active-main-color-opacity': 'number',
        /** Opacity of the text of an inverted popup. */
        'popup-on-main-color-opacity': 'number',
        /** The same while engaged. */
        'popup-active-on-main-color-opacity': 'number',
        /** Wait before the bounce of `effect="popup-bounce"`. */
        'popup-delay': 'css',
        /** Easing of `effect="popup-slide"`. */
        'popup-slide-easing': 'css',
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
