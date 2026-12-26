import type { Controls } from '../types';

const harbour = { src: '/art/panel-bento-harbour.svg', alt: '' };

export default {
    UiPanelBento: {
        initial: { animate: 'hover' },
        vars: {
            gap: '0px 40px',
            'border-radius': '0px 48px',
            duration: '0.2s 4s',
            'main-color': true
        },
        skip: { as: 'It needs tiles with `as="li"`. See "As a list" below.' }
    },
    UiPanelBentoTile: {
        initial: {
            overline: 'Travel',
            title: 'One plan for the trip',
            text: 'Tickets, rooms and maps in the same place.',
            image: harbour
        },
        samples: {
            image: { Harbour: harbour, Dunes: { src: '/art/panel-bento-dunes.svg', alt: '' } }
        },
        skip: {
            to: 'It needs a router. See "Links" below.',
            as: 'It needs a list around it. See "As a list" below.'
        }
    },
    UiPanelBentoScene: { initial: { kind: 'bars' } }
} satisfies Controls;
