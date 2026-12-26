/**
 * @module
 * css-ui's own example files, as `npm run css-ui:refresh` copied them: the side our examples are
 * compared with.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
    type ExampleFile,
    folderOf,
    levelOf,
    referenceFolder,
    titleOf
} from '../../../scripts/docs/examples/read.ts';
import { ROOT } from '../../../scripts/docs/repo-references.ts';

/** Where the copy is. */
export const REFERENCE = path.join(ROOT, 'tests/reference/css-ui');

/** One region of a css-ui file. */
export interface ReferenceRegion {
    /** `''` for a whole file. */
    name: string;
    html: string;
}

/** One region with its comments; the second group is its content. */
const REGION = /<!-- #region (.+?) -->([\s\S]*?)<!-- #endregion \1 -->/g;

/**
 * The regions of css-ui's html. A file without regions, or with markup outside them, is one
 * unnamed region.
 *
 * @param source - the file's text
 */
export const readRegions = (source: string): ReferenceRegion[] => {
    const regions = [...source.matchAll(REGION)].map(([, name, html]) => ({
        name,
        html: html.trim()
    }));
    if (regions.length > 0 && source.replaceAll(REGION, '').trim() === '') return regions;
    return [{ name: '', html: source.replaceAll(/<!-- #(?:end)?region .+? -->\n?/g, '').trim() }];
};

/** How many letters two names share from the start. */
const sharedStart = (a: string, b: string): number => {
    let end = 0;
    while (end < a.length && a[end] === b[end]) end += 1;
    return end;
};

/**
 * The css-ui files a folder of examples may reproduce, by name without `.html`.
 *
 * @param folder - a folder of `docs/examples`
 */
export const referenceFiles = (folder: string): string[] =>
    readdirSync(path.join(REFERENCE, 'examples', levelOf(folder)))
        .filter((file) => file.endsWith('.html'))
        .map((file) => path.basename(file, '.html'))
        .filter((file) => folderOf(file) === referenceFolder(folder));

/**
 * The regions of the css-ui file an example reproduces.
 *
 * @param example - the example
 * @throws {Error} when css-ui has no such file, or it belongs to another component
 */
export const readReference = (example: Pick<ExampleFile, 'folder' | 'file'>): ReferenceRegion[] => {
    const { folder, file } = example;
    const from = path.join(REFERENCE, 'examples', levelOf(folder), `${file}.html`);
    const owner = folderOf(file);
    if (existsSync(from) && owner === referenceFolder(folder))
        return readRegions(readFileSync(from, 'utf8'));
    if (existsSync(from))
        throw new Error(
            `${titleOf(example, '')}: css-ui's file of that name belongs to "${owner}"`
        );
    const nearest = referenceFiles(folder)
        .toSorted((a, b) => sharedStart(b, file) - sharedStart(a, file))
        .slice(0, 3);
    throw new Error(
        `${titleOf(example, '')}: css-ui has no example of that name. Start it with \`ours-\` or \`vue-\`, or use css-ui's: ${nearest.join(', ')}`
    );
};

/**
 * css-ui's html of one region of an example.
 *
 * @param example - the example
 * @param region - the region, `''` for a whole file
 * @throws {Error} when css-ui's file has no such region
 */
export const readReferenceRegion = (
    example: Pick<ExampleFile, 'folder' | 'file'>,
    region: string
): string => {
    const regions = readReference(example);
    const found = regions.find(({ name }) => name === region);
    if (found) return found.html;
    const names = regions.map(({ name }) => name || 'one unnamed region').join(', ');
    throw new Error(
        `${titleOf(example, region)}: css-ui's file has no such region, only: ${names}`
    );
};
