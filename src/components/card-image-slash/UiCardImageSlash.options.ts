/**
 * @module
 * What each option of `UiCardImageSlash` writes, the classes of its parts, and the css-ui variables that
 * change something in it.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows } from '../card/card-base.options.ts';

/** The looks this card shares with Card. */
export const options = {
    variant: cardRows.variant,
    blurred: cardRows.blurred,
    elevation: cardRows.elevation,
    shape: cardRows.shape,
    border: cardRows.border,
    // The left is where css-ui puts the picture without a class.
    direction: { 'media-left': null, 'media-right': cardRows.direction['media-right'] },
    animate: cardRows.animate,
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The root, the box with the picture and the actions, and the text. */
export const parts = {
    root: 'card-image-slash',
    mediaWrapper: 'card-media-wrapper',
    background: cardParts.background,
    actions: cardParts.actions,
    content: cardParts.content,
    title: cardParts.title,
    subtitle: cardParts.subtitle
} as const satisfies PartList;

/** Written out, not spread: many of Card's names belong to parts this card does not draw. */
export const vars = {
    prefix: 'card-image-slash',
    names: {
        /** Smallest height of the card: a longer text makes it taller. The cut is a fifth of it wide. */
        height: 'css',
        /** Padding of the text. */
        padding: 'css',
        /** Corner radius of the card and of the picture. */
        'border-radius': 'css',
        /** Corner radius with `shape="rounded"`. */
        'rounded-border-radius': 'css',
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        'border-width': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of every transition. */
        duration: 'css',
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
        'active-title-color-opacity': 'number'
    }
} as const satisfies VarTable;
