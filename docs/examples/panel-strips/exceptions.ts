import type { ExampleException } from '../types';

export default [
    {
        example: '*',
        check: 'adds',
        tag: 'input',
        attributes: ['value'],
        reason: 'without a `value` a form sends `on`, and nobody knows which strip was chosen',
        endsWhen: 'the radios of the css-ui examples have a `value`',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
