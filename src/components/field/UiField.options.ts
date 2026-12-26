/**
 * @module
 * What each option of `UiField` writes, the classes of its parts, and the css-ui variables it
 * offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every layout css-ui draws. `stacked` is what unset looks like. */
export const options = {
    layout: { stacked: null, horizontal: 'field-horizontal', floating: 'field-floating' },
    required: { true: 'field-required' }
} as const satisfies OptionTable;

/** The root, the label, the row of a group, and the lines under the control. */
export const parts = {
    root: 'field',
    label: 'field-label',
    group: 'field-group',
    hint: 'field-help',
    error: 'field-error',
    counter: 'field-counter'
} as const satisfies PartList;

/**
 * The class an app writes by hand around a control that cannot say `aria-invalid`. No prop writes
 * it: see `left-out.ts`.
 */
export const INVALID_BY_HAND = 'field-invalid';

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'field',
    names: {
        /** Distance between the label, the control and the line under it. */
        gap: 'css',
        /** Type size of the label, which is written in capitals. */
        'label-size': 'css',
        /** Weight of the label. */
        'label-weight': 'number',
        /** Type size of the hint, the error and the counter. */
        'message-size': 'css',
        /** `layout="horizontal"`: the widest the label's column gets. */
        'label-width': 'css',
        /** `layout="floating"`: how far inside the control the label rests. More with an icon. */
        'float-inset': 'css',
        /**
         * `layout="floating"`: how much larger the resting label is. Set it too when you change
         * `label-size`.
         */
        'float-scale': 'number',
        /** `layout="floating"`: how far down the label rests in a textarea. */
        'float-top': 'css',
        /** `layout="floating"`: colour of the resting label. */
        'float-color': 'color',
        /** `group`: `'row'`, or `'column'` for one control under the other. */
        'group-direction': 'css',
        /**
         * Colour of the error line and of the star. css-ui mixes it with the text colour, so that
         * it can be read.
         */
        'error-color': 'triplet',
        /** Time of the change between hint and error, and of the floating label. */
        duration: 'css'
    }
} as const satisfies VarTable;
