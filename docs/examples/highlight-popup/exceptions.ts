import type { ExampleException } from '../types';

export default [
    {
        example: 'highlight-popup-regular-default',
        region: 'no-effect',
        check: 'region',
        reason: 'a popup without a `motion` is a type error here',
        endsWhen: 'css-ui’s example has no region `no-effect`',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'highlight-popup-border-default',
        region: 'no-effect',
        check: 'region',
        reason: 'a popup without a `motion` is a type error here',
        endsWhen: 'css-ui’s example has no region `no-effect`',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
