import type { Controls } from '../types';

export default {
    UiDisclosureFold: {
        initial: { label: 'What is in the box?', animate: ['hover'] },
        vars: {
            unfold: '0.2s 3s',
            bend: '0px 16px',
            hue: '0 60',
            shade: '0% 40%',
            thickness: '1px 10px',
            padding: '16px 32px',
            'border-radius': '0px 24px',
            'main-color': true
        }
    }
} satisfies Controls;
