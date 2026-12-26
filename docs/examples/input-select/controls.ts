import type { Controls } from '../types';

/** The variables with a slider or a colour field that every one has. */
const LOOK_VARS = {
    padding: '4px 20px',
    'border-radius': '0px 32px',
    'accent-color': true
} as const;

const LIST_VARS = { 'list-max-height': '10em 26em', 'list-radius': '0px 20px' } as const;

const TAG_VARS = { 'tag-radius': '0px 12px' } as const;

/** The options they start with. The control finds them by itself, so it is the same object. */
const PLAIN = [
    { value: 'lisbon', label: 'Lisbon' },
    { value: 'bergen', label: 'Bergen' },
    { value: 'porto', label: 'Porto' }
];

const NOTES = [
    { value: 'lisbon', label: 'Lisbon', note: 'Tram 28 at the door' },
    { value: 'bergen', label: 'Bergen', note: 'The fish market' },
    { value: 'porto', label: 'Porto', note: 'Not this year', disabled: true }
];

const GROUPS = [
    { label: 'Portugal', options: [PLAIN[0], PLAIN[2]] },
    { label: 'Norway', options: [PLAIN[1]] }
];

const OPTIONS = { plain: PLAIN, notes: NOTES, groups: GROUPS };

/** One value, or a list for several. */
const VALUES = { lisbon: 'lisbon', 'a list': ['lisbon', 'porto'], none: null };

/** Why none has a control for `form`. */
const SKIP_FORM = {
    form: 'For a control outside its form, by the id of that one. Inside it needs none: see "In a form" below.'
};

export default {
    UiInputSelect: {
        initial: {
            label: 'City',
            placeholder: 'Choose a city',
            options: PLAIN,
            variant: 'outlined',
            animate: 'hover'
        },
        vars: { ...LOOK_VARS, ...LIST_VARS },
        samples: {
            options: OPTIONS,
            placeholder: { 'Choose a city': 'Choose a city' },
            modelValue: { lisbon: 'lisbon', none: null }
        }
    },
    UiInputSelectList: {
        initial: {
            label: 'Cities',
            options: PLAIN,
            multiple: true,
            name: 'city',
            variant: 'outlined',
            animate: 'hover'
        },
        vars: { ...LOOK_VARS, ...LIST_VARS, ...TAG_VARS },
        samples: {
            options: OPTIONS,
            multiple: { yes: true, no: false },
            modelValue: VALUES
        },
        skip: SKIP_FORM
    },
    UiInputSelectTags: {
        initial: { label: 'Add a city', variant: 'outlined', animate: 'hover' },
        vars: { ...LOOK_VARS, ...TAG_VARS },
        samples: {
            modelValue: { two: ['Lisbon', 'Porto'], none: [] },
            fixed: { first: ['Lisbon'] }
        },
        skip: {
            ...SKIP_FORM,
            tagError: 'A function: see the addresses in "Tags and chips" below.'
        }
    },
    UiInputSelectChips: {
        initial: { label: 'Cities', options: PLAIN },
        vars: LOOK_VARS,
        samples: {
            options: { plain: PLAIN },
            multiple: { yes: true, no: false },
            modelValue: VALUES
        },
        skip: SKIP_FORM
    }
} satisfies Controls;
