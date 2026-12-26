/**
 * Every compared example against css-ui's own markup, region by region. Ours is rendered in plain
 * Node, which also proves that each component renders on a server.
 *
 * One component: `npm run test:markup -- -t "button/"`.
 */
// @vitest-environment node
import { expect, it } from 'vitest';
import { listExamples, titleOf } from '../../scripts/docs/examples/read';
import { exceptionsFor, judgeMarkup, loadExceptions } from '../support/examples/exceptions';
import { readReferenceRegion } from '../support/examples/reference';
import { renderExample } from '../support/examples/render';

const drawings = listExamples()
    .filter(({ kind }) => kind === 'compared')
    .flatMap((example) =>
        example.regions.map(({ name }) => ({ title: titleOf(example, name), example, name }))
    );

it('finds examples', () => {
    expect(drawings.length, 'no example found').toBeGreaterThan(0);
});

it.each(drawings)('$title', async ({ title, example, name }) => {
    const records = exceptionsFor(await loadExceptions(example.folder), example.file, name);

    const { reference, current, problems } = judgeMarkup(
        readReferenceRegion(example, name),
        await renderExample(title),
        records
    );

    expect(current).toBe(reference);
    expect(problems).toEqual([]);
});
