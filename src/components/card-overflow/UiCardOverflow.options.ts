/**
 * @module
 * What each option of `UiCardOverflow` writes, the classes of its parts, and the css-ui variables that
 * change something in it.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows } from '../card/card-base.options.ts';

/** The looks this card shares with Card. */
export const options = {
    overlay: cardRows.overlay,
    variant: cardRows.variant,
    elevation: cardRows.elevation,
    shape: cardRows.shape,
    blurred: cardRows.blurred,
    border: cardRows.border,
    animate: cardRows.animate,
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The root, its two pictures and its three sections. */
export const parts = {
    root: 'card-overflow',
    media: cardParts.media,
    background: cardParts.background,
    header: cardParts.header,
    content: cardParts.content,
    title: cardParts.title,
    footer: cardParts.footer
} as const satisfies PartList;

/** Written out, not spread: many of Card's names belong to parts this card does not draw. */
export const vars = {
    prefix: 'card-overflow',
    names: {
        /** Shape of the large picture when it is an `<img>`, a ratio: `3 / 1`. */
        'image-aspect-ratio': 'css',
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
        /** Heading. */
        'title-color': 'triplet',
        /** The same while engaged. Unset: the resting colour. */
        'active-title-color': 'triplet',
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
