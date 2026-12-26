import type { ExampleException } from '../types';

export default [
    {
        example: '*',
        check: 'adds',
        tag: 'div',
        attributes: ['aria-hidden'],
        reason: 'without a link it is a drawing without words, so a screen reader passes over it',
        endsWhen: 'css-ui writes `aria-hidden="true"` on it',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
