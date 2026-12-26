import type { Controls } from '../types';

export default {
    UiFixture: {
        vars: {
            padding: '4px 20px',
            'border-radius': '0px 32px',
            duration: '0.1s 2s',
            'tonal-opacity': '0% 60%',
            'scale-x': '1 5',
            'main-color': true,
            'on-main-color': true
        },
        skip: { to: 'It takes a route of your app. See "Behaviour only Vue has" below.' }
    }
} satisfies Controls;
