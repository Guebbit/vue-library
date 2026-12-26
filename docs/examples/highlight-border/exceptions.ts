import type { ExampleException } from '../types';

const picture =
    '<img src="/art/card-fan-lake.svg" alt="A sailing boat on a lake" width="260" height="195" style="display: block">';

const lines = ['top', 'bottom', 'left', 'right']
    .map((side) => `<span class="highlight-border-${side} highlight-border-reveal"></span>`)
    .join('\n    ');

export default [
    {
        example: 'highlight-border-frames-default',
        region: 'picture',
        check: 'markup',
        from: `${picture}\n    ${lines}`,
        to: `${lines}\n    ${picture}`,
        count: 1,
        reason: 'our lines come before the content, as in every other example of css-ui',
        endsWhen: 'the lines stand before the picture, as in every other example',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
