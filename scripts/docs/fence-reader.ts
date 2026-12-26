/**
 * @module
 * Where the blocks of code of a Markdown page are, for every script and for the docs site. No
 * import: it also runs in the browser.
 */

/**
 * A line that opens or closes a block of code. Any indentation: a block in a list has the list's.
 */
const FENCE = /^\s*(`{3,}|~{3,})/;

/**
 * Follows the fences of a page, line by line. A block ends at a fence of its own sign that is at
 * least as long, with nothing behind it: so four ticks may show a block of three.
 *
 * @returns whether a line belongs to a block of code, its fences included
 */
export const createFenceReader = (): ((line: string) => boolean) => {
    let fence = '';
    return (line) => {
        const mark = FENCE.exec(line)?.[1];
        if (mark && (fence === '' || (mark.startsWith(fence) && line.trim() === mark))) {
            fence = fence === '' ? mark : '';
            return true;
        }
        return fence !== '';
    };
};
