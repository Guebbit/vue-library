import type { Controls } from '../types';

/** The one that every one has. */
const COLOR_VARS = { 'main-color': true } as const;

/** Why no control holds files. */
const SKIP_FILES = {
    modelValue: 'Choose a file in the box: a page cannot offer your files. See "Values" below.'
};

/** The rows of css-ui's own list. */
const FOUR = [
    {
        id: 1,
        name: 'harbour-at-dusk-long-exposure-03.jpg',
        status: 'uploading',
        progress: 64,
        preview: '/art/input-upload-photo.svg'
    },
    { id: 2, name: 'rental-contract.pdf', size: 840_000, status: 'done' },
    {
        id: 3,
        name: 'all-raw-photos-of-the-week.zip',
        status: 'error',
        message: '48 MB is over the limit of 10 MB.'
    },
    { id: 4, name: 'poster.png', status: 'waiting', preview: '/art/input-upload-poster.svg' }
];

export default {
    UiInputUpload: {
        initial: { label: 'Contract', variant: 'outlined', animate: 'hover' },
        vars: { ...COLOR_VARS, padding: '4px 20px', 'border-radius': '0px 32px' },
        samples: { multiple: { yes: true, no: false } },
        skip: SKIP_FILES
    },
    UiInputUploadZone: {
        initial: { hint: 'PDF, up to 5 MB', variant: 'outlined', animate: 'hover' },
        vars: {
            ...COLOR_VARS,
            dash: '2px 24px',
            'dash-gap': '2px 24px',
            'zone-padding': '8px 48px'
        },
        samples: { multiple: { yes: true, no: false } },
        skip: SKIP_FILES
    },
    UiInputUploadAvatar: {
        initial: {
            label: 'Change your picture',
            src: '/art/input-upload-portrait.svg',
            variant: 'outlined',
            animate: 'hover'
        },
        vars: { ...COLOR_VARS, 'avatar-size': '3em 9em', 'avatar-gap': '0px 8px' },
        skip: {
            modelValue:
                'Choose a picture in the box: a page cannot offer yours. See "Avatar" below.'
        }
    },
    UiInputUploadList: {
        initial: { items: FOUR },
        vars: {
            ...COLOR_VARS,
            'thumb-size': '1.5em 5em',
            'progress-height': '2px 12px',
            'list-gap': '0px 24px'
        },
        samples: { items: { 'four states': FOUR, none: [] } }
    }
} satisfies Controls;
