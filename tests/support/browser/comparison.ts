/**
 * @module
 * One comparison of a drawing with css-ui's: both drawn one after the other on the same page, their
 * styles and pixels compared, and what differs put into words.
 */
import type { Locator, TestInfo } from '@playwright/test';
import { compareRenders, type RenderComparison } from './compare-renders';
import {
    compareStyles,
    type ElementStyle,
    readStyles,
    type StyleDifference
} from './computed-styles';
import type { Drawing, Stage } from './stage';

/** The largest share of the stage's pixels that may differ. */
export const MAX_PIXEL_RATIO = 0.001;

/** What one comparison found. */
export interface Comparison {
    styles: StyleDifference[];
    pixels: RenderComparison;
    /** What went wrong while drawing, by side. */
    problems: string[];
    pictures: { reference: Buffer; current: Buffer };
}

/** Everything read from one drawing. */
const look = async (root: Locator): Promise<{ styles: ElementStyle[]; picture: Buffer }> => ({
    styles: await readStyles(root),
    // The stopped animations stay where they are.
    picture: await root.screenshot({ animations: 'allow' })
});

/**
 * Draws css-ui's side, then ours, and compares them.
 *
 * @param stage - the page
 * @param reference - css-ui's html
 * @param current - our example, or html in the harness's own tests
 */
export const compareDrawings = async (
    stage: Stage,
    reference: Drawing,
    current: Drawing
): Promise<Comparison> => {
    const before = await stage.show(reference, look);
    const after = await stage.show(current, look);
    return {
        styles: compareStyles(before.seen.styles, after.seen.styles),
        pixels: compareRenders(before.seen.picture, after.seen.picture),
        problems: [
            ...before.problems.map((problem) => `css-ui's side: ${problem}`),
            ...after.problems.map((problem) => `our side: ${problem}`)
        ],
        pictures: { reference: before.seen.picture, current: after.seen.picture }
    };
};

/** A ratio as a reader wants it: `0.25 %`. */
export const percent = (ratio: number): string => `${Number((ratio * 100).toFixed(3))} %`;

/** One style difference in words. */
export const describeStyle = ({ part, property, reference, current }: StyleDifference): string =>
    `${part} · ${property}: css-ui ${JSON.stringify(reference)}, ours ${JSON.stringify(current)}`;

/** What a blank stage says, whatever the pixels: two empty pictures are equal. */
export const describeBlank = ({ blankReference, blankCurrent }: RenderComparison): string[] => {
    if (blankReference)
        return [
            "css-ui's side is blank, so nothing is compared: choose another region or ask for a `region` exception"
        ];
    return blankCurrent ? ['our side is blank'] : [];
};

/** Too many differing pixels, in words. */
export const describePixels = ({ canvasDiffRatio, inkDiffRatio }: RenderComparison): string =>
    `pixels: ${percent(canvasDiffRatio)} of the stage differ (${percent(inkDiffRatio)} of what is painted), allowed ${percent(MAX_PIXEL_RATIO)}`;

/**
 * Puts css-ui's picture, ours and the difference into the report.
 *
 * @param info - the running test
 * @param comparison - what was compared
 */
export const attachPictures = async (
    info: TestInfo,
    { pictures, pixels }: Comparison
): Promise<void> => {
    const contentType = 'image/png';
    await info.attach('css-ui', { body: pictures.reference, contentType });
    await info.attach('ours', { body: pictures.current, contentType });
    await info.attach('difference', { body: pixels.drawDiff(), contentType });
};
