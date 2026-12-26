import type { Controls } from '../types';

const harbour = { src: '/art/panel-bento-harbour.svg', alt: '' };

export default {
    UiCardEventLite: {
        initial: {
            date: '2030-08-14T19:00',
            title: 'Night sailing',
            image: harbour,
            animate: 'hover'
        },
        vars: {
            height: '100px 320px',
            padding: '8px 48px',
            'border-radius': '0px 40px',
            'border-width': '1px 12px',
            'main-color': true,
            'border-color': true
        },
        samples: { image: { Harbour: harbour, Moth: { src: '/art/card-foil-moth.svg', alt: '' } } },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
