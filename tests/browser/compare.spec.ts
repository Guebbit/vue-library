/**
 * Every compared example against css-ui's own: the same styles, and at most 0.1 % other pixels.
 * Both sides are drawn live on the same page, so there is no stored picture to update.
 *
 * One component: `npm run test:visual -- compare --grep "button/"`.
 */
import { listExamples, titleOf } from '../../scripts/docs/examples/read';
import {
    attachPictures,
    compareDrawings,
    describeBlank,
    describePixels,
    describeStyle,
    MAX_PIXEL_RATIO
} from '../support/browser/comparison';
import { expect, test } from '../support/browser/stage';
import {
    correctReference,
    exceptionsFor,
    judgePixels,
    judgeStyles,
    loadExceptions
} from '../support/examples/exceptions';
import { readReferenceRegion } from '../support/examples/reference';

for (const example of listExamples().filter(({ kind }) => kind === 'compared'))
    for (const { name } of example.regions)
        test(titleOf(example, name), async ({ stage }, info) => {
            const all = await loadExceptions(example.folder);
            const records = exceptionsFor(all, example.file, name);
            const reference = correctReference(readReferenceRegion(example, name), records);

            const found = await compareDrawings(
                stage,
                { html: reference.html, style: example.style },
                { example: titleOf(example, name) }
            );
            await info.attach('pixels', {
                body: describePixels(found.pixels),
                contentType: 'text/plain'
            });

            const styles = judgeStyles(found.styles, records);
            const { canvasDiffRatio } = found.pixels;
            const pixels = judgePixels(canvasDiffRatio, MAX_PIXEL_RATIO, records);
            const problems = [
                ...reference.problems,
                ...found.problems,
                ...describeBlank(found.pixels),
                ...styles.left.map((difference) => describeStyle(difference)),
                ...(pixels.isTooMuch ? [describePixels(found.pixels)] : []),
                // An exception may be needed in one engine only: Chromium decides.
                ...(info.project.name === 'chromium' ? [...styles.unused, ...pixels.unused] : [])
            ];
            if (problems.length > 0) await attachPictures(info, found);
            expect(problems).toEqual([]);
        });
