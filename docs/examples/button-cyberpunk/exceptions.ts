import type { ExampleException } from '../types';

/** The button and the link need the same: the name without the second word. */
const named = {
    example: '*',
    check: 'adds',
    attributes: ['aria-label'],
    reason: 'css-ui draws the second word as generated text, and a screen reader would read it as part of the name',
    endsWhen: 'css-ui writes `content: attr(data-flicker-text) / ""`',
    accepted: { by: 'architect', on: '2026-12-25' }
} as const;

export default [
    { ...named, tag: 'button' },
    { ...named, tag: 'a' }
] satisfies ExampleException[];
