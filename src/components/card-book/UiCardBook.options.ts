/**
 * @module
 * What each option of `UiCardBook` writes, the classes of its parts, and the css-ui variables that
 * change something in it.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows } from '../card/card-base.options.ts';

/** What a book shares with Card. The other looks would paint the holder behind it. */
export const options = {
    animate: cardRows.animate,
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The root, cover and spine, and what stands on them. */
export const parts = {
    root: 'card-book',
    cover: 'book-cover',
    spine: 'book-spine',
    header: cardParts.header,
    content: cardParts.content,
    title: cardParts.title,
    footer: cardParts.footer,
    media: cardParts.media,
    background: cardParts.background,
    icon: cardParts.icon
} as const satisfies PartList;

/** Written out, not spread: many of Card's names paint nothing on a book. */
export const vars = {
    prefix: 'card-book',
    names: {
        /** Angle the book is turned by at rest. */
        tilt: 'css',
        /** Angle while engaged. It does not follow `tilt`: set both. */
        'active-tilt': 'css',
        /** How far the book moves to the right and towards the reader. Keep it in step with `tilt`. */
        'tilt-transform': 'css',
        /** The same while engaged. It is also the room kept above and below the book. */
        'active-tilt-transform': 'css',
        /** Width of the spine. */
        'spine-width': 'css',
        /** Shape of the cover, for example `2 / 3`. Only for an image. Unset: the picture's own. */
        'image-aspect-ratio': 'css',
        /** Space around each text of cover and spine. */
        padding: 'css',
        /** Time of every transition. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Opacity of the layer over both pictures, from 0 to 1. */
        'overlay-opacity': 'number',
        /** The same while engaged. Unset: the resting one. */
        'active-overlay-opacity': 'number',
        /** Colour of the layer over both pictures. `var(--main-color)` tints the book with the role in `color`. Unset: black. */
        'overlay-color': 'triplet',
        /** Colour of texts and icons on that layer. With a tint of the role: `var(--on-main-color)`. Unset: white. */
        'on-overlay-color': 'triplet',
        /** Heading on the cover. */
        'title-color': 'triplet',
        /** The same while engaged. Unset: the resting colour. */
        'active-title-color': 'triplet',
        /** Icon of the spine. */
        'icon-color': 'triplet',
        /** The same while engaged. Unset: the resting colour. */
        'active-icon-color': 'triplet',
        /** Fill behind the overline and behind the spine's title. */
        'header-color': 'triplet',
        /** Overline and the spine's title. */
        'on-header-color': 'triplet',
        /** The same fill while engaged. Unset: the resting colour. */
        'active-header-color': 'triplet',
        /** The same texts while engaged. Unset: the resting colour. */
        'active-on-header-color': 'triplet',
        /** Fill behind the footer and behind the icon of the spine. */
        'footer-color': 'triplet',
        /** Text of the footer. */
        'on-footer-color': 'triplet',
        /** Fill of the footer while engaged. Unset: the resting colour. */
        'active-footer-color': 'triplet',
        /** Text of the footer while engaged. Unset: the resting colour. */
        'active-on-footer-color': 'triplet',
        /** The dark layer while engaged. Unset: the resting colour. */
        'active-overlay-color': 'triplet',
        /** Text on the dark layer while engaged. Unset: the resting colour. */
        'active-on-overlay-color': 'triplet',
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
