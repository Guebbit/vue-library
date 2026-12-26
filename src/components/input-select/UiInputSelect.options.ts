/**
 * @module
 * What each option of `UiInputSelect` writes, and what the four components of this folder share:
 * the looks of the box, the parts of an entry, and the css-ui variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The looks css-ui draws on every box of the family. `filled` and `md` are what unset looks like. */
export const boxOptions = {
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
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    loading: { true: 'loading' }
} as const satisfies OptionTable;

/** A native select has no read-only state of its own, so css-ui draws it from a class. */
export const options = {
    ...boxOptions,
    readonly: { true: 'input-readonly' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The box, and what an entry with an icon or a note is made of. */
export const parts = {
    root: 'input-select',
    icon: 'input-select-icon',
    text: 'input-select-text',
    note: 'input-select-note'
} as const satisfies PartList;

/** The variables of the box, for Select, List and Tags. */
export const boxVars = {
    /** Padding of the box. The gap and every size derive from it. */
    padding: 'css',
    /** Corner of the box. Wins over `shape`. */
    'border-radius': 'css',
    /** Outer margin. */
    margin: 'css',
    /** Time of every change. */
    duration: 'css',
    /** Edge of a filled or tonal box. With a unit: `0px` for none. */
    'border-width': 'css',
    /** Line of `outlined` and `underlined`. */
    'outlined-border-width': 'css',
    /**
     * How far that line moves from the role colour toward the text colour, a percentage. `'25%'`
     * reaches 3:1 on a white page with a bright role.
     */
    'line-depth': 'css',
    /** An own colour for the line, in every state: an error no longer colours the line. */
    'border-color': 'triplet',
    /** Opacity of that own colour. */
    'border-color-opacity': 'number',
    /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
    'tonal-opacity': 'css',
    /** The same while engaged or focused: `'24%'`. */
    'active-tonal-opacity': 'css',
    /** Colour of what is chosen: tags, marks, the tint of a row. Unset takes the role. */
    'accent-color': 'triplet',
    /** Colour of the error state. Unset takes the theme's `--error`. */
    'error-color': 'triplet',
    /** Colour of the success state. Unset takes the theme's `--success`. */
    'success-color': 'triplet',
    /**
     * Fill; the line of outlined and underlined. Prefer `color`: set here, it also hides the colour
     * of an error on the line.
     */
    'main-color': 'triplet',
    /** Text on the fill. */
    'on-main-color': 'triplet',
    /** Fill while engaged or focused. */
    'active-main-color': 'triplet',
    /** Text while engaged or focused. */
    'active-on-main-color': 'triplet',
    /** Opacity of the fill. */
    'main-color-opacity': 'number',
    /** Opacity of the text. */
    'on-main-color-opacity': 'number',
    /** Opacity of the fill while engaged or focused. */
    'active-main-color-opacity': 'number',
    /** Opacity of the text while engaged or focused. */
    'active-on-main-color-opacity': 'number'
} as const satisfies VarTable['names'];

/** The variables of the open list, for Select and List. */
export const listVars = {
    /** Height at which the open list scrolls. Never more than 70% of the screen's height. */
    'list-max-height': 'css',
    /** Room between the box and the list. */
    'list-gap': 'css',
    /** Corner of the list. A row has it less 4px. */
    'list-radius': 'css'
} as const satisfies VarTable['names'];

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-select',
    names: { ...boxVars, ...listVars }
} as const satisfies VarTable;
