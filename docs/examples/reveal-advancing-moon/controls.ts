import type { Controls } from '../types';

/** The same object as start value and as sample: the control then shows its name. */
const moon = {
    src: '/art/reveal-advancing-moon-moon.svg',
    alt: 'The full moon',
    width: 180,
    height: 180
};

export default {
    UiRevealAdvancingMoon: {
        initial: { image: moon, vars: { duration: '0.2s' } },
        vars: { duration: '0.05s 1.5s', 'duration-return': '0.05s 1.5s' },
        samples: {
            image: {
                moon,
                koi: {
                    src: '/art/card-foil-koi.svg',
                    alt: 'Two koi in a pond',
                    width: 160,
                    height: 120
                }
            },
            start: {
                'from the right': { 'slide-x': '60%' },
                'from below': { 'slide-x': '0', 'slide-y': '60%' },
                'in place': { 'slide-x': '0' },
                'far and unseen': { scale: 0.2, blur: '40px', opacity: 0 }
            },
            end: { bigger: { scale: 1.25 }, 'to the right': { 'slide-x': '60%' } }
        },
        skip: {
            to: 'It takes a route of your app. See "As a link" below.',
            swap: 'It needs two elements in the slot. See "Paths" below.',
            as: 'It is for slot content only. See "Triggers" below.'
        }
    }
} satisfies Controls;
