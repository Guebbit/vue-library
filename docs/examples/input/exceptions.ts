import type { ExampleException } from '../types';

export default [
    {
        example: 'input-controls-default',
        region: 'select',
        check: 'region',
        reason: 'a select is `UiInputSelect`, another component',
        endsWhen: '`UiInputSelect` draws the box of Input',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'input-parts-default',
        region: 'stepper',
        check: 'markup',
        from: ' style="text-align: center"',
        to: '',
        count: 1,
        reason: '`style` goes on the box, never on the control',
        endsWhen: 'css-ui centres the number by a class',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'input-states-default',
        region: 'error-filled',
        check: 'adds',
        tag: 'input',
        attributes: ['aria-invalid'],
        reason: 'css-ui draws the error by a class alone, which no screen reader announces',
        endsWhen: 'the control in this region has `aria-invalid="true"`',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
