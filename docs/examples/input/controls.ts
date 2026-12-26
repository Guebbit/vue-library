import type { Controls } from '../types';

/** The variables with a slider or a colour field, on both components. */
const VARS = {
    padding: '4px 20px',
    'border-radius': '0px 32px',
    'outlined-border-width': '1px 6px',
    'line-depth': '0% 50%',
    'tonal-opacity': '4% 40%',
    'main-color': true
} as const;

/** Why a modifier has no control. */
const SKIP = { modelModifiers: 'Written as v-model.trim or v-model.lazy. See "Values" below.' };

export default {
    UiInput: {
        initial: { label: 'Email', variant: 'outlined', animate: 'hover' },
        vars: VARS,
        samples: {
            type: {
                text: 'text',
                email: 'email',
                password: 'password',
                search: 'search',
                tel: 'tel',
                url: 'url',
                date: 'date',
                'datetime-local': 'datetime-local',
                month: 'month',
                week: 'week',
                time: 'time',
                color: 'color'
            },
            modelValue: { text: 'ines@example.com', empty: '' }
        },
        skip: {
            ...SKIP,
            // The printed `ref` would keep the type of a text.
            'type=number': 'Its value is a number, not a text. See "Values" below.'
        }
    },
    UiInputTextarea: {
        initial: { label: 'Message', variant: 'outlined', animate: 'hover' },
        vars: { ...VARS, 'textarea-rows': '1 8', 'textarea-max-rows': '4 20' },
        skip: SKIP
    }
} satisfies Controls;
