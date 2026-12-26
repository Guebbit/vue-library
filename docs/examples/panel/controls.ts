import type { Controls } from '../types';

const dusk = { src: '/art/panel-strips-dusk.svg', alt: '' };

export default {
    UiPanel: {
        initial: {
            image: dusk,
            overlay: true,
            placement: 'center',
            vars: { padding: '24px' }
        },
        vars: {
            'overlay-opacity': '0 1',
            padding: '0px 80px',
            'aspect-ratio': '30% 100%',
            'overlay-color': true,
            'on-overlay-color': true
        },
        samples: {
            image: { Dusk: dusk, Noon: { src: '/art/panel-strips-noon.svg', alt: '' } },
            iframe: {
                Harbour: { src: '/art/panel-bento-harbour.svg', title: 'A harbour at night' }
            }
        }
    }
} satisfies Controls;
