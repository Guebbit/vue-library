import type { Controls } from '../types';

/** The variables with a slider or a colour field that all six with a css-ui root have. */
const LOOK_VARS = {
    duration: '0.1s 2s',
    target: '24px 48px',
    'border-color': true,
    'active-border-color': true,
    'main-color': true
} as const;

/** What the four labels add. */
const BOX_VARS = {
    ...LOOK_VARS,
    size: '0.9em 2em',
    'border-width': '0px 6px',
    padding: '4px 16px',
    'mark-size': '0.4 1.6',
    'active-mark-size': '0.4 1.6',
    'mark-color': true,
    'on-main-color': true
} as const;

const RADIUS = { 'border-radius': '0px 24px' } as const;

/** Values for a box and for a card, and what one is worth in such a list: of the same type. */
const TICKS = { yes: true, no: false, 'a list': ['offers', 'tips'] };

const WORTH = { offers: 'offers', tips: 'tips' };

/** The options a group starts with. The control finds it by itself, so it is the same object. */
const PLAIN = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' },
    { value: 'any', label: 'No wish' }
];

const ONE_DISABLED = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' },
    { value: 'any', label: 'No wish', disabled: true }
];

const NOTES = [
    { value: 'window', label: 'Window', note: 'With a view of the sea.' },
    { value: 'aisle', label: 'Aisle', note: 'More room for your legs.' }
];

/** Why no group has a control for `form`. */
const SKIP_FORM = {
    form: 'For a control outside its form, by the id of that one. Inside it needs none: see "In a form" below.'
};

export default {
    UiInputChoiceCheckbox: {
        initial: { label: 'Offers', modelValue: true, animate: 'hover' },
        vars: { ...BOX_VARS, ...RADIUS },
        samples: { value: WORTH, modelValue: TICKS }
    },
    UiInputChoiceRadio: {
        initial: { value: 'window', label: 'Window', animate: 'hover' },
        vars: BOX_VARS,
        samples: { value: { window: 'window', one: 1 } },
        skip: { modelValue: 'The group around it holds the value. See "Values" below.' }
    },
    UiInputChoiceRadioGroup: {
        initial: { label: 'Seat', options: PLAIN, modelValue: 'window', animate: 'hover' },
        samples: {
            options: { plain: PLAIN, notes: NOTES, 'one disabled': ONE_DISABLED },
            modelValue: { window: 'window', aisle: 'aisle', none: null }
        },
        skip: SKIP_FORM
    },
    UiInputChoiceSwitch: {
        initial: { label: 'Quiet coach', animate: 'hover' },
        vars: { ...BOX_VARS, 'switch-width': '2em 4em' }
    },
    UiInputChoiceCard: {
        initial: {
            label: 'Breakfast',
            note: 'Served from 7 to 10 in the garden room.',
            meta: '€ 12',
            modelValue: true,
            animate: 'hover'
        },
        vars: { ...BOX_VARS, ...RADIUS },
        samples: {
            value: WORTH,
            modelValue: TICKS
        },
        skip: { type: 'As a radio it needs others beside it. See "Values" below.' }
    },
    UiInputChoiceSegmented: {
        initial: { label: 'Seat', options: PLAIN, modelValue: 'window', animate: 'hover' },
        vars: {
            ...LOOK_VARS,
            ...RADIUS,
            'border-width': '0px 6px',
            padding: '4px 16px',
            'on-main-color': true
        },
        samples: {
            options: { plain: PLAIN, 'one disabled': ONE_DISABLED },
            multiple: { no: false, yes: true },
            modelValue: { window: 'window', 'a list': ['window', 'aisle'], none: null }
        },
        skip: SKIP_FORM
    },
    UiInputChoiceRating: {
        initial: { label: 'Your rating', modelValue: 4, animate: 'hover' },
        vars: { ...LOOK_VARS, 'star-size': '1em 3em', 'active-main-color': true },
        samples: {
            modelValue: { four: 4, two: 2, none: null },
            itemLabel: {
                stars: (value: number) => (value === 1 ? '1 star' : `${value} stars`),
                hearts: (value: number) => (value === 1 ? '1 heart' : `${value} hearts`)
            }
        },
        skip: SKIP_FORM
    }
} satisfies Controls;
