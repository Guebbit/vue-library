import { UiButton } from '@guebbit/vue-ui';
import type { Controls } from '../types';

export default {
    UiHighlightBorder: {
        initial: { animate: 'hover' },
        samples: { as: { a: 'a', button: 'button', UiButton } },
        vars: {
            size: '1px 20px',
            duration: '0.1s 2s',
            'main-color': true,
            'active-main-color': true
        },
        skip: {
            to: 'It takes a route of your app. See [As a link](/components/highlight-line#as-a-link) of Highlight Line.'
        }
    }
} satisfies Controls;
