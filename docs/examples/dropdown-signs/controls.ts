import type { Controls } from '../types';

export default {
    UiDropdownSigns: {
        // Always there: every look is seen at once.
        initial: { inPage: true, color: 'primary' },
        vars: {
            swing: '0deg 12deg',
            link: '6px 32px',
            'hue-step': '-60 60',
            'item-padding': '4px 24px',
            'border-radius': '0px 24px',
            gap: '0px 24px',
            duration: '0.1s 1.5s',
            'main-color': true
        },
        skip: {
            id: 'It joins the list to its button. See "Open from your code" below.',
            open: 'The button opens it, once `inPage` is off. See "Open from your code" below.',
            as: 'A `div` or `nav` holds groups. See "Falling, and in groups" below.'
        }
    }
} satisfies Controls;
