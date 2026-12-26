import type { Controls } from '../types';

export default {
    UiTypographySpecialTitle: {
        initial: { headingLevel: 3, letters: 'outlined', line: true, animate: 'hover' },
        vars: {
            'padding-block': '0em 3em',
            'line-height': '0.02em 1em',
            'line-gap': '0em 8em',
            depth: '0em 0.4em',
            'gradient-angle': '0deg 360deg',
            'outline-width': '0.01em 0.1em',
            'overlay-opacity': '0 1',
            'main-color': true
        },
        samples: {
            src: {
                Coast: '/art/card-fan-coast.svg',
                'Golden hour': '/art/panel-strips-golden.svg',
                Moon: '/art/reveal-advancing-moon-moon.svg'
            }
        }
    },
    UiTypographySpecialTitlePart: {
        initial: { highlight: true }
    }
} satisfies Controls;
