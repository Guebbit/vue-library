import type { Controls } from '../types';

export default {
    UiCardGlow: {
        initial: {
            animate: 'hover',
            overline: 'New',
            title: 'Live captions',
            subtitle: 'Every call, in forty languages'
        },
        vars: {
            lap: '2s 14s',
            'comet-size': '4em 20em',
            spill: '0px 120px',
            'main-color': true,
            'active-main-color': true
        },
        samples: {
            image: {
                orbit: {
                    src: '/art/card-glow-orbit.svg',
                    alt: 'A small planet and its two rings over a night sky'
                }
            }
        },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
