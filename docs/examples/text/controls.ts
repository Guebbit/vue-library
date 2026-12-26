import type { Controls } from '../types';

export default {
    UiText: {
        initial: { animate: 'hover' },
        vars: {
            'active-rotate': '0deg 360deg',
            'active-scale': '0.5 2.5',
            gap: '0em 2em',
            'main-color': true
        },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
