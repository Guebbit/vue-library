import type { Controls } from '../types';

export default {
    UiButton: {
        initial: { animate: 'hover' },
        vars: {
            padding: '4px 20px',
            'border-radius': '0px 32px',
            duration: '0.1s 2s',
            'main-color': true,
            'on-main-color': true,
            'border-color': true
        },
        skip: {
            to: 'It takes a route of your app. See "Link" below.',
            value: 'It counts only in a group or a form. See "Group" below.',
            iconOnly: 'This button has words. See "Icon only" below.'
        }
    },
    UiButtonGroup: {
        initial: { label: 'Alignment', variant: 'tonal', animate: 'hover', modelValue: 'left' },
        vars: { 'border-radius': '0px 32px' },
        samples: {
            modelValue: { left: 'left', center: 'center', none: null },
            multiple: { no: false, yes: true }
        },
        keeps: ['label']
    }
} satisfies Controls;
