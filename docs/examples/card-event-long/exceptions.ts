import type { ExampleException } from '../types';

export default [
    {
        example: '*',
        check: 'adds',
        tag: 'time',
        attributes: ['role', 'aria-label'],
        reason: 'the date is loose pieces for a screen reader: ours reads it whole, once',
        endsWhen: "css-ui's examples name the date",
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
