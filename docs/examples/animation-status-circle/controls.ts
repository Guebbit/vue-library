import type { Controls } from '../types';

export default {
    UiAnimationStatusCircle: {
        initial: { animate: 'always' },
        vars: { duration: '0.4s 5s', opacity: '0 1', 'main-color': true, 'active-main-color': true }
    }
} satisfies Controls;
