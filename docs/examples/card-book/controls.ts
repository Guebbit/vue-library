import type { Controls } from '../types';

const coast = { src: '/art/panel-wall-coast.svg', alt: '' };

const moon = { src: '/art/panel-wall-moon.svg', alt: '' };

export default {
    UiCardBook: {
        initial: {
            title: 'Lantern Point',
            overline: 'Vol. 1',
            animate: 'hover',
            image: coast,
            vars: {
                'image-aspect-ratio': '0.67',
                padding: '14px',
                'spine-width': '36px',
                'overlay-opacity': 0.25
            }
        },
        vars: {
            tilt: '0deg 60deg',
            padding: '0px 40px',
            'image-aspect-ratio': '0.5 1.5',
            'spine-width': '15px 90px',
            'overlay-opacity': '0 1',
            'overlay-color': true,
            'on-overlay-color': true
        },
        samples: { image: { coast, moon }, spineImage: { coast, moon } },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
