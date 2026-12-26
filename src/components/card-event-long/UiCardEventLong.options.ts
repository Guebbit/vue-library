/**
 * @module
 * What each option of `UiCardEventLong` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** `actionsAlign` is written on the row of buttons, all the others on the root. */
export const options = {
    variant: { filled: null, tonal: 'card-event-long-tonal' },
    stacked: { true: 'card-event-long-mobile' },
    actionsAlign: { start: null, end: 'card-section-end' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the date, the box of the picture, the text with its parts, and the icons. */
export const parts = {
    root: 'card-event-long',
    date: 'event-date',
    media: 'card-media',
    content: 'card-content',
    title: 'card-title',
    subtitle: 'card-subtitle',
    actions: 'card-actions',
    icons: 'card-actions card-section-absolute'
} as const satisfies PartList;

/** All of css-ui's variables of the page. */
export const vars = {
    prefix: 'card-event-long',
    names: {
        /** Smallest height of the card, and the width of date and picture. Unset: `200px`. */
        height: 'css',
        /** Padding of the text; the gaps follow it. Unset: `16px`. */
        padding: 'css',
        /** Corner of the card. Unset: `6px`. */
        'border-radius': 'css',
        /** Time of the colour change. Unset: the page's `--duration`, then `0.3s`. */
        duration: 'css',
        /** Outer margin. Unset: the page's `--margin`, then none. */
        margin: 'css',
        /**
         * Border width. Set `border-color` with it: the border's own colour is that of the fill.
         * Unset: the page's `--border-width`, then `0`.
         */
        'border-width': 'css',
        /** Border. Unset: the fill's own colour, then the page's `--border-color`. */
        'border-color': 'triplet',
        /** Opacity of the border, from 0 to 1. */
        'border-color-opacity': 'number',
        /** Fill. Set `on-main-color` with it. Unset: the role, then the page's surface. */
        'main-color': 'triplet',
        /** Text on the fill. Unset: the role's, then the page's text colour. */
        'on-main-color': 'triplet',
        /** Fill while engaged. Unset: the role's active colour, then the resting one. */
        'active-main-color': 'triplet',
        /** Text while engaged. Unset: the role's active one, then the resting one. */
        'active-on-main-color': 'triplet',
        /**
         * Fill of the date. Set `on-date-color` with it. Unset: none; with `tonal`, a tint of the
         * role.
         */
        'date-color': 'triplet',
        /** Text of the date. Unset: the text colour of the card. */
        'on-date-color': 'triplet',
        /** Title and subtitle. Unset: the text colour of the card. */
        'title-color': 'triplet',
        /** Icons. Unset: the colour of the link around the icon. */
        'icon-color': 'triplet',
        /**
         * Fill of the date while engaged. Unset: the resting one; with `tonal`, a stronger tint.
         */
        'active-date-color': 'triplet',
        /** Text of the date while engaged. Unset: the resting one. */
        'active-on-date-color': 'triplet',
        /** Title and subtitle while engaged. Unset: the resting colour. */
        'active-title-color': 'triplet',
        /** Icons while engaged. Unset: the resting colour. */
        'active-icon-color': 'triplet',
        /** Opacity of `main-color`, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of `on-main-color`, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of `date-color`, from 0 to 1. */
        'date-color-opacity': 'number',
        /** Opacity of `on-date-color`, from 0 to 1. */
        'on-date-color-opacity': 'number',
        /** Opacity of `title-color`, from 0 to 1. */
        'title-color-opacity': 'number',
        /** Opacity of `icon-color`, from 0 to 1. */
        'icon-color-opacity': 'number',
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        'active-main-color-opacity': 'number',
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-main-color-opacity': 'number',
        /** Opacity of `active-date-color`, from 0 to 1. Unset: the resting opacity. */
        'active-date-color-opacity': 'number',
        /** Opacity of `active-on-date-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-date-color-opacity': 'number',
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        'active-title-color-opacity': 'number',
        /** Opacity of `active-icon-color`, from 0 to 1. Unset: the resting opacity. */
        'active-icon-color-opacity': 'number'
    }
} as const satisfies VarTable;
