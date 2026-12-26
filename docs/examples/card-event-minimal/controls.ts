import type { Controls } from '../types';

export default {
    UiCardEventMinimal: {
        initial: { date: '2030-08-14T19:00', title: 'Night sailing', animate: 'hover' },
        vars: {
            padding: '0px 32px',
            'border-width': '0px 12px',
            'main-color': true,
            'border-color': true
        },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
