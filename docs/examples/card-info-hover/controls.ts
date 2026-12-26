import type { Controls } from '../types';

const lake = { src: '/art/card-fan-lake.svg', alt: '' };

export default {
    UiCardInfoHover: {
        initial: {
            title: 'Sail',
            image: lake,
            animate: 'hover'
        },
        vars: {
            'icon-size': '32px 160px',
            duration: '0.1s 3s',
            'border-radius': '0px 80px',
            'main-color': true
        },
        samples: {
            image: {
                lake,
                peak: { src: '/art/card-fan-peak.svg', alt: '' }
            },
            border: {
                'all on hover': { when: 'hover' },
                left: { side: 'left', when: 'always' },
                'top and bottom': [
                    { side: 'top', when: 'always' },
                    { side: 'bottom', when: 'always' }
                ]
            }
        }
    }
} satisfies Controls;
