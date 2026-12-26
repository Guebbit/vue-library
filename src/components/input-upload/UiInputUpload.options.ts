/**
 * @module
 * What each option of `UiInputUpload` writes, its class, and the css-ui variables it offers. The
 * rows and variables of all three file controls are here too.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The rows of all three controls. `filled` and `md` are what unset looks like. */
export const controlOptions = {
    variant: {
        filled: null,
        tonal: 'input-tonal',
        outlined: 'input-outlined',
        underlined: 'input-underlined',
        plain: 'input-plain'
    },
    size: { xs: 'input-xs', sm: 'input-sm', md: null, lg: 'input-lg', xl: 'input-xl' },
    elevation: { flat: 'input-flat', elevated: 'input-elevated' },
    status: { error: 'input-error', success: 'input-success' },
    over: { true: 'input-upload-over' },
    loading: { true: 'loading' },
    disabled: { true: 'disabled' },
    active: { true: 'active' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    }
} as const satisfies OptionTable;

/** Every look css-ui draws for the box of one line. */
export const options = {
    ...controlOptions,
    shape: { rounded: 'input-rounded', pill: 'input-pill' }
} as const satisfies OptionTable;

/** The box around the input. */
export const parts = { root: 'input-upload' } as const satisfies PartList;

/** The variables of all three controls. */
export const controlVars = {
    prefix: 'input-upload',
    names: {
        /** Outer margin. */
        margin: 'css',
        /** Time of every change. */
        duration: 'css',
        /** Width of the line of `outlined` and `underlined`, and of the dashes of a zone. */
        'outlined-border-width': 'css',
        /**
         * How far the line moves from the role colour toward the text colour, a percentage. `'25%'`
         * reaches 3:1 on a white page with a bright role.
         */
        'line-depth': 'css',
        /** An own colour for the line, in every state: an error no longer colours the line. */
        'border-color': 'triplet',
        /** Opacity of that own colour. */
        'border-color-opacity': 'number',
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        'tonal-opacity': 'css',
        /** The same while engaged, focused or with a file held over it: `'24%'`. */
        'active-tonal-opacity': 'css',
        /** Colour of the error state. Unset takes the theme's `--error`. */
        'error-color': 'triplet',
        /** Colour of the success state. Unset takes the theme's `--success`. */
        'success-color': 'triplet',
        /**
         * The role: fill, line, tint, drawings. Prefer `color`: set here, it also hides the colour of
         * an error on the line.
         */
        'main-color': 'triplet',
        /** Text on the fill. */
        'on-main-color': 'triplet',
        /** Fill while engaged. */
        'active-main-color': 'triplet',
        /** Text while engaged. */
        'active-on-main-color': 'triplet',
        /** Opacity of the fill. */
        'main-color-opacity': 'number',
        /** Opacity of the text. */
        'on-main-color-opacity': 'number',
        /** Opacity of the fill while engaged. */
        'active-main-color-opacity': 'number',
        /** Opacity of the text while engaged. */
        'active-on-main-color-opacity': 'number'
    }
} as const satisfies VarTable;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-upload',
    names: {
        ...controlVars.names,
        /** Padding. Every size derives from it. */
        padding: 'css',
        /** Corner radius. Wins over `shape`. */
        'border-radius': 'css',
        /** Width of the edge of a filled or tonal box. With a unit: `0px` for none. */
        'border-width': 'css'
    }
} as const satisfies VarTable;
