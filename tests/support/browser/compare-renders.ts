/**
 * @module
 * Compares two pictures of the stage. From css-ui's `visual-fixtures/compare.js`.
 */
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

/** The page's own colour (`tests/browser/page/stage.css`): what is near it is not painted. */
const BACKGROUND = [248, 248, 248];

/** How far a channel is from the page to count as painted. White is 7 away and cannot be seen on it. */
const PAINTED_DISTANCE = 8;

/** Under this many painted pixels a stage is blank. css-ui's smallest regions paint about 110. */
const BLANK_PIXELS = 50;

/** Two pictures compared. */
export interface RenderComparison {
    /** Differing pixels as a share of the stage. */
    canvasDiffRatio: number;
    /** The same as a share of what either side painted: only for the reader. */
    inkDiffRatio: number;
    /** Whether css-ui's side painted nothing: then the comparison proves nothing. */
    blankReference: boolean;
    /** Whether ours painted nothing. */
    blankCurrent: boolean;
    /** Draws the differing pixels, as a png: only a red comparison needs it, and it takes its time. */
    drawDiff: () => Buffer;
}

/** Copies a picture onto a larger one of the page's colour, so that a change of size counts as pixels. */
const pad = (image: PNG, width: number, height: number): PNG => {
    if (image.width === width && image.height === height) return image;
    const canvas = new PNG({ width, height });
    canvas.data.fill(Buffer.from([...BACKGROUND, 255]));
    PNG.bitblt(image, canvas, 0, 0, image.width, image.height, 0, 0);
    return canvas;
};

/** Whether a pixel is not the bare page. */
const isPainted = ({ data }: PNG, offset: number): boolean =>
    BACKGROUND.some(
        (channel, index) => Math.abs(data[offset + index] - channel) > PAINTED_DISTANCE
    );

/** Counts the painted pixels of each picture and of both together. */
const measureInk = (reference: PNG, current: PNG) => {
    const ink = { reference: 0, current: 0, either: 0 };
    for (let offset = 0; offset < reference.data.length; offset += 4) {
        const [before, after] = [isPainted(reference, offset), isPainted(current, offset)];
        if (before) ink.reference += 1;
        if (after) ink.current += 1;
        if (before || after) ink.either += 1;
    }
    return ink;
};

/**
 * Compares two pictures.
 *
 * The settings of pixelmatch are the contract: changing `threshold` or `includeAA` silently judges
 * every component anew.
 *
 * @param reference - css-ui's side, a png
 * @param current - ours, a png
 */
export const compareRenders = (reference: Buffer, current: Buffer): RenderComparison => {
    const [before, after] = [PNG.sync.read(reference), PNG.sync.read(current)];
    const width = Math.max(before.width, after.width);
    const height = Math.max(before.height, after.height);
    const [first, second] = [pad(before, width, height), pad(after, width, height)];
    const diff = new PNG({ width, height });
    const pixels = pixelmatch(first.data, second.data, diff.data, width, height, {
        threshold: 0.1,
        includeAA: false
    });
    const ink = measureInk(first, second);
    return {
        canvasDiffRatio: pixels / (width * height),
        inkDiffRatio: ink.either === 0 ? 0 : pixels / ink.either,
        blankReference: ink.reference < BLANK_PIXELS,
        blankCurrent: ink.current < BLANK_PIXELS,
        drawDiff: () => PNG.sync.write(diff)
    };
};
