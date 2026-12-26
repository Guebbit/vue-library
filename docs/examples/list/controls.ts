import type { Controls } from '../types';

export default {
    UiList: {
        initial: { animate: ['hover', 'active'] },
        vars: {
            padding: '0em 1.5em',
            margin: '0em 1em',
            duration: '0.1s 2s',
            'border-radius': '0px 24px',
            'main-color': true
        }
    },
    UiListItem: {
        initial: { href: '#profile' },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
