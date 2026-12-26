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

/** css-ui's cross in the invitation is the first submit button of its form. */
const plainCross = (example: string, id: string): ExampleException => ({
    example,
    region: 'invitation',
    check: 'markup',
    from: '<button class="dialog-close" aria-label="Close">',
    to: `<button type="button" class="dialog-close" aria-label="Close" commandfor="${id}" command="close">`,
    count: 1,
    reason: 'as a submit button, Enter in a field of the letter would press it',
    endsWhen: 'the invitation writes its cross as the newsletter does',
    accepted
});

/** The cross of a letter that css-ui draws open in the page. */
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
    submit('dialog-envelope-basics-default', 'invitation', 2),
    plainCross('dialog-envelope-basics-default', 'dialog-envelope-invitation-plain'),
    submit('dialog-envelope-basics-default', 'prize', 1),
    submit('dialog-envelope-basics-default', 'newsletter', 1),
    submit('dialog-envelope-basics-primary', 'invitation', 2),
    plainCross('dialog-envelope-basics-primary', 'dialog-envelope-invitation-brand'),
    submit('dialog-envelope-basics-primary', 'prize', 1),
    submit('dialog-envelope-basics-primary', 'newsletter', 1),
    cross('dialog-envelope-open-default', 'open'),
    cross('dialog-envelope-open-default', 'open-confetti'),
    cross('dialog-envelope-open-default', 'open-airmail'),
    cross('dialog-envelope-open-primary', 'open'),
    cross('dialog-envelope-open-primary', 'open-confetti'),
    cross('dialog-envelope-open-primary', 'open-airmail')
] satisfies ExampleException[];
