import type { Controls } from '../types';

export default {
    UiCardCalendar: {
        initial: { date: '2030-08-14T19:00', showTime: true, animate: 'hover' },
        vars: {
            'border-radius': '0px 60px',
            padding: '0.2em 1.5em',
            'body-color': true,
            'clip-color': true
        },
        skip: { to: 'It takes a route of your app. See "Links" below.' }
    }
} satisfies Controls;
