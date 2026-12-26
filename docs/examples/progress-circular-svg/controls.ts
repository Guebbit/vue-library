import type { Controls } from '../types';

export default {
    UiProgressCircularSvg: {
        initial: { value: 60, label: 'Upload', vars: { size: '11rem' } },
        keeps: ['label'],
        vars: {
            size: '4rem 20rem',
            thickness: '0.5% 10%',
            'track-thickness': '0% 12%',
            duration: '0s 3s',
            'overlay-opacity': '0 1',
            'main-color': true,
            'on-main-color': true
        },
        samples: { image: { dog: { src: 'https://placedog.net/400/400', alt: '' } } }
    }
} satisfies Controls;
