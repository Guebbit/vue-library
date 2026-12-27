import type { Controls } from '../types';

export default {
    UiPopover: {
        initial: { title: 'Arrives Thursday' },
        vars: {
            padding: '8px 32px',
            'arrow-size': '0px 20px',
            'border-radius': '0px 24px',
            gap: '0px 24px',
            'max-width': '12em 30em',
            duration: '0.1s 2s',
            'main-color': true,
            'on-main-color': true
        },
        skip: {
            id: 'It joins the box to its button. See "Open from your code" below.',
            contentAttrs: 'Attributes of one element. See "Keyboard and screen readers" below.'
        }
    }
} satisfies Controls;
