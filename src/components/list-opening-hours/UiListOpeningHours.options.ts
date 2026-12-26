/**
 * @module
 * What each option of `UiListOpeningHours` writes, the classes of its rows, and the css-ui variables
 * it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The looks of the whole list. `always` engages every row by one class on the list. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    infinite: { true: 'background-infinite' },
    horizontal: { true: 'horizontal-list' },
    elevation: { elevated: 'with-shadow' },
    spring: { true: 'spring-list' }
} as const satisfies OptionTable;

/** The root, and what a row gets from its item. */
export const parts = {
    root: 'list-opening-hours',
    today: 'today',
    closed: 'closed',
    active: 'active',
    disabled: 'disabled'
} as const satisfies PartList;

/** css-ui's public variables. Its private `row-ink` and `row-side` are left out. */
export const vars = {
    prefix: 'list-opening-hours',
    names: {
        /** Padding of a row: 1.5 times this above and below, 2.5 times at the sides. */
        padding: 'css',
        /** Margin of a row. */
        margin: 'css',
        /** Time of every change. */
        duration: 'css',
        /** Stripe of today's row. */
        'success-color': 'triplet',
        /** Stripe of a closed row. */
        'error-color': 'triplet',
        /** Stripe of an ordinary row. */
        'main-color': 'triplet',
        /** Stripe of an engaged ordinary row. */
        'active-main-color': 'triplet',
        /** Corner radius of a row. */
        'border-radius': 'css',
        /** Border width of a row. */
        'border-width': 'css',
        /** Border colour of a row. */
        'border-color': 'triplet',
        /** Opacity of the border. */
        'border-color-opacity': 'number',
        /** Opacity of an icon, and of a border in the role colour. */
        'main-color-opacity': 'number',
        /** Opacity of an icon in an engaged row. */
        'active-main-color-opacity': 'number',
        /** Shadow colour of an engaged row, with `elevation`. */
        'active-shadow-color': 'triplet'
    }
} as const satisfies VarTable;
