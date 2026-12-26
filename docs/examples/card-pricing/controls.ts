import type { Controls } from '../types';

const features = ['25 people', 'Shared calendars'];

export default {
    UiCardPricing: {
        initial: {
            title: 'Team',
            price: 29,
            currency: 'EUR',
            period: '/ month',
            text: 'For a team that plans its week together.',
            features,
            animate: 'hover'
        },
        vars: {
            'price-size': '2em 5em',
            padding: '12px 40px',
            'border-radius': '0px 32px',
            'main-color': true
        },
        samples: {
            price: { '29': 29, '29.5': 29.5, '0': 0, 'Ask us': 'Ask us' },
            features: {
                'Two lines': features,
                'Five lines': [
                    '25 people',
                    'Shared calendars',
                    'A year of history',
                    'Single sign-on',
                    'Answers in a day'
                ]
            },
            border: {
                'All, always': { when: 'always' },
                'Left, always': { side: 'left', when: 'always' },
                'All, on hover': { when: 'hover' }
            }
        }
    },
    UiCardPricingGroup: {
        vars: { 'group-gap': '0px 60px', 'group-min': '10em 24em' }
    }
} satisfies Controls;
