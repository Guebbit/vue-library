import type { Controls } from '../types';

const dune = {
    title: 'Amber Dunes',
    text: 'Three days on foot between the ridges, with a guide.',
    href: '#dune',
    image: { src: '/art/card-fan-dune.svg', alt: '', width: 400, height: 320 }
};

const peak = {
    title: 'Violet Pass',
    text: 'A night in the hut, the summit before sunrise.',
    href: '#peak',
    image: { src: '/art/card-fan-peak.svg', alt: '', width: 400, height: 320 }
};

const lake = {
    title: 'Still Lake',
    text: 'Row out at dawn. Bring a coat.',
    href: '#lake',
    image: { src: '/art/card-fan-lake.svg', alt: '', width: 400, height: 320 }
};

const grove = {
    title: 'Old Grove',
    text: 'An easy loop under the tallest firs of the valley.',
    href: '#grove',
    image: { src: '/art/card-fan-grove.svg', alt: '', width: 400, height: 320 }
};

const coast = {
    title: 'North Coast',
    text: 'Cliffs, a lighthouse and a long empty beach.',
    href: '#coast',
    image: { src: '/art/card-fan-coast.svg', alt: '', width: 400, height: 320 }
};

const field = {
    title: 'Rose Fields',
    text: 'Open in May only, when the whole hill is in flower.',
    href: '#field',
    image: { src: '/art/card-fan-field.svg', alt: '', width: 400, height: 320 }
};

const night = {
    title: 'City by Night',
    text: 'Roofs, late kitchens and the last tram home.',
    href: '#night',
    image: { src: '/art/card-fan-night.svg', alt: '', width: 400, height: 320 }
};

const five = [dune, peak, lake, grove, coast];

export default {
    UiCardFan: {
        initial: { items: five, label: 'Walks to pick' },
        vars: {
            angle: '-8deg 12deg',
            overlap: '0.2 0.75',
            rise: '0px 64px',
            'hue-step': '0 24',
            'main-color': true
        },
        samples: {
            items: {
                'Five walks': five,
                'Three, one up': [peak, { ...field, active: true }, night],
                Seven: [night, peak, field, dune, coast, lake, grove]
            }
        },
        skip: { itemKey: 'It takes a function. See "Good to know" below.' }
    },
    UiCardFanCard: {
        initial: {
            title: 'Violet Pass',
            text: 'A night in the hut, the summit before sunrise.',
            image: peak.image,
            href: '#peak'
        },
        samples: { image: { 'Violet Pass': peak.image, 'Still Lake': lake.image } },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
