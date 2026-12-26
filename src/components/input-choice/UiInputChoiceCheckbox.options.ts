/**
 * @module
 * What each option of `UiInputChoiceCheckbox` writes, and the rows and variables the whole family
 * shares: the other files of this folder take them from here.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** The looks of all six with a css-ui root. `md` is what unset looks like. */
export const lookOptions = {
    size: { xs: 'input-xs', sm: 'input-sm', md: null, lg: 'input-lg', xl: 'input-xl' },
    status: { error: 'input-error', success: 'input-success' },
    animate: { hover: animateClasses.hover },
    readonly: { true: 'input-readonly' }
} as const satisfies OptionTable;

/** The looks of the four labels around one control. */
export const labelOptions = {
    ...lookOptions,
    variant: { tonal: 'input-choice-tonal' }
} as const satisfies OptionTable;

/** The variables of all six. */
export const lookVars = {
    /**
     * Colour of the lines before the choice. Unset takes the theme's border colour, else the page's
     * text colour at 60%.
     */
    'border-color': 'triplet',
    /** Colour of the lines when ticked or engaged. Unset takes `border-color`, else the fill a tone deeper. */
    'active-border-color': 'triplet',
    /** Time of the mark, the thumb and the gliding shape. */
    duration: 'css',
    /** Colour of what is ticked. Prefer `color`. */
    'main-color': 'triplet',
    /** Colour of the error state. Unset takes the theme's `--error`. */
    'error-color': 'triplet',
    /** Colour of the success state. Unset takes the theme's `--success`. */
    'success-color': 'triplet',
    /** Least height of what reacts: `24px`, and `44px` for a finger from the medium size up. */
    target: 'css'
} as const satisfies VarTable['names'];

/** The variables of the four labels. */
export const boxVars = {
    ...lookVars,
    /** Side of the box, height of a switch. */
    size: 'css',
    /**
     * Line of the box and of the track; a card takes half of it, a chosen card all. With a unit:
     * `0px` for none, then add `variant="tonal"`.
     */
    'border-width': 'css',
    /** Step of the distances: beside the mark, and inside a card. */
    padding: 'css',
    /** Colour of the mark on the fill. */
    'on-main-color': 'triplet',
    /** Colour of what is ticked while engaged. */
    'active-main-color': 'triplet',
    /** Colour of the mark while engaged. */
    'active-on-main-color': 'triplet',
    /**
     * Colour of the mark before the choice. With it the mark is seen before the tick, and a switch
     * colours its thumb. Not in the error state.
     */
    'mark-color': 'triplet',
    /** Size of the mark, a number: `1` is css-ui's. */
    'mark-size': 'number',
    /** Size of the mark when ticked. Unset takes `mark-size`. */
    'active-mark-size': 'number'
} as const satisfies VarTable['names'];

/** The drawing, for all but Radio, which keeps its point, and Segmented. */
export const markVars = {
    /**
     * The drawing of the mark as a mask, `url(heart.svg)`, black where it is drawn. On a thumb: the
     * drawing that lies on it. In a rating: the empty star.
     */
    'mark-icon': 'css',
    /** The drawing when ticked. In a rating: the full star. Unset takes `mark-icon`. */
    'active-mark-icon': 'css'
} as const satisfies VarTable['names'];

/** Every look css-ui draws for a checkbox. */
export const options = {
    ...labelOptions,
    reverse: { true: 'input-choice-reverse' },
    indeterminate: { true: 'input-choice-mixed' }
} as const satisfies OptionTable;

/** The label around the control, and the second line. */
export const parts = {
    root: 'input-choice',
    note: 'input-choice-text'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-choice',
    names: {
        ...boxVars,
        ...markVars,
        /** Corner of the box, at most a quarter of its side. */
        'border-radius': 'css'
    }
} as const satisfies VarTable;
