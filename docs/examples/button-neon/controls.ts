import type { Controls } from '../types';

export default {
    UiButtonNeon: {
        initial: { animate: 'hover' },
        vars: {
            'animation-duration': '0.4s 6s',
            'active-animation-duration': '0.2s 3s',
            padding: '4px 20px',
            'main-color': true,
            'active-main-color': true
        },
        skip: {
            to: 'It takes a route of your app. See [Link](/components/button#link) of Button.',
            iconOnly: 'This button has words. See "More looks" below.'
        }
    }
} satisfies Controls;
