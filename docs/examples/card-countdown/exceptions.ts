import type { ExampleException } from '../types';

export default [
    {
        example: '*',
        check: 'adds',
        tag: 'div',
        attributes: ['role', 'aria-label'],
        reason: 'a countdown needs a name, or "10 Hours" does not say what ends',
        endsWhen: "css-ui's examples name the group",
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
