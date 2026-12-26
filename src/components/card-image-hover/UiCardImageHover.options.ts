/**
 * @module
 * What each option of `UiCardImageHover` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/**
 * Every look css-ui draws. `open` writes css-ui's class for the card on a phone, which it keeps
 * open anywhere.
 */
export const options = {
    contained: { true: 'card-image-hover-contained' },
    open: { true: 'mobile-active' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root and its two boxes. */
export const parts = {
    root: 'card-image-hover',
    media: 'card-media',
    content: 'card-content'
} as const satisfies PartList;

/**
 * css-ui's variables, without their prefix. Set on the card itself: on a parent they have no
 * effect.
 */
export const vars = {
    prefix: 'card-image-hover',
    names: {
        /** Time the card takes to open and to close. */
        duration: 'css',
        /** Corner radius of the card: of the picture, the panel and the focus ring. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css'
    }
} as const satisfies VarTable;
