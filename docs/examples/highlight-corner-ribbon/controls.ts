import type { Controls } from '../types';

export default {
    UiHighlightCornerRibbon: {
        initial: { corner: 'top-right' },
        vars: {
            size: '80px 180px',
            'main-color': true,
            'on-main-color': true,
            'fold-color': true
        }
    }
} satisfies Controls;
