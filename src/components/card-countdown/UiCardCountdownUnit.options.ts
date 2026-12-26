/**
 * @module
 * What each option of `UiCardCountdownUnit` writes, the classes it always has, and the css-ui
 * variables that change something in it.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardRows } from '../card/card-base.options.ts';

/** The looks a unit shares with Card. */
export const options = {
    variant: cardRows.variant,
    blurred: cardRows.blurred,
    elevation: cardRows.elevation,
    shape: cardRows.shape,
    border: cardRows.border,
    animate: cardRows.animate,
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The root, and the number in it. */
export const parts = { root: 'card-countdown', timer: 'timer' } as const satisfies PartList;

/** Written out, not spread: most of Card's names belong to parts a unit does not draw. */
export const vars = {
    prefix: 'card-countdown',
    names: {
        /** Least width of a unit, so that all units are equal. `0`: the width of the content. */
        'min-width': 'css',
        /** Padding at the card's edge. */
        padding: 'css',
        /** Corner radius. */
        'border-radius': 'css',
        /** Corner radius with `shape="rounded"`. */
        'rounded-border-radius': 'css',
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        'border-width': 'css',
        /** Time of every transition. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Fill and border; the number of an outlined or plain unit. Set `on-main-color` with it. */
        'main-color': 'triplet',
        /** Text on the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged. */
        'active-main-color': 'triplet',
        /** Text while engaged. */
        'active-on-main-color': 'triplet',
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        'border-color': 'triplet',
        /** Opacity of `main-color`, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of `on-main-color`, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        'active-main-color-opacity': 'number',
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-main-color-opacity': 'number',
        /** Opacity of `border-color`, from 0 to 1. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
