import type { Controls } from '../types';

const vars = {
    'min-width': '4em 12em',
    padding: '4px 48px',
    'rounded-border-radius': '0px 80px',
    'main-color': true
} as const;

const border = {
    'left, always': { side: 'left', when: 'always' },
    'top and bottom, on hover': [
        { side: 'top', when: 'hover' },
        { side: 'bottom', when: 'hover' }
    ]
};

export default {
    UiCardCountdown: {
        initial: { label: 'Time to 2100', until: '2100-01-01', animate: 'hover' },
        vars,
        samples: {
            until: { 'The year 2100': '2100-01-01', 'A day long past': '2000-01-01' },
            units: { 'Without seconds': ['days', 'hours', 'minutes'], 'Days alone': ['days'] },
            labels: {
                Italian: { days: 'Giorni', hours: 'Ore', minutes: 'Minuti', seconds: 'Secondi' }
            },
            border
        },
        keeps: ['label']
    },
    UiCardCountdownUnit: {
        initial: { unit: 'hours', value: 10, animate: 'hover' },
        vars,
        samples: { border }
    }
} satisfies Controls;
