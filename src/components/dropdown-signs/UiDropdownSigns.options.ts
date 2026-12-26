/**
 * @module
 * What each option of `UiDropdownSigns` writes, the classes it always has, and the css-ui variables
 * it offers. Places and looks are `UiDropdown`'s: css-ui draws them with the same classes.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { options as dropdown } from '../dropdown/UiDropdown.options.ts';
import { parts as itemParts } from '../dropdown/UiDropdownItem.options.ts';

/** Every board css-ui draws. Full colour, square and level needs no class. */
export const options = {
    placement: dropdown.placement,
    align: dropdown.align,
    variant: dropdown.variant,
    arrows: { true: 'dropdown-signs-arrows' },
    crooked: { true: 'dropdown-signs-crooked' },
    animate: { once: animateClasses.once }
} as const satisfies OptionTable;

/** The list, and a board: the link or button that a `UiDropdownItem` draws. */
export const parts = { root: 'dropdown-signs', item: itemParts.item } as const satisfies PartList;

/** css-ui's public variables. The private ones of its boards, links and swing are left out. */
export const vars = {
    prefix: 'dropdown-signs',
    names: {
        /** How far the boards swing when they have fallen. With its unit: `'0deg'` for not at all, not `'0'`. */
        swing: 'css',
        /** Length of the links: the distance between two boards. */
        link: 'css',
        /** How far the hue of a board turns from the one above it, in degrees without a unit. `0`: all in one colour. */
        'hue-step': 'number',
        /** Space above and below the text of a board. One and a half times it at its sides. */
        'item-padding': 'css',
        /** Corners of a board. */
        'border-radius': 'css',
        /** Line of `variant="outlined"`, and around the chosen board. */
        'outlined-border-width': 'css',
        /** Room around the boards, in which they swing. */
        padding: 'css',
        /** Distance between the button and the rail. With its unit: `'0px'`. */
        gap: 'css',
        /** Never wider than this, unless its button is, nor than the screen. */
        'max-width': 'css',
        /** Taller than this it scrolls. Never more than the room there is. */
        'max-height': 'css',
        /** Share of the colour in `variant="tonal"`: a percentage, `'20%'`. */
        'tonal-opacity': 'css',
        /** The first board falls in 0.6 of this time, the fourth in twice that. They are pulled up in 0.6 of it. */
        duration: 'css',
        /** Colour of the first board; the others turn away from it. */
        'main-color': 'triplet',
        /** Text on all of them. */
        'on-main-color': 'triplet',
        /** The board that reacts. */
        'active-main-color': 'triplet',
        /** Its text. */
        'active-on-main-color': 'triplet',
        /** Colour of the boards with `danger`. */
        'danger-color': 'triplet'
    }
} as const satisfies VarTable;
