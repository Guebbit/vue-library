/**
 * @module
 * What each option of `UiCardInfoHover` writes, the classes of its parts, and the css-ui variables
 * that change something in it.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows } from '../card/card-base.options.ts';

/** The looks this card shares with Card. */
export const options = {
    variant: cardRows.variant,
    elevation: cardRows.elevation,
    shape: cardRows.shape,
    blurred: cardRows.blurred,
    border: cardRows.border,
    animate: cardRows.animate,
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The root and its three boxes, with what stands in them. */
export const parts = {
    root: 'card-info-hover',
    iconWrapper: 'icon-wrapper',
    icon: cardParts.icon,
    header: cardParts.header,
    title: cardParts.title,
    content: cardParts.content
} as const satisfies PartList;

/** Written out, not spread: 25 of Card's names belong to parts this card does not draw. */
export const vars = {
    prefix: 'card-info-hover',
    names: {
        /** Width and height of the icon or picture. */
        'icon-size': 'css',
        /** Padding at the card's edge. Half of it lies above the text. */
        padding: 'css',
        /** Time the card takes to open and to close, and of every other change. */
        duration: 'css',
        /** Outer margin. The icon rises out of the card by a fifth of its height. */
        margin: 'css',
        /** Corner radius. */
        'border-radius': 'css',
        /** Corner radius with `shape="rounded"`. */
        'rounded-border-radius': 'css',
        /** Corner radius of the boxes inside the card. Unset: it follows the card's. Set it too when `border-radius` has several values. */
        'image-border-radius': 'css',
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        'border-width': 'css',
        /** Fill and border; the title and icon of an outlined or plain card. Set `on-main-color` with it. */
        'main-color': 'triplet',
        /** Text on the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged. */
        'active-main-color': 'triplet',
        /** Text while engaged. */
        'active-on-main-color': 'triplet',
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        'border-color': 'triplet',
        /** Title. */
        'title-color': 'triplet',
        /** Title while engaged. Unset: the resting colour. */
        'active-title-color': 'triplet',
        /** Icon, not a picture. */
        'icon-color': 'triplet',
        /** Icon while engaged. Unset: the resting colour. */
        'active-icon-color': 'triplet',
        /** Fill of the strip behind the title. */
        'header-color': 'triplet',
        /** Text on that strip. */
        'on-header-color': 'triplet',
        /** Fill of the strip while engaged. Unset: the resting colour. */
        'active-header-color': 'triplet',
        /** Text on the strip while engaged. Unset: the resting colour. */
        'active-on-header-color': 'triplet',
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
        /** Opacity of `header-color`, from 0 to 1. */
        'header-color-opacity': 'number',
        /** Opacity of `on-header-color`, from 0 to 1. */
        'on-header-color-opacity': 'number',
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        'active-header-color-opacity': 'number',
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-header-color-opacity': 'number'
    }
} as const satisfies VarTable;
