import type { Controls } from '../types';

export default {
    UiField: {
        initial: { label: 'Email', hint: 'We send the tickets here.' },
        vars: {
            gap: '0px 20px',
            'label-size': '0.6em 1.2em',
            'label-weight': '300 800',
            'message-size': '0.7em 1.1em',
            'label-width': '5em 16em',
            'float-inset': '4px 48px',
            'float-scale': '1 1.6',
            'float-top': '0px 24px',
            'float-color': true,
            'error-color': true,
            duration: '0s 1s'
        }
    }
} satisfies Controls;
