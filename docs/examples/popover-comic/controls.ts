import type { Controls } from '../types';

export default {
    UiPopoverComic: {
        // Always there: every look is seen at once.
        initial: { inPage: true, placement: 'top', title: 'Meanwhile' },
        vars: {
            dots: '0px 24px',
            shadow: '0px 12px',
            edge: '8px 32px',
            'border-width': '2px 6px',
            'arrow-size': '0px 60px',
            gap: '0px 24px',
            'border-radius': '0px 48px',
            padding: '8px 32px',
            'max-width': '12em 30em',
            duration: '0.1s 2s',
            'main-color': true,
            'on-main-color': true,
            'active-main-color': true,
            'active-on-main-color': true
        },
        skip: {
            contentAttrs: 'Attributes of one element. See "Good to know" below.',
            id: 'It joins the balloon to its button. See "Open from your code" below.',
            open: 'The button opens it, once `inPage` is off. See "Open from your code" below.'
        }
    }
} satisfies Controls;
