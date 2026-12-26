import type { Controls } from '../types';

export default {
    UiBlockquote: {
        initial: { border: 'left', cite: 'Carl Sandburg' },
        vars: {
            padding: '0.5em 4em',
            'border-size': '1px 24px',
            'main-color': true,
            'active-main-color': true
        }
    }
} satisfies Controls;
