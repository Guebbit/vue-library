import type { ExampleException } from '../types';

export default [
    {
        example: 'card-glow-states-default',
        region: 'flat',
        check: 'text',
        from: '<code>card-flat</code>',
        to: '<code>elevation="flat"</code>',
        count: 1,
        reason: 'the text names a class; our reader writes a prop',
        endsWhen: 'css-ui says it without its class',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
