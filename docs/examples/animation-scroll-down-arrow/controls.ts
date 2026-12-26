import type { Controls } from '../types';

export default {
    UiAnimationScrollDownArrow: {
        initial: { href: '#next-section' },
        vars: {
            size: '1em 5em',
            'animation-duration': '0.5s 6s',
            'main-color': true,
            'active-main-color': true
        },
        skip: { to: 'It takes a route of your app. See "With a router" below.' }
    }
} satisfies Controls;
