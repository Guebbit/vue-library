import type { ExampleException } from '../types';

export default [
    {
        example: 'button-loading-default',
        region: 'class',
        check: 'region',
        reason: 'it draws the ring by the class `loading` alone, which no screen reader announces; `loading` writes `aria-busy="true"`',
        endsWhen: 'the region uses `aria-busy="true"`',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
