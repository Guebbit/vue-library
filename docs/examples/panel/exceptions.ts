import type { ExampleException } from '../types';

export default [
    {
        example: 'panel-place',
        region: 'default',
        check: 'text',
        from: 'No class.',
        to: 'Without a word.',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'panel-place',
        region: 'centered-mode',
        check: 'text',
        from: 'One class.',
        to: 'One word, center.',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'panel-place',
        region: 'bottom-mode',
        check: 'text',
        from: 'One class.',
        to: 'One word, bottom.',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
