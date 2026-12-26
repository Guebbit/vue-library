import type { Controls } from '../types';

export default {
    UiButtonCyberpunk: {
        initial: { animate: 'hover', flickerText: 'no signal' },
        vars: {
            duration: '0.2s 3s',
            cut: '0px 48px',
            'strip-width': '0px 24px',
            'main-color': true,
            'on-main-color': true,
            'border-color': true
        },
        skip: { to: 'It takes a route of your app. See [Link](/components/button#link) of Button.' }
    }
} satisfies Controls;
