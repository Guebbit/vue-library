import { UiButton } from '@guebbit/vue-ui';
import type { Controls } from '../types';

export default {
    UiHighlightPopup: {
        initial: { motion: 'fill', animate: 'hover', as: 'button', outlined: true },
        samples: { as: { a: 'a', button: 'button', UiButton } },
        vars: {
            duration: '0.1s 2s',
            padding: '0px 32px',
            'border-width': '1px 12px',
            'main-color': true,
            'active-main-color': true
        },
        skip: {
            to: 'It takes a route of your app. See [As a link](/components/highlight-line#as-a-link) of Highlight Line.'
        }
    }
} satisfies Controls;
