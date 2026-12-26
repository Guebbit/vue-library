import type { Controls } from '../types';

const orbit = { src: '/art/card-glow-orbit.svg', alt: '' };

export default {
    UiCardEventLong: {
        initial: {
            date: '2030-08-14T19:00',
            title: 'Night sailing',
            subtitle: 'Pier 4',
            image: orbit,
            animate: 'hover'
        },
        vars: {
            height: '140px 320px',
            padding: '8px 40px',
            'border-radius': '0px 40px',
            'date-color': true,
            'on-date-color': true
        },
        samples: { image: { Orbit: orbit, Dusk: { src: '/art/panel-strips-dusk.svg', alt: '' } } },
        skip: {
            href: 'This card holds buttons, and a link card may not. See "Links" below.',
            to: 'It takes a route of your app. See "Links" below.'
        }
    }
} satisfies Controls;
