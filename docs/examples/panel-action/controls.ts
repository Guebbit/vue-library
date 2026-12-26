import type { Controls } from '../types';

const golden = { src: '/art/panel-strips-golden.svg', alt: '' };

export default {
    UiPanelAction: {
        initial: {
            title: 'Sleep on the lake',
            text: 'Three wooden cabins on the water. The boat leaves at six and comes back at sunrise.',
            image: golden,
            overlay: 'gradient',
            placement: 'bottom'
        },
        vars: {
            'overlay-opacity': '0 1',
            padding: '8px 80px',
            'text-width': '20ch 100ch',
            'overlay-color': true,
            'on-overlay-color': true
        },
        samples: {
            image: {
                'Golden hour': golden,
                Coast: { src: '/art/panel-wall-coast.svg', alt: '' }
            }
        }
    }
} satisfies Controls;
