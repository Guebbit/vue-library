/**
 * @module
 * The option table of the private fixture, which draws css-ui's `button`: the only folder with
 * every shared look option.
 */
import { animateClasses } from '../animate-classes.ts';
import type { OptionTable, PartList } from '../option-table';
import type { VarTable } from '../variables';

/** What each option of the fixture writes. */
export const options = {
    variant: {
        filled: null,
        tonal: 'button-tonal',
        outlined: 'button-outlined',
        plain: 'button-plain',
        transparent: 'button-transparent'
    },
    size: { xs: 'button-xs', sm: 'button-sm', md: null, lg: 'button-lg', xl: 'button-xl' },
    shape: { rounded: 'button-rounded', circular: 'button-circular', pill: 'button-pill' },
    elevation: { flat: 'button-flat', elevated: 'button-elevated' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    block: { true: 'button-block' },
    iconOnly: { true: 'button-icon-only' }
} as const satisfies OptionTable;

/** The classes written whatever the options are. */
export const parts = { root: 'button', icon: 'button-icon' } as const satisfies PartList;

/** The variables of css-ui's `button` that show each kind of value. */
export const vars = {
    prefix: 'button',
    names: {
        /** Padding. The gap and every size derive from it. `8px` when unset. */
        padding: 'css',
        /** Corner radius. The shapes change it. `2px` when unset. */
        'border-radius': 'css',
        /** Time of every change. `0.3s` when unset. */
        duration: 'css',
        /** Share of the role colour in the fill of a tonal button, a percentage. `12%` when unset. */
        'tonal-opacity': 'css',
        /** How many times the padding is at the sides of the label. `2.5` when unset. */
        'scale-x': 'number',
        /** Fill, or the text of outlined and plain. The colour role when unset. */
        'main-color': 'triplet',
        /** Text and icon on the fill. The colour role's text when unset. */
        'on-main-color': 'triplet'
    }
} as const satisfies VarTable;
