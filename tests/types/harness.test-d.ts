/**
 * The types the examples use, in a project that does not know their roles. Compiled by
 * `npm run type-check`, never run. `tsconfig.examples.json` accepts `brand`; here it is no role.
 */
import type { Color } from '@guebbit/vue-ui';
import type { Controls, ExampleException } from '../../docs/examples/types';

'primary' satisfies Color;

// @ts-expect-error -- only `docs/examples/roles.d.ts` declares it, and no other project reads that
'brand' satisfies Color;

/** What every record says. */
const said = {
    example: 'button-tonal-default',
    region: 'icon',
    reason: 'why',
    endsWhen: 'when',
    accepted: { by: 'architect', on: '2026-12-25' }
} as const;

[
    { ...said, check: 'markup', from: '<i>', to: '<b>', count: 1 },
    { ...said, example: '*', region: undefined, check: 'adds', tag: 'a', attributes: ['role'] },
    { ...said, check: 'region' },
    { ...said, check: 'style', part: 'button', property: 'radius' },
    { ...said, check: 'pixels', maxRatio: 0.002 },
    { ...said, check: 'axe', rule: 'color-contrast', surface: 'dark', count: 1 }
] satisfies ExampleException[];

// @ts-expect-error -- how often the text is there must be said
({ ...said, check: 'markup', from: '<i>', to: '<b>' }) satisfies ExampleException;

// @ts-expect-error -- axe runs on two surfaces, and each is a record
({ ...said, check: 'axe', rule: 'color-contrast', count: 1 }) satisfies ExampleException;

// @ts-expect-error -- a worker accepts nothing
({ ...said, check: 'region', accepted: { by: 'worker', on: '' } }) satisfies ExampleException;

({
    UiButton: {
        initial: { animate: 'hover' },
        vars: { padding: '4px 20px', 'main-color': true },
        samples: { image: { portrait: '/art/input-upload-portrait.svg' } },
        skip: { to: 'Needs a router.' }
    }
}) satisfies Controls;

// @ts-expect-error -- a variable needs two ends, or `true` for a colour
({ UiButton: { vars: { padding: '4px' } } }) satisfies Controls;
