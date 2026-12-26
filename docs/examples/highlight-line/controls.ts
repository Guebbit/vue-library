import { UiButton } from '@guebbit/vue-ui';
import type { Controls } from '../types';

export default {
    UiHighlightLine: {
        initial: { position: 'bottom', animate: 'hover' },
        samples: { as: { a: 'a', button: 'button', UiButton } },
        vars: {
            duration: '0.1s 2s',
            'active-size': '0.05em 1em',
            distance: '-1em 0.5em',
            'active-length': '10% 100%',
            'main-color': true
        },
        skip: { to: 'It takes a route of your app. See "As a link" below.' }
    }
} satisfies Controls;
