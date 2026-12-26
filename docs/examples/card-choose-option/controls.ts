import type { ChoiceOption } from '@guebbit/vue-ui';
import type { Controls } from '../types';

const deliveries = [
    { value: 'standard', label: 'Standard', note: 'Friday, free' },
    { value: 'express', label: 'Express', note: 'Tomorrow, € 6' },
    { value: 'pick-up', label: 'Pick up', note: 'Today, in the shop' },
    { value: 'sunday', label: 'On a Sunday', disabled: true }
];

export default {
    UiCardChooseOption: {
        initial: {
            options: deliveries,
            title: 'How should it arrive?',
            subtitle: 'Order before six, prices with tax',
            modelValue: 'express',
            animate: 'hover'
        },
        vars: {
            'icon-size': '24px 80px',
            'selected-opacity': '0 0.6',
            'border-radius': '0px 40px',
            'main-color': true,
            'active-main-color': true
        },
        samples: {
            options: {
                Delivery: deliveries,
                'Two groups': [
                    { label: 'To your door', options: deliveries.slice(0, 2) },
                    { label: 'In the shop', options: deliveries.slice(2, 3) }
                ]
            },
            multiple: { no: false, yes: true },
            modelValue: {
                One: 'express',
                Two: ['standard', 'pick-up'],
                None: null
            },
            itemLabel: {
                'With the price': ({ label, note }: ChoiceOption) => `${label}, ${note}`
            },
            border: {
                left: { side: 'left', when: 'always' },
                'top and bottom': [
                    { side: 'top', when: 'always' },
                    { side: 'bottom', when: 'always' }
                ],
                'all on hover': { when: 'hover' }
            }
        }
    }
} satisfies Controls;
