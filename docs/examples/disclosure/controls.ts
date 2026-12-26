import type { Controls } from '../types';

export default {
    UiDisclosure: {
        initial: { label: 'What is in the price?', animate: ['hover'] },
        vars: {
            padding: '4px 32px',
            duration: '0.1s 2s',
            'border-radius': '0px 24px',
            'sign-turn': '0deg 360deg',
            'main-color': true
        }
    },
    UiDisclosureGroup: {
        initial: { animate: ['hover'] },
        vars: { 'border-radius': '0px 24px' },
        skip: {
            name: 'Nothing to see: it only joins the rows for the browser. See "Groups" below.'
        }
    }
} satisfies Controls;
