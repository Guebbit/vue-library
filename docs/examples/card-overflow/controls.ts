import type { Controls } from '../types';

const jellyfish = { src: '/art/card-overflow-jellyfish.svg', alt: '' };

const sea = { src: '/art/card-diorama-sea-1-water.svg', alt: '' };

export default {
    UiCardOverflow: {
        initial: { title: 'Deep Drift', image: jellyfish, background: sea, overlay: true },
        vars: {
            'overlay-opacity': '0 1',
            padding: '8px 64px',
            'border-radius': '0px 80px',
            'main-color': true
        },
        samples: {
            image: { jellyfish },
            background: { sea },
            border: {
                'left, always': { side: 'left', when: 'always' },
                'all, on hover': { when: 'hover' },
                'top and bottom': [
                    { side: 'top', when: 'always' },
                    { side: 'bottom', when: 'always' }
                ]
            }
        }
    }
} satisfies Controls;
