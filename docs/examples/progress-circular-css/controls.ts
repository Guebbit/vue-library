import type { Controls } from '../types';

export default {
    UiProgressCircularCss: {
        initial: { value: 60, label: 'Upload' },
        keeps: ['label'],
        vars: {
            size: '1.5rem 12rem',
            thickness: '1% 50%',
            duration: '0s 3s',
            'turn-duration': '0.3s 4s',
            'main-color': true,
            'active-main-color': true
        },
        samples: { value: { '60': 60, '100': 100, unknown: null } }
    }
} satisfies Controls;
