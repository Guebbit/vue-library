import type { ExampleException } from '../types';

export default [
    {
        example: 'highlight-line-states-default',
        region: 'v1',
        check: 'region',
        reason: 'css-ui’s older class names for `animate`, which we never write',
        endsWhen: 'css-ui’s example has no region `v1`',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
