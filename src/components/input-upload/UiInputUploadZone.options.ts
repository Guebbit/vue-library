/**
 * @module
 * What each option of `UiInputUploadZone` writes, the classes of its parts, and the css-ui variables it
 * offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { controlOptions, controlVars } from './UiInputUpload.options.ts';

/** Every look css-ui draws for a drop zone. */
export const options = {
    ...controlOptions,
    shape: { rounded: 'input-rounded' }
} as const satisfies OptionTable;

/** The box, and what stands in it beside the input. */
export const parts = {
    root: 'input-upload',
    zone: 'input-upload-zone',
    icon: 'input-upload-icon',
    text: 'input-upload-text',
    browse: 'input-upload-browse',
    hint: 'input-upload-hint'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-upload',
    names: {
        ...controlVars.names,
        /** Room around the icon and the texts. */
        'zone-padding': 'css',
        /** Corner radius. Wins over `shape`. */
        'zone-border-radius': 'css',
        /** Length of a dash of the line. */
        dash: 'css',
        /** Gap between two dashes. */
        'dash-gap': 'css',
        /** Time a dash takes to reach the next one while a file is held over the zone. */
        'march-duration': 'css'
    }
} as const satisfies VarTable;
