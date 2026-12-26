/**
 * @module
 * What the state of a row of `UiInputUploadList` writes, the classes of its parts, and the css-ui
 * variables it offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Both rows are the state of one item, not props of the list. */
export const options = {
    itemStatus: {
        waiting: 'loading',
        uploading: 'loading',
        done: 'input-success',
        error: 'input-error'
    },
    itemDisabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The list, a row, and what stands in it. */
export const parts = {
    root: 'input-upload-list',
    item: 'input-upload-file',
    thumb: 'input-upload-thumb',
    name: 'input-upload-name',
    meta: 'input-upload-meta',
    progress: 'input-upload-progress',
    percent: 'input-upload-percent',
    actions: 'input-upload-actions',
    button: 'input-button',
    remove: 'input-upload-remove',
    retry: 'input-upload-retry'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'input-upload',
    names: {
        /** Between two rows. */
        'list-gap': 'css',
        /** Picture or badge of a row. */
        'thumb-size': 'css',
        /** Height of the bar. */
        'progress-height': 'css',
        /** Corner radius of a row. */
        'border-radius': 'css',
        /** Line of a row, 1px at least. */
        'border-width': 'css',
        /** Time of every change. */
        duration: 'css',
        /** The role: bar and badge. Prefer `color`. */
        'main-color': 'triplet',
        /** How far the bar moves from the role colour toward the text colour, a percentage. */
        'line-depth': 'css',
        /** Share of the role colour in the badge, a percentage. */
        'tonal-opacity': 'css',
        /** Colour of a failed row. Unset takes the theme's `--error`. */
        'error-color': 'triplet',
        /** Colour of the mark of a sent row. Unset takes the theme's `--success`. */
        'success-color': 'triplet'
    }
} as const satisfies VarTable;
