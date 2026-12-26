/**
 * @module
 * What css-ui's Card shares with the cards built on it: the rows of its looks, its part classes and
 * its variables. Another component's options file takes from here the rows its own css-ui page
 * lists, by name; a `.tsx` never does.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Each option, as every card draws it. `tonal` and the zoom of the picture are Card's alone. */
export const cardRows = {
    variant: {
        filled: null,
        outlined: 'card-outlined',
        plain: 'card-plain',
        transparent: 'card-transparent'
    },
    elevation: { flat: 'card-flat', elevated: 'card-elevated' },
    shape: { rounded: 'card-rounded' },
    blurred: { true: 'card-blurred' },
    border: {
        'all-always': 'border-active',
        'all-active': 'border-on-active',
        'all-hover': 'border-on-hover',
        'left-always': 'border-left-active',
        'left-active': 'border-left-on-active',
        'left-hover': 'border-left-on-hover',
        'right-always': 'border-right-active',
        'right-active': 'border-right-on-active',
        'right-hover': 'border-right-on-hover',
        'top-always': 'border-top-active',
        'top-active': 'border-top-on-active',
        'top-hover': 'border-top-on-hover',
        'bottom-always': 'border-bottom-active',
        'bottom-active': 'border-bottom-on-active',
        'bottom-hover': 'border-bottom-on-hover'
    },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    pushDown: { true: 'animate-push-down' },
    active: { true: 'active' },
    disabled: { true: 'disabled' },
    overlay: { true: 'card-overlay' },
    direction: {
        column: null,
        row: 'card-direction-row',
        'row-reverse': 'card-direction-row-reverse',
        'media-left': 'card-media-left',
        'media-right': 'card-media-right'
    },
    alert: {
        top: 'card-alert-top',
        bottom: 'card-alert-bottom',
        left: 'card-alert-left',
        right: 'card-alert-right'
    },
    alertCentered: { true: 'card-alert-centered' },
    cornerColumn: { true: 'card-section-column' },
    // The start is where a row stands by itself: css-ui's class for it changes nothing.
    actionsAlign: { start: null, center: 'card-section-center', end: 'card-section-end' }
} as const satisfies OptionTable;

/** What stands inside a card. The root is not here: each card writes its own. */
export const cardParts = {
    header: 'card-header',
    content: 'card-content',
    footer: 'card-footer',
    actions: 'card-actions',
    title: 'card-title',
    subtitle: 'card-subtitle',
    icon: 'card-icon',
    divider: 'card-divider',
    media: 'card-media',
    background: 'card-background',
    overlay: 'card-overlay',
    alert: 'card-alert',
    corner: 'card-actions card-section-absolute',
    container: 'card-container',
    showOnActive: 'show-on-active'
} as const satisfies PartList;

/**
 * css-ui's public variables of a card. Its private `label-ink`, `engaged-fill` and `edge` are left
 * out. Another card spreads `cardVars.names` under its own prefix.
 */
export const cardVars = {
    prefix: 'card',
    names: {
        /** Padding at the card's edge. Half of it lies between two sections. */
        padding: 'css',
        /** Corner radius. The pictures follow. */
        'border-radius': 'css',
        /** Corner radius of the pictures, and of the first and last section. Set it too when `border-radius` has several values. */
        'image-border-radius': 'css',
        /** Corner radius with `shape="rounded"`. */
        'rounded-border-radius': 'css',
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        'border-width': 'css',
        /** Shape of a picture: a ratio (`3 / 1`) on a bare picture, a percentage (`33%`) on one in a box. */
        'image-aspect-ratio': 'css',
        /** Height of a divider. */
        'divider-height': 'css',
        /** Font size of the alert, which sizes its icon. */
        'alert-size': 'css',
        /** Time of every transition. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Opacity of the dark layer, from 0 to 1. */
        'overlay-opacity': 'number',
        /** The same while engaged. Unset: the resting one. */
        'active-overlay-opacity': 'number',
        /** Fill and border; the title of an outlined or plain card. Set `on-main-color` with it. */
        'main-color': 'triplet',
        /** Text on the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged. */
        'active-main-color': 'triplet',
        /** Text while engaged. */
        'active-on-main-color': 'triplet',
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        'border-color': 'triplet',
        /** Title and subtitle. */
        'title-color': 'triplet',
        /** The same while engaged. Unset: the resting colour. */
        'active-title-color': 'triplet',
        /** Icons. */
        'icon-color': 'triplet',
        /** The same while engaged. Unset: the resting colour. */
        'active-icon-color': 'triplet',
        /** Colour of a divider. Unset: no line is seen. */
        'divider-color': 'triplet',
        /** The same while engaged. Unset: the resting colour. */
        'active-divider-color': 'triplet',
        /** Fill of the header. */
        'header-color': 'triplet',
        /** Text of the header. */
        'on-header-color': 'triplet',
        /** Fill of the header while engaged. Unset: the resting colour. */
        'active-header-color': 'triplet',
        /** Text of the header while engaged. Unset: the resting colour. */
        'active-on-header-color': 'triplet',
        /** Fill of the footer. */
        'footer-color': 'triplet',
        /** Text of the footer. */
        'on-footer-color': 'triplet',
        /** Fill of the footer while engaged. Unset: the resting colour. */
        'active-footer-color': 'triplet',
        /** Text of the footer while engaged. Unset: the resting colour. */
        'active-on-footer-color': 'triplet',
        /** The dark layer. Unset: black. */
        'overlay-color': 'triplet',
        /** Text on the dark layer. Unset: white. */
        'on-overlay-color': 'triplet',
        /** The dark layer while engaged. Unset: the resting colour. */
        'active-overlay-color': 'triplet',
        /** Text on the dark layer while engaged. Unset: the resting colour. */
        'active-on-overlay-color': 'triplet',
        /** Opacity of `main-color`, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of `on-main-color`, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        'active-main-color-opacity': 'number',
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-main-color-opacity': 'number',
        /** Opacity of `border-color`, from 0 to 1. */
        'border-color-opacity': 'number',
        /** Opacity of `title-color`, from 0 to 1. */
        'title-color-opacity': 'number',
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        'active-title-color-opacity': 'number',
        /** Opacity of `icon-color`, from 0 to 1. */
        'icon-color-opacity': 'number',
        /** Opacity of `active-icon-color`, from 0 to 1. Unset: the resting opacity. */
        'active-icon-color-opacity': 'number',
        /** Opacity of `divider-color`, from 0 to 1. */
        'divider-color-opacity': 'number',
        /** Opacity of `active-divider-color`, from 0 to 1. Unset: the resting opacity. */
        'active-divider-color-opacity': 'number',
        /** Opacity of `header-color`, from 0 to 1. */
        'header-color-opacity': 'number',
        /** Opacity of `on-header-color`, from 0 to 1. */
        'on-header-color-opacity': 'number',
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        'active-header-color-opacity': 'number',
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-header-color-opacity': 'number',
        /** Opacity of `footer-color`, from 0 to 1. */
        'footer-color-opacity': 'number',
        /** Opacity of `on-footer-color`, from 0 to 1. */
        'on-footer-color-opacity': 'number',
        /** Opacity of `active-footer-color`, from 0 to 1. Unset: the resting opacity. */
        'active-footer-color-opacity': 'number',
        /** Opacity of `active-on-footer-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-footer-color-opacity': 'number',
        /** Opacity of `overlay-color`, from 0 to 1. */
        'overlay-color-opacity': 'number',
        /** Opacity of `on-overlay-color`, from 0 to 1. */
        'on-overlay-color-opacity': 'number',
        /** Opacity of `active-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        'active-overlay-color-opacity': 'number',
        /** Opacity of `active-on-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-overlay-color-opacity': 'number'
    }
} as const satisfies VarTable;
