/**
 * @module
 * What each option of `UiHighlightLine` writes, the class it always has, and the css-ui variables
 * it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Where the line is, where it grows from, and what draws it. */
export const options = {
    position: {
        bottom: 'highlight-line-bottom',
        top: 'highlight-line-top',
        middle: 'highlight-line-middle',
        left: 'highlight-line-left',
        right: 'highlight-line-right',
        full: 'highlight-line-full',
        marker: 'highlight-line-marker'
    },
    from: {
        center: null,
        start: 'highlight-line-from-start',
        afar: 'highlight-line-from-afar',
        'afar-start': 'highlight-line-from-afar highlight-line-from-start'
    },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The line itself is a pseudo-element: there is only the root. */
export const parts = { root: 'highlight-line' } as const satisfies PartList;

/** css-ui's public variables. */
export const vars = {
    prefix: 'highlight-line',
    names: {
        /** Thickness of the line at rest. Seen only with a `length`: for the line that shows, set `active-size`. */
        size: 'css',
        /** Thickness of the line when it shows. Not for `full`. */
        'active-size': 'css',
        /** Length at rest, `0` unless set. Not for `full`. */
        length: 'css',
        /** Length when it shows. Not for `full`. */
        'active-length': 'css',
        /** Distance from the edge of the element; negative is outside. Not for `middle` and `full`. */
        distance: 'css',
        /** Time the line takes to grow. It leaves in two thirds of it. */
        duration: 'css',
        /** Colour of the line. For `full` set `on-main-color` too. */
        'main-color': 'triplet',
        /** Opacity of the line. */
        'main-color-opacity': 'number',
        /** Colour of the line when it shows. */
        'active-main-color': 'triplet',
        /** Opacity of the line when it shows. */
        'active-main-color-opacity': 'number',
        /** Colour of the text on the bar of `full`. */
        'on-main-color': 'triplet',
        /** Opacity of that text. */
        'on-main-color-opacity': 'number',
        /** Colour of that text when the bar shows. */
        'active-on-main-color': 'triplet',
        /** Its opacity when the bar shows. */
        'active-on-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
