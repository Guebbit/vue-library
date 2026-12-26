import type { Controls } from '../types';

export default {
    UiAnimationRotatingSquares: {
        initial: { label: 'Loading' },
        vars: {
            size: '24px 260px',
            'border-width': '2px 40px',
            'border-radius': '0px 130px',
            duration: '0.5s 8s',
            'main-color': true,
            'main-background': true
        }
    }
} satisfies Controls;
