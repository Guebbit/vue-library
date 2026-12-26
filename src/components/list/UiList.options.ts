/**
 * @module
 * What each option of `UiList` writes, the class it always has, and the css-ui variables it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui's List draws. The one of a single row is in `UiListItem.options.ts`. */
export const options = {
    animate: { hover: animateClasses.hover, active: animateClasses.active },
    divided: { true: 'list-divided' },
    horizontal: { true: 'horizontal-list' },
    elevation: { elevated: 'with-shadow' },
    spring: { true: 'spring-list' }
} as const satisfies OptionTable;

/** The root. */
export const parts = { root: 'list' } as const satisfies PartList;

/** css-ui's public variables. Its private `row-ink` and `row-side` are left out. */
export const vars = {
    prefix: 'list',
    names: {
        /** Room of a row: 1.5 times this above and below, twice this at the sides. */
        padding: 'css',
        /** Margin of each row. Set it with `elevation`, so that the shadows do not touch. */
        margin: 'css',
        /** Time of every change. */
        duration: 'css',
        /** Colour of the icons. The text keeps the page's colour. */
        'main-color': 'triplet',
        /** Colour of the icon and of the tint in a row that reacts or is chosen. */
        'active-main-color': 'triplet',
        /** Opacity of the icons. */
        'main-color-opacity': 'number',
        /** Opacity of the icon in a row that reacts or is chosen. */
        'active-main-color-opacity': 'number',
        /** Shadow colour of a row that reacts or is chosen, with `elevation`. */
        'active-shadow-color': 'triplet',
        /** Corner radius of a row. */
        'border-radius': 'css',
        /** Border width of a row. Unset draws no border. */
        'border-width': 'css',
        /** Border colour of a row. It wins over `color`. */
        'border-color': 'triplet',
        /** Opacity of the border. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
