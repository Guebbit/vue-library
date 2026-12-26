/**
 * @module
 * What each option of `UiInputChoiceRating` writes, and the class of a star.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { lookOptions, lookVars, markVars } from './UiInputChoiceCheckbox.options.ts';

/** Every look css-ui draws for a rating. */
export const options = {
    ...lookOptions
} as const satisfies OptionTable;

/** The row, and one label in it. */
export const parts = {
    root: 'input-choice input-choice-rating',
    star: 'input-choice-star'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-choice',
    names: {
        ...lookVars,
        ...markVars,
        /** Colour of the stars a click would give. */
        'active-main-color': 'triplet',
        /** Side of one star. */
        'star-size': 'css'
    }
} as const satisfies VarTable;
