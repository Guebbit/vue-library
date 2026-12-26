import type { Controls } from '../types';

const moth = { src: '/art/card-foil-moth.svg', alt: 'A pale green moth before a full moon' };

const koi = { src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' };

const planet = { src: '/art/card-foil-planet.svg', alt: 'A ringed planet in a violet sky' };

const fern = { src: '/art/card-foil-fern.svg', alt: 'Three fern leaves in morning light' };

const threeFacts = [
    { label: 'Wingspan', value: '11 cm' },
    { label: 'Element', value: 'Air' },
    { label: 'Season', value: 'Spring' }
];

export default {
    UiCardFoil: {
        initial: {
            number: 'No. 014',
            rarity: 'Rare',
            title: 'Lunar Moth',
            text: 'Flies only on the three nights around a full moon.',
            details: threeFacts,
            image: moth,
            animate: 'hover'
        },
        vars: {
            tilt: '0deg 20deg',
            'foil-opacity': '0 1',
            duration: '0.2s 2s',
            'emblem-size': '32px 72px',
            'metal-color': true
        },
        samples: {
            image: { Moth: moth, Koi: koi, Planet: planet, Fern: fern },
            details: {
                'Three facts': threeFacts,
                'Two facts': [
                    { label: 'Rings', value: '9' },
                    { label: 'Moons', value: '2' }
                ]
            }
        },
        skip: {
            to: 'It takes a route of your app, and draws the same link as `href`. See "Links" below.'
        }
    }
} satisfies Controls;
