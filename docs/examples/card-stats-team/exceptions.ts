import type { ExampleException } from '../types';

export default [
    {
        example: 'card-stats-team-regular-default',
        check: 'markup',
        from: 'class="text column-mode"',
        to: 'class="text text-column"',
        count: 3,
        reason: 'css-ui has renamed the class; its example still writes the old name, which draws nothing',
        endsWhen: "css-ui's example writes `text-column`",
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'card-stats-team-regular-primary',
        check: 'markup',
        from: 'class="text column-mode"',
        to: 'class="text text-column"',
        count: 3,
        reason: 'css-ui has renamed the class; its example still writes the old name, which draws nothing',
        endsWhen: "css-ui's example writes `text-column`",
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
