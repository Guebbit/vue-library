import type { Controls } from '../types';

export default {
    UiAnimationScrollDownMouse: {
        initial: { animate: 'always', href: '#next-section', label: 'Scroll down' },
        vars: {
            size: '24px 120px',
            duration: '0.3s 5s',
            'main-color': true,
            'outline-color': true
        },
        skip: {
            to: 'It takes a route of your app. See [With a router](/components/animation-scroll-down-arrow#with-a-router) of Animation Scroll Down Arrow.'
        }
    }
} satisfies Controls;
