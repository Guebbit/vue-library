#!/usr/bin/env tsx
/**
 * `npm run gen:api`: writes `docs/generated/api/<folder>.json` for every folder with a component,
 * and for the fixture. With `--check` (`npm run check:api`) it writes nothing and exits 1 when one
 * is out of date.
 */
import { existsSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { finish, type GeneratedFiles, isCheck } from '../generated-files.ts';
import { createApiReader } from './api/read.ts';
import type { ApiFile } from './api/types.ts';
import { ROOT } from './repo-references.ts';
import { FIXTURE, listFolders, type SiteFolder } from './sources.ts';

/** Where the files go. */
const API_FOLDER = 'docs/generated/api';

/**
 * Every API file.
 *
 * @param root - the repo root
 * @param folders - the folders to read
 * @param project - the `tsconfig` that holds them; given by tests only
 */
export const apiFiles = async (
    root: string,
    folders: SiteFolder[],
    project?: string
): Promise<GeneratedFiles> => {
    if (folders.length === 0) return {};
    const reader = createApiReader(root, project);
    const files: GeneratedFiles = {};
    for (const folder of folders)
        files[`${API_FOLDER}/${folder.folder}.json`] =
            `${JSON.stringify(await reader.read(folder), null, 4)}\n`;
    return files;
};

/**
 * The components with variables of which not one has a start: css-ui's page is gone, or its table is
 * written in another way, and our tables would lose their column without a word.
 *
 * @param files - the API files
 * @returns one line per component
 */
export const lostStarts = (files: GeneratedFiles): string[] =>
    Object.values(files)
        .map((text) => JSON.parse(text) as ApiFile)
        // The fixture has a made-up table and no page at css-ui.
        .filter(({ folder }) => folder !== FIXTURE.folder)
        .flatMap(({ folder, components }) =>
            components
                .filter(
                    ({ variables }) =>
                        variables.length > 0 && variables.every(({ start }) => start === undefined)
                )
                .map(
                    ({ name }) => `${name}: css-ui's page of ${folder} starts none of its variables`
                )
        );

/**
 * API files on disk whose folder has no component any more.
 *
 * @param root - the repo root
 * @param files - the ones there should be
 */
export const leftOverFiles = (root: string, files: GeneratedFiles): string[] => {
    const at = path.join(root, API_FOLDER);
    return (existsSync(at) ? readdirSync(at) : [])
        .map((file) => `${API_FOLDER}/${file}`)
        .filter((file) => !(file in files));
};

// Runs only as the entry point: a test imports the functions above.
if (process.argv[1] === import.meta.filename) {
    const files = await apiFiles(ROOT, listFolders());
    const lost = lostStarts(files);
    if (lost.length > 0) throw new Error(lost.join('\n'));
    const leftOver = leftOverFiles(ROOT, files);
    finish(
        ROOT,
        files,
        leftOver.map((file) => `${file} has no component any more: run npm run gen`)
    );
    if (!isCheck()) for (const file of leftOver) rmSync(path.join(ROOT, file));
}
