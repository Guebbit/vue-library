import type { Controls } from '../types';

export default {
    UiButtonIconFocus: {
        initial: { animate: 'hover' },
        vars: {
            padding: '4px 20px',
            'outlined-border-width': '1px 8px',
            duration: '0.1s 2s',
            'main-color': true
        },
        skip: { to: 'It takes a route of your app. See [Link](/components/button#link) of Button.' }
    }
} satisfies Controls;
