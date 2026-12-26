import type { Controls } from '../types';

const lake = [
    { src: '/art/card-diorama-lake-1-sky.svg', alt: '' },
    { src: '/art/card-diorama-lake-2-peaks.svg', alt: '' },
    { src: '/art/card-diorama-lake-3-water.svg', alt: '' },
    { src: '/art/card-diorama-lake-4-shore.svg', alt: '' }
];

const city = [
    { src: '/art/card-diorama-city-1-sky.svg', alt: '' },
    { src: '/art/card-diorama-city-2-far.svg', alt: '' },
    { src: '/art/card-diorama-city-3-mid.svg', alt: '' },
    { src: '/art/card-diorama-city-4-roofs.svg', alt: '' }
];

const shore = [
    { src: '/art/card-diorama-lake-1-sky.svg', alt: '', depth: 4 },
    { src: '/art/card-diorama-lake-4-shore.svg', alt: '' }
];

export default {
    UiCardDiorama: {
        initial: {
            layers: lake,
            overline: 'Northern lakes · 4 nights',
            title: 'Lake Orvelle at dusk',
            animate: 'hover'
        },
        vars: {
            turn: '0deg 24deg',
            'depth-step': '0cqi 12cqi',
            duration: '0.2s 2s',
            'overlay-opacity': '0.7 1',
            'main-color': true
        },
        samples: { layers: { Lake: lake, City: city, 'Two layers': shore } },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
