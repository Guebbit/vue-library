import type { Controls } from '../types';

export default {
    UiButtonExpressive: {
        initial: { variant: 'outlined', effect: 'popup-fill', animate: 'hover' },
        vars: {
            'elevation-height': '0px 24px',
            padding: '4px 24px',
            duration: '0.1s 2s',
            'main-color': true
        },
        apart: [
            ['size=xs', 'effect'],
            ['pushDown', 'effect']
        ],
        skip: {
            to: 'It takes a route of your app. See [Link](/components/button#link) of Button.',
            iconOnly: 'This button has words. See "Popup" below.'
        }
    }
} satisfies Controls;
