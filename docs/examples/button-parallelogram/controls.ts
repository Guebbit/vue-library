import type { Controls } from '../types';

export default {
    UiButtonParallelogram: {
        initial: { animate: 'hover', ends: 'hover' },
        vars: {
            tilt: '-40deg 40deg',
            'active-tilt': '-40deg 40deg',
            padding: '0px 24px',
            'main-color-opacity': '0 1',
            'active-main-color-opacity': '0 1',
            'main-color': true,
            'active-main-color': true
        },
        skip: { to: 'It takes a route of your app. See [Link](/components/button#link) of Button.' }
    }
} satisfies Controls;
