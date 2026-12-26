import type { Controls } from '../types';

export default {
    UiCard: {
        initial: { title: 'Across the lake', subtitle: 'Two hours, one sail', animate: 'hover' },
        vars: {
            padding: '8px 48px',
            'border-radius': '0px 40px',
            'border-width': '2px 20px',
            'overlay-opacity': '0 1',
            'main-color': true
        },
        samples: {
            image: { lake: { src: '/art/card-fan-lake.svg', alt: 'A sailing boat on a lake' } },
            background: { peak: { src: '/art/card-fan-peak.svg', alt: '' } },
            activeImage: { grove: { src: '/art/card-fan-grove.svg', alt: '' } },
            border: {
                left: { side: 'left', when: 'always' },
                'top and bottom': [
                    { side: 'top', when: 'always' },
                    { side: 'bottom', when: 'always' }
                ],
                'all on hover': { when: 'hover' }
            },
            contentAttrs: { centered: { style: 'text-align: center' } }
        },
        skip: {
            href: 'This card holds a button. See "Link" below.',
            to: 'It takes a route of your app. See "Link" below.'
        }
    }
} satisfies Controls;
