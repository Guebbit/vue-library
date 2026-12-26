import type { Controls } from '../types';

export default {
    UiDropdown: {
        vars: {
            'item-padding': '4px 20px',
            padding: '0px 16px',
            'border-radius': '0px 24px',
            gap: '0px 24px',
            duration: '0.1s 2s',
            'main-color': true
        },
        skip: {
            id: 'It joins the list to its button. See "Open from your code" below.',
            open: 'The button opens it. See "Open from your code" below.',
            as: 'A `div` or `nav` holds groups. See "Groups" below.'
        }
    },
    UiDropdownItem: {
        initial: { note: 'F2' },
        skip: {
            to: 'It takes a route of your app. See "Links" below.',
            keepOpen: 'This list is always there. See "Open from your code" below.'
        }
    },
    UiDropdownGroup: { initial: { title: 'Nadia Brandt' } }
} satisfies Controls;
