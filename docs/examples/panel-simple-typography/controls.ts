import type { Controls } from '../types';

const text = 'Wind, lamp oil, passing ships.';

export default {
    UiPanelSimpleTypography: {
        initial: { animate: 'hover', overline: 'Field notes', title: 'A quiet week', text },
        vars: {
            'max-width': '24ch 80ch',
            duration: '0.1s 2s',
            padding: '0px 40px',
            'category-color': true,
            'active-category-color': true,
            'title-color': true,
            'active-title-color': true
        },
        samples: {
            text: {
                'One paragraph': text,
                'Two paragraphs': [text, 'Then nothing passes, and the water changes colour.']
            }
        },
        skip: { to: 'It takes a route of your app. See "Link" below.' }
    }
} satisfies Controls;
