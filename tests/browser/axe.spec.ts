/**
 * axe on every region of every example, on the light and the dark surface. A compared example may
 * fail only as css-ui's own does; any other may not fail at all.
 *
 * One component: `npm run test:visual -- axe --grep "button/"`.
 */
import type { Locator } from '@playwright/test';
import { listExamples, titleOf } from '../../scripts/docs/examples/read';
import { runAxe } from '../support/browser/axe';
import { expect, test } from '../support/browser/stage';
import {
    correctReference,
    exceptionsFor,
    judgeAxe,
    loadExceptions
} from '../support/examples/exceptions';
import { readReferenceRegion } from '../support/examples/reference';

/** Whether anything in it takes room on the page. */
const isDrawn = (root: Locator): Promise<boolean> =>
    root.evaluate((element) =>
        [...element.querySelectorAll('*')].some((part) => {
            const { width, height } = part.getBoundingClientRect();
            return width > 0 && height > 0;
        })
    );

for (const surface of ['light', 'dark'] as const)
    test.describe(surface, () => {
        for (const example of listExamples())
            for (const { name } of example.regions)
                test(titleOf(example, name), async ({ stage }, info) => {
                    const all = await loadExceptions(example.folder);
                    const records = exceptionsFor(all, example.file, name);

                    const reference =
                        example.kind === 'compared'
                            ? await stage.show(
                                  {
                                      html: correctReference(
                                          readReferenceRegion(example, name),
                                          records
                                      ).html,
                                      style: example.style
                                  },
                                  runAxe,
                                  surface
                              )
                            : undefined;
                    const ours = await stage.show(
                        { example: titleOf(example, name) },
                        async (root) => ({
                            isDrawn: await isDrawn(root),
                            findings: await runAxe(root)
                        }),
                        surface
                    );

                    // axe finds no fault in an empty page.
                    expect(ours.seen.isDrawn, 'the example draws nothing').toBe(true);

                    const judged = judgeAxe(
                        ours.seen.findings,
                        reference?.seen ?? [],
                        records,
                        surface
                    );
                    expect([
                        ...ours.problems,
                        ...judged.problems,
                        // An exception may be needed in one engine only: Chromium decides.
                        ...(info.project.name === 'chromium' ? judged.unused : [])
                    ]).toEqual([]);
                });
    });
