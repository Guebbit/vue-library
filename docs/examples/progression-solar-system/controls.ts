import type { Controls } from '../types';

export default {
    UiProgressionSolarSystem: {
        initial: { label: 'Loading' },
        vars: {
            size: '60px 300px',
            duration: '0.3s 8s',
            'main-color': true,
            'satellite-color': true
        }
    }
} satisfies Controls;
