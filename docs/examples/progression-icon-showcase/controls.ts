import type { Controls } from '../types';

const LETTERS = ['A', 'B', 'C'];

export default {
    UiProgressionIconShowcase: {
        initial: { items: LETTERS, label: 'Loading' },
        samples: {
            items: {
                Letters: LETTERS,
                Pictures: [
                    { src: '/art/card-fan-lake.svg', alt: '' },
                    { src: '/art/card-fan-peak.svg', alt: '' },
                    { src: '/art/card-fan-dune.svg', alt: '' }
                ]
            }
        },
        vars: { size: '2em 12em', duration: '1s 12s', 'main-color': true, 'on-main-color': true }
    }
} satisfies Controls;
