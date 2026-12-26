import type { Controls } from '../types';

const golden = { src: '/art/panel-strips-golden.svg', alt: '' };

export default {
    UiCardImageSlash: {
        initial: {
            title: 'Mirror Lake',
            subtitle: 'Two hours on foot',
            image: golden,
            animate: 'hover'
        },
        vars: {
            height: '240px 640px',
            padding: '8px 64px',
            'border-radius': '0px 60px',
            'main-color': true,
            'on-main-color': true
        },
        samples: {
            image: { 'golden hour': golden, coast: { src: '/art/panel-wall-coast.svg', alt: '' } },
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
