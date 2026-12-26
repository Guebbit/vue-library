import type { Controls } from '../types';

export default {
    UiHighlightBelt: {
        initial: { bend: 'bottom' },
        vars: {
            size: '1.5em 5em',
            'border-width': '6px 40px',
            angle: '6px 40px',
            'main-color': true,
            'on-main-color': true,
            'fold-color': true
        }
    }
} satisfies Controls;
