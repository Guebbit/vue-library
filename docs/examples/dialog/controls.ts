import type { Controls } from '../types';

export default {
    UiDialog: {
        initial: { title: 'Your trip is booked', formScope: 'actions', closedby: 'any' },
        vars: {
            width: '16em 48em',
            padding: '8px 40px',
            'border-width': '0px 12px',
            duration: '0.1s 2s',
            'overlay-opacity': '0 1',
            'main-color': true,
            'overlay-color': true
        },
        skip: {
            open: 'The button opens it. See "Open from your code" below.',
            contentAttrs: 'Attributes of one element: see the drawer in "Places" below.'
        }
    }
} satisfies Controls;
