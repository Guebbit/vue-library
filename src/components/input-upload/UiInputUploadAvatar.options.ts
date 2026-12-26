/**
 * @module
 * What each option of `UiInputUploadAvatar` writes, the classes of its parts, and the css-ui variables it
 * offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { controlOptions, controlVars } from './UiInputUpload.options.ts';

/** Every look css-ui draws for a picture. */
export const options = {
    ...controlOptions,
    shape: { rounded: 'input-rounded' }
} as const satisfies OptionTable;

/** The box, and what stands in it beside the input. */
export const parts = {
    root: 'input-upload',
    avatar: 'input-upload-avatar',
    icon: 'input-upload-icon',
    initials: 'input-upload-text',
    edit: 'input-upload-edit'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-upload',
    names: {
        ...controlVars.names,
        /** Width and height. */
        'avatar-size': 'css',
        /** Between the line and the picture. */
        'avatar-gap': 'css',
        /** Corner radius. Wins over `shape`. */
        'border-radius': 'css',
        /** Width of the edge of a filled or tonal one. */
        'border-width': 'css'
    }
} as const satisfies VarTable;
