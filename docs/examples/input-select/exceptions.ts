import type { ExampleException } from '../types';

/** Who accepted them all. */
const ACCEPTED = { by: 'architect', on: '2026-12-25' } as const;

/** Both files of a pair draw the same regions. */
const LISTS = ['input-select-multiple-default', 'input-select-multiple-primary'] as const;

const DESCRIBED = {
    check: 'adds',
    attributes: ['aria-describedby'],
    reason: 'the control that opens the list says what is chosen, or a screen reader says only its name',
    endsWhen: 'the toggle is described by the tags of what is chosen',
    accepted: ACCEPTED
} as const;

const INVALID = {
    region: 'error',
    check: 'adds',
    attributes: ['aria-invalid'],
    reason: 'the box is red, and a screen reader has to say it too',
    endsWhen: 'the list and its boxes have `aria-invalid="true"`',
    accepted: ACCEPTED
} as const;

export default [
    ...LISTS.flatMap((example): ExampleException[] => [
        ...['tags', 'open', 'compact', 'one'].map((region) => ({
            ...DESCRIBED,
            example,
            region,
            tag: 'summary'
        })),
        { ...DESCRIBED, example, region: 'popover', tag: 'button' },
        { ...INVALID, example, tag: 'div' },
        { ...INVALID, example, tag: 'input' }
    ]),
    ...['input-select-tags-default', 'input-select-tags-primary'].map(
        (example): ExampleException => ({
            example,
            region: 'many',
            check: 'markup',
            from: 'aria-label="Remove the long tag"',
            to: 'aria-label="Remove a-very-long-tag-that-somebody-pasted-from-a-spreadsheet-cell"',
            count: 1,
            reason: 'a cross says the words of its own tag, as all the others do',
            endsWhen: 'the cross is named after its tag',
            accepted: ACCEPTED
        })
    )
] satisfies ExampleException[];
