/**
 * @module
 * What each option of `UiCardEventLite` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** `hideYear` changes what is drawn, and writes no class. */
export const options = {
    outline: { always: 'border-active', active: 'border-on-active', hover: 'border-on-hover' },
    stacked: { true: 'mobile-active' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the picture, the pieces of the date, the place and the buttons. */
export const parts = {
    root: 'card-event-lite',
    image: 'event-image',
    date: 'event-date',
    day: 'event-date-day',
    month: 'event-date-month',
    year: 'event-date-year',
    place: 'event-place',
    title: 'event-title',
    actions: 'event-actions'
} as const satisfies PartList;

/** All of css-ui's variables of the page. */
export const vars = {
    prefix: 'card-event-lite',
    names: {
        /**
         * Smallest height of the card, and so the size of the picture. In the phone layout: the
         * height of the picture.
         */
        height: 'css',
        /**
         * Padding, and the gap between the parts; two thirds of it between two rows. Always with a
         * unit: `0px`, not `0`.
         */
        padding: 'css',
        /** Corner radius of the card. */
        'border-radius': 'css',
        /** Width of the line. Only with `outline`. */
        'border-width': 'css',
        /** Time of every change of colour and shadow. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Fill, or the line with `outline`. Set `on-main-color` with it. */
        'main-color': 'triplet',
        /** Text on the fill. */
        'on-main-color': 'triplet',
        /** Fill or line while engaged. Unset: the resting one. */
        'active-main-color': 'triplet',
        /** Text while engaged. Unset: the resting one. */
        'active-on-main-color': 'triplet',
        /** Opacity of the fill and of the line, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the text, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of the fill and of the line while engaged. Unset: the resting one. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text while engaged. Unset: the resting one. */
        'active-on-main-color-opacity': 'number',
        /** The line of `outline`, at rest and engaged. It wins over the role. */
        'border-color': 'triplet',
        /** Opacity of that line, from 0 to 1. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
