/**
 * @module
 * What each option of `UiCardEventMinimal` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** `line` is the line below the card: css-ui draws no other border here. */
export const options = {
    line: { always: 'border-active', active: 'border-on-active', hover: 'border-on-hover' },
    stacked: { true: 'mobile-active' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the date and the heading. The pieces of the date are styled by their order. */
export const parts = {
    root: 'card-event-minimal',
    date: 'event-date',
    title: 'event-title'
} as const satisfies PartList;

/** All of css-ui's variables of the page. */
export const vars = {
    prefix: 'card-event-minimal',
    names: {
        /** Padding above and below. Twice it at the sides and between the parts. Unset: `8px`. */
        padding: 'css',
        /** Width of the line below the card. The room for it is always there. Unset: `2px`. */
        'border-width': 'css',
        /** Corner of the card. Unset: the page's `--border-radius`, then none. */
        'border-radius': 'css',
        /** Outer margin. Unset: the page's `--margin`, then none. */
        margin: 'css',
        /** Time of the colour change. Unset: the page's `--duration`, then `0.3s`. */
        duration: 'css',
        /** Fill. Set `on-main-color` with it. Unset: the role, then no fill. */
        'main-color': 'triplet',
        /** Text on the fill. Unset: the role's, then the page's text colour. */
        'on-main-color': 'triplet',
        /** Fill while engaged. Unset: the role's active colour, then the resting fill. */
        'active-main-color': 'triplet',
        /** Text while engaged. Unset: the role's active one, then the resting one. */
        'active-on-main-color': 'triplet',
        /** Opacity of the fill, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the text, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of the fill while engaged. Unset: the resting one. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text while engaged. Unset: the resting one. */
        'active-on-main-color-opacity': 'number',
        /**
         * Colour of the line. It does not make the line show: see `line`. Unset: the card's text
         * colour.
         */
        'border-color': 'triplet',
        /** Opacity of the line, from 0 to 1. Only together with `border-color`. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
