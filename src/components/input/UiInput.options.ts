/**
 * @module
 * What each option of `UiInput` writes, the classes of its parts, and the css-ui variables it
 * offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `filled` and `md` are what unset looks like. */
export const options = {
    variant: {
        filled: null,
        tonal: 'input-tonal',
        outlined: 'input-outlined',
        underlined: 'input-underlined',
        plain: 'input-plain'
    },
    size: { xs: 'input-xs', sm: 'input-sm', md: null, lg: 'input-lg', xl: 'input-xl' },
    shape: { rounded: 'input-rounded', pill: 'input-pill' },
    elevation: { flat: 'input-flat', elevated: 'input-elevated' },
    status: { error: 'input-error', success: 'input-success' },
    loading: { true: 'loading' },
    disabled: { true: 'disabled' },
    active: { true: 'active' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    }
} as const satisfies OptionTable;

/** The box, and what may stand in it beside the control. */
export const parts = {
    root: 'input',
    icon: 'input-icon',
    prefix: 'input-prefix',
    suffix: 'input-suffix',
    button: 'input-button'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input',
    names: {
        /** Padding. The gap and every size derive from it. */
        padding: 'css',
        /** Corner radius. Wins over `shape`. */
        'border-radius': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of every change. */
        duration: 'css',
        /** Width of the edge of a filled or tonal box. With a unit: `0px` for none. */
        'border-width': 'css',
        /** Border width of `outlined`, line width of `underlined`. */
        'outlined-border-width': 'css',
        /**
         * How far the line of outlined and underlined moves from the role colour toward the text
         * colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role.
         */
        'line-depth': 'css',
        /** An own colour for the line, in every state: an error no longer colours the line. */
        'border-color': 'triplet',
        /** Opacity of that own colour. */
        'border-color-opacity': 'number',
        /** Opacity of the placeholder. */
        'placeholder-opacity': 'number',
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        'tonal-opacity': 'css',
        /** The same while engaged or focused: `'24%'`. */
        'active-tonal-opacity': 'css',
        /** Colour of the error state. Unset takes the theme's `--error`. */
        'error-color': 'triplet',
        /** Colour of the success state. Unset takes the theme's `--success`. */
        'success-color': 'triplet',
        /**
         * Fill; the line of outlined and underlined. Prefer `color`: set here, it also hides the
         * colour of an error on the line.
         */
        'main-color': 'triplet',
        /** Text and icon on the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged or focused. */
        'active-main-color': 'triplet',
        /** Text and icon while engaged or focused. */
        'active-on-main-color': 'triplet',
        /** Opacity of the fill. */
        'main-color-opacity': 'number',
        /** Opacity of the text. */
        'on-main-color-opacity': 'number',
        /** Opacity of the fill while engaged or focused. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text while engaged or focused. */
        'active-on-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
