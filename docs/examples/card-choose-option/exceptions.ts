import type { ExampleException } from '../types';

export default [
    {
        example: '*',
        check: 'adds',
        tag: 'button',
        attributes: ['aria-pressed'],
        reason: 'css-ui leaves it off the buttons that are not chosen: a toggle says both states',
        endsWhen: 'its examples write it on every button',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'card-choose-option-grid-default',
        region: 'grid',
        check: 'markup',
        from: `<h2 class="card-title">Choose delivery</h2>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>`,
        to: `<h3 class="card-title">Choose delivery</h3>
        <div class="card-subtitle">Subtitle of lorem ipsum</div>`,
        count: 1,
        reason: 'from 2 to 5 to 4 the order of the headings is wrong: a quiet line is no heading',
        endsWhen: 'the example uses the tags of its delivery example',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'card-choose-option-regular-default',
        region: 'default',
        check: 'markup',
        from: `<h2 class="card-title">Choose account</h2>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>`,
        to: `<h3 class="card-title">Choose account</h3>
        <div class="card-subtitle">Subtitle of lorem ipsum</div>`,
        count: 1,
        reason: 'from 2 to 5 to 4 the order of the headings is wrong: a quiet line is no heading',
        endsWhen: 'the example uses the tags of its delivery example',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'card-choose-option-regular-default',
        region: 'default',
        check: 'markup',
        from: '<h5 class="card-subtitle">Log in to another account</h5>',
        to: '<div class="card-subtitle">Log in to another account</div>',
        count: 1,
        reason: 'from 2 to 5 to 4 the order of the headings is wrong: a quiet line is no heading',
        endsWhen: 'the example uses the tags of its delivery example',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
