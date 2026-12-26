import type { Controls } from '../types';

export default {
    UiAnimationRaindropConcentric: {
        initial: { animate: 'always' },
        vars: {
            size: '10px 150px',
            'border-size': '0.01em 0.3em',
            duration: '1s 30s',
            'main-color': true,
            'active-main-color': true
        }
    }
} satisfies Controls;
