/**
 * @module
 * What each option of `UiCardChooseOption` writes, the classes of its parts, and the css-ui
 * variables that change something in it.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows } from '../card/card-base.options.ts';

/**
 * Its own `layout`, then the looks it shares with Card. The card has no fill, so Card's `filled` and
 * `transparent` would look as unset. A chosen row and one that is off take `active` and `disabled`
 * too.
 */
export const options = {
    layout: { list: null, grid: 'card-choose-option-grid' },
    variant: { outlined: cardRows.variant.outlined, plain: cardRows.variant.plain },
    elevation: cardRows.elevation,
    shape: cardRows.shape,
    blurred: cardRows.blurred,
    border: cardRows.border,
    animate: cardRows.animate,
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The card and a row. css-ui builds List and Button in, under names of its own. */
export const parts = {
    root: 'card-choose-option',
    content: cardParts.content,
    title: cardParts.title,
    subtitle: cardParts.subtitle,
    list: 'list-container',
    icon: 'list-icon',
    texts: 'list-content',
    label: 'item-title',
    note: 'item-sub-title',
    button: 'list-button',
    drawing: 'button-icon'
} as const satisfies PartList;

/** Written out, not spread: many of Card's names belong to parts this card does not draw. */
export const vars = {
    prefix: 'card-choose-option',
    names: {
        /** Icon box of an option that is not chosen, whatever the role. */
        'inactive-color': 'triplet',
        /** Icon in that box. */
        'inactive-on-color': 'triplet',
        /** Tint of a row under the pointer or with the keyboard focus, from 0 to 1. */
        'hover-opacity': 'number',
        /** Tint of a chosen row, from 0 to 1. */
        'selected-opacity': 'number',
        /** Opacity of a row that cannot be chosen, from 0 to 1. */
        'disabled-opacity': 'number',
        /** Title, its line and the border. */
        'main-color': 'triplet',
        /** Icon of a chosen option, when `active-on-main-color` is unset. */
        'on-main-color': 'triplet',
        /** Box and mark of a chosen option, tints of the rows, title of an engaged card. Unset: `main-color`. */
        'active-main-color': 'triplet',
        /** Icon of a chosen option. */
        'active-on-main-color': 'triplet',
        /** Opacity of the title's line and of the border, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the icon of a chosen option, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of box and mark of a chosen option. Unset: the resting one. */
        'active-main-color-opacity': 'number',
        /** Opacity of its icon. Unset: the resting one. */
        'active-on-main-color-opacity': 'number',
        /** Title, subtitle and group labels. Unset: the title has the role, the others the page's text. */
        'title-color': 'triplet',
        /** The same while engaged. */
        'active-title-color': 'triplet',
        /** Opacity of these texts, from 0 to 1. */
        'title-color-opacity': 'number',
        /** The same while engaged. Unset: the resting one. */
        'active-title-color-opacity': 'number',
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        'border-color': 'triplet',
        /** Its opacity, from 0 to 1. */
        'border-color-opacity': 'number',
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        'border-width': 'css',
        /** Corner radius of the card and of its rows. */
        'border-radius': 'css',
        /** Corner radius of the card with `shape="rounded"`. */
        'rounded-border-radius': 'css',
        /** Size of the icon box. The icon is half of it. */
        'icon-size': 'css',
        /** Padding of the card. */
        padding: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of the change of the card's shadow and border. The rows follow the theme's `--duration`. */
        duration: 'css'
    }
} as const satisfies VarTable;
