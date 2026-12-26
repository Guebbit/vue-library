import type { ExampleException } from '../types';

const line = {
    region: 'sea',
    check: 'markup',
    from: 'highlight-line-active highlight-line-middle',
    to: 'animate-active highlight-line-middle',
    count: 1,
    reason: "css-ui's older name of `animate-active`, which we never write",
    endsWhen: "css-ui's example writes `animate-active`",
    accepted: { by: 'architect', on: '2026-12-25' }
} as const;

export default [
    { example: 'card-overflow-sea-default', ...line },
    { example: 'card-overflow-sea-primary', ...line }
] satisfies ExampleException[];
