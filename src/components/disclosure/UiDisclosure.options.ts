/**
 * @module
 * What each option of `UiDisclosure` writes, the classes it always has, and the css-ui variables it
 * offers. `UiDisclosureGroup` reads its words from here.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui's Disclosure draws. The chevron and the filled row have no class. */
export const options = {
    variant: {
        filled: null,
        tonal: 'disclosure-tonal',
        outlined: 'disclosure-outlined',
        plain: 'disclosure-plain',
        transparent: 'disclosure-transparent'
    },
    sign: { chevron: null, plus: 'disclosure-plus' },
    animate: { hover: animateClasses.hover, active: animateClasses.active },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The `<details>`, its title row, and the one element around what opens. */
export const parts = {
    root: 'disclosure',
    header: 'disclosure-header',
    content: 'disclosure-content'
} as const satisfies PartList;

/** css-ui's public variables. Its private `content-top` and `engaged-fill` are left out. */
export const vars = {
    prefix: 'disclosure',
    names: {
        /** Room at the sides of the title row and around the content. The row has three quarters of it above and below. */
        padding: 'css',
        /** Corner of the box. In a group set it on the group. */
        'border-radius': 'css',
        /** Line of `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** The sign: any mask image, such as `'url(arrow.svg)'`. Wins over `sign`. */
        sign: 'css',
        /** How far the sign turns when the content opens: `'90deg'`. */
        'sign-turn': 'css',
        /** Time of the opening and of the sign. Closing takes two thirds of it. */
        duration: 'css',
        /** Colour of the title row, in place of the role's. */
        'main-color': 'triplet',
        /** Text and sign of the title row. */
        'on-main-color': 'triplet',
        /** Colour of the title row while it reacts. */
        'active-main-color': 'triplet',
        /** Text and sign of the title row while it reacts. */
        'active-on-main-color': 'triplet'
    }
} as const satisfies VarTable;
