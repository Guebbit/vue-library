import type { Controls } from '../types';

export default {
    UiDialogEnvelope: {
        initial: {
            title: 'Supper under the lanterns',
            seal: 'M',
            formScope: 'all',
            closedby: 'any'
        },
        samples: {
            image: {
                Lanterns: {
                    src: '/art/dialog-envelope-lanterns.svg',
                    alt: 'Lanterns over a long table'
                },
                Balloons: { src: '/art/dialog-envelope-balloons.svg', alt: 'Three balloons' }
            }
        },
        vars: {
            width: '20em 48em',
            padding: '8px 40px',
            'border-width': '0px 16px',
            'border-radius': '0px 24px',
            duration: '0.1s 1s',
            'overlay-opacity': '0 1',
            'main-color': true,
            'seal-color': true,
            'overlay-color': true
        },
        skip: {
            open: 'The envelope opens it. See "Open from your code" below.',
            contentAttrs: 'Attributes of one element. See "Good to know" below.'
        }
    },
    UiDialogEnvelopeOpener: {
        initial: { seal: 'M', animate: 'hover' },
        vars: {
            'opener-width': '10em 28em',
            'border-radius': '0px 24px',
            duration: '0.1s 2s',
            'main-color': true,
            'on-main-color': true,
            'seal-color': true,
            'on-seal-color': true
        }
    }
} satisfies Controls;
