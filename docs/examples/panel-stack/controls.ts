import type { Controls } from '../types';

const build = { src: '/art/panel-stack-build.svg', alt: '' };

export default {
    UiPanelStack: {
        initial: { numbered: true },
        vars: {
            step: '0px 40px',
            shrink: '0 0.1',
            dim: '0 0.4',
            gap: '0px 64px',
            'border-radius': '0px 64px',
            'main-color': true,
            'on-main-color': true
        },
        samples: {
            boxed: {
                'In a box': { label: 'Our process' },
                'Low box': { label: 'Our process', height: '20em' }
            }
        }
    },
    UiPanelStackSlab: {
        initial: {
            overline: 'Weeks 4 to 9',
            title: 'Built in the open',
            text: 'A working version every Friday, on your own phone. What you do not like on Friday is gone on Monday.',
            image: build
        },
        vars: { 'main-color': true, 'on-main-color': true },
        samples: {
            image: { Build: build, Listen: { src: '/art/panel-stack-listen.svg', alt: '' } }
        }
    }
} satisfies Controls;
