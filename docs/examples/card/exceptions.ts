import type { ExampleException } from '../types';

export default [
    {
        example: 'card-media-default',
        region: 'video-background',
        check: 'markup',
        from: 'card-has-overlay animate-on-hover">\n    <div class="card-overlay"></div>',
        to: 'card-overlay animate-on-hover">',
        count: 1,
        reason: 'css-ui offers the dark layer as a class of the card or as an element, with one look; `overlay` writes the class',
        endsWhen: 'the region uses the class of the card',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'card-alert-default',
        region: 'right-icon-centered',
        check: 'markup',
        from: 'card-section-start card-section-center',
        to: 'card-section-center',
        count: 1,
        reason: 'start and center stand on one header and the second wins; `actionsAlign` takes one',
        endsWhen: 'the region has one of the two classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'card-media-zoom-default',
        region: 'media',
        check: 'text',
        from: 'Put the picture inside a <code>card-media</code> box: the box cuts what grows past it.',
        to: 'Give the picture to <code>image</code>: its box cuts what grows past it.',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'card-media-zoom-default',
        region: 'background',
        check: 'text',
        from: 'The card itself cuts a <code>card-background</code>.',
        to: 'The card itself cuts a <code>background</code>.',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
