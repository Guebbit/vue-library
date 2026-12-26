import type { Controls } from '../types';

const grove = { src: '/art/panel-wall-grove.svg', alt: '' };

export default {
    UiCardImageHover: {
        initial: { height: '380px', image: grove, animate: 'hover' },
        vars: { duration: '0.1s 3s', 'border-radius': '0px 60px' },
        samples: {
            image: {
                Grove: grove,
                Field: { src: '/art/panel-wall-field.svg', alt: '' },
                Moon: { src: '/art/panel-wall-moon.svg', alt: '' }
            }
        }
    }
} satisfies Controls;
