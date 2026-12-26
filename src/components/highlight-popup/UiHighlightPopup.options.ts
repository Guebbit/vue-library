/**
 * @module
 * What each option of `UiHighlightPopup` writes, the class it always has, and the css-ui variables
 * it offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** How the fill arrives, what brings it, and the border before it. */
export const options = {
    motion: {
        horizontal: 'highlight-popup-horizontal',
        vertical: 'highlight-popup-vertical',
        explosion: 'highlight-popup-explosion',
        fill: 'highlight-popup-fill',
        drop: 'highlight-popup-drop',
        bounce: 'highlight-popup-bounce',
        slide: 'highlight-popup-slide'
    },
    outlined: { true: 'highlight-border' },
    invert: { true: 'highlight-invert' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** `outlined` draws with the class of another folder, whose css it needs too. */
export const styles = ['highlight-border'] as const;

/** Fill and border are pseudo-elements: there is only the root. */
export const parts = { root: 'highlight-popup' } as const satisfies PartList;

/** css-ui's public variables. */
export const vars = {
    prefix: 'highlight-popup',
    names: {
        /** Space around the content. Only where the element has none of its own: a button or a card keeps its padding. */
        padding: 'css',
        /** Width of the border of `outlined`. */
        'border-width': 'css',
        /** Time the fill takes. */
        duration: 'css',
        /** Wait before the bounce of `motion="bounce"`. Unset: nine tenths of `duration`. */
        delay: 'css',
        /** Easing of `motion="slide"`. */
        'slide-easing': 'css',
        /** Colour of the border at rest, and of the fill when no engaged colour is set. A role may bring one: then set `active-main-color` too. */
        'main-color': 'triplet',
        /** Colour of the text on the fill, when no engaged colour is set. */
        'on-main-color': 'triplet',
        /** Colour of the fill. */
        'active-main-color': 'triplet',
        /** Colour of the text on the fill. */
        'active-on-main-color': 'triplet',
        /** Opacity of the border at rest, and of the fill when it has none of its own. */
        'main-color-opacity': 'number',
        /** Opacity of the text on the fill, when it has none of its own. */
        'on-main-color-opacity': 'number',
        /** Opacity of the fill. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text on the fill. */
        'active-on-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
