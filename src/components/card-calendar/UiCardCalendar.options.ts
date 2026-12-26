/**
 * @module
 * What each option of `UiCardCalendar` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** `hideHead`, `short`, `showTime` and `mutedTime` change what is drawn, and write no class. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, the head, and what stands in the body. */
export const parts = {
    root: 'card-calendar',
    head: 'calendar-head',
    body: 'calendar-body',
    day: 'calendar-info-day',
    time: 'calendar-info-time'
} as const satisfies PartList;

/** All of css-ui's variables of the page. */
export const vars = {
    prefix: 'card-calendar',
    names: {
        /** Padding of the body. The head has three times it at the sides. */
        padding: 'css',
        /** Corner of the card. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of every change. */
        duration: 'css',
        /** Fill of the head. Body and clips are tints of it. */
        'main-color': 'triplet',
        /** Text of the head. */
        'on-main-color': 'triplet',
        /** Fill of the head while engaged. */
        'active-main-color': 'triplet',
        /** Text of the head while engaged. */
        'active-on-main-color': 'triplet',
        /** Opacity of the head's fill, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the head's text, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of the head's fill while engaged. Unset: the resting one. */
        'active-main-color-opacity': 'number',
        /** Opacity of the head's text while engaged. Unset: the resting one. */
        'active-on-main-color-opacity': 'number',
        /** Fill of the body, in place of the tint. Any CSS colour. */
        'body-color': 'color',
        /** Text of the body. Any CSS colour. */
        'on-body-color': 'color',
        /** The two clips. Any CSS colour. */
        'clip-color': 'color',
        /**
         * Fill of the body while engaged. Unset: `body-color` if you set it, else the tint of the
         * engaged head.
         */
        'active-body-color': 'color',
        /**
         * The two clips while engaged. Unset: `clip-color` if you set it, else the tint of the
         * engaged head.
         */
        'active-clip-color': 'color'
    }
} as const satisfies VarTable;
