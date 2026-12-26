import type { ExampleException } from '../types';

const accepted = { by: 'architect', on: '2026-12-25' } as const;

/** UiButton always writes its `type`; css-ui leaves out the one that is HTML's own. */
const submit = (example: string, region: string, count: number): ExampleException => ({
    example,
    region,
    check: 'markup',
    from: '<button class="button',
    to: '<button type="submit" class="button',
    count,
    reason: 'UiButton always writes its type',
    endsWhen: 'the example writes the type of its submit buttons',
    accepted
});

/** The cross of a dialog that css-ui draws open in the page. */
const cross = (example: string, region: string): ExampleException => ({
    example,
    region,
    check: 'markup',
    from: '<button type="button" class="dialog-close" aria-label="Close"></button>',
    to: '<form method="dialog"><button class="dialog-close" aria-label="Close"></button></form>',
    count: 1,
    reason: 'the cross stands in its form everywhere, as css-ui’s page asks',
    endsWhen: 'the open frames write that form too',
    accepted
});

export default [
    submit('dialog-basics-default', 'modal', 2),
    submit('dialog-basics-default', 'confirm', 2),
    submit('dialog-basics-default', 'form', 1),
    submit('dialog-basics-default', 'long', 1),
    cross('dialog-basics-default', 'open'),
    submit('dialog-basics-primary', 'modal', 2),
    submit('dialog-basics-primary', 'confirm', 2),
    submit('dialog-basics-primary', 'form', 1),
    submit('dialog-basics-primary', 'long', 1),
    cross('dialog-basics-primary', 'open'),
    submit('dialog-places-default', 'bottom', 3),
    cross('dialog-places-default', 'open-end'),
    cross('dialog-places-default', 'open-bottom')
] satisfies ExampleException[];
