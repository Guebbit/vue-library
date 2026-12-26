import type { Controls } from '../types';

export default {
    UiRevealSlashContainer: {
        initial: { animate: 'hover' },
        vars: {
            size: '10% 90%',
            'active-size': '10% 90%',
            degree: '-45deg 45deg',
            'active-degree': '-45deg 45deg',
            opacity: '0 1',
            duration: '0.1s 2s',
            'main-color': true,
            'active-main-color': true
        }
    }
} satisfies Controls;
