import { UiButton } from '@guebbit/vue-ui';
import type { Controls } from '../types';

export default {
    UiHighlightRollup: {
        initial: { kind: 'doors', animate: 'hover' },
        samples: { as: { a: 'a', button: 'button', UiButton } },
        vars: {
            duration: '0.1s 2s',
            skew: '-75deg -5deg',
            tilt: '-30deg 30deg',
            opacity: '0 1',
            rotation: '-90deg 90deg',
            'active-rotation': '-90deg 90deg',
            'main-color': true
        },
        skip: {
            to: 'It takes a route of your app. See [As a link](/components/highlight-line#as-a-link) of Highlight Line.'
        }
    }
} satisfies Controls;
