/**
 * @module
 * The accessibility snapshots of `tests/browser/snapshots`. A file is its own registration:
 * `<folder>/<example>.aria.yml`, with `.<region>` before the ending when it shows one region.
 */
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { expect, type Locator } from '@playwright/test';
import { levelOf, titleOf } from '../../../scripts/docs/examples/read';
import { ROOT } from '../../../scripts/docs/repo-references';
import { FORM_FOLDERS } from './projects';

/** Where the files are. */
export const SNAPSHOTS = path.join(ROOT, 'tests/browser/snapshots');

/** The ending of a snapshot file. */
const ENDING = '.aria.yml';

/** One snapshot file. */
export interface SnapshotFile {
    /** Its path. */
    file: string;
    folder: string;
    /** The drawing it describes: `input/input-default#text`. */
    title: string;
}

/** The names in a folder that may not exist yet. */
const namesIn = (folder: string): string[] =>
    existsSync(folder) ? readdirSync(folder).toSorted() : [];

/** Every snapshot file. */
export const listSnapshots = (): SnapshotFile[] =>
    namesIn(SNAPSHOTS).flatMap((folder) =>
        namesIn(path.join(SNAPSHOTS, folder))
            .filter((name) => name.endsWith(ENDING))
            .map((name) => {
                const [file, region = ''] = name.slice(0, -ENDING.length).split('.', 2);
                return {
                    file: path.join(SNAPSHOTS, folder, name),
                    folder,
                    title: titleOf({ folder, file }, region)
                };
            })
    );

/**
 * The component folders that must have a snapshot: the forms, and everything built of parts.
 *
 * @param folders - unset: those of `src/components`
 */
export const foldersToSnapshot = (
    folders: string[] = namesIn(path.join(ROOT, 'src/components'))
): string[] =>
    folders.filter((folder) => FORM_FOLDERS.includes(folder) || levelOf(folder) !== 'atoms');

/**
 * Compares a drawing with what its file says, word for word. `toMatchAriaSnapshot` compares in part:
 * a text, a name or a state the file lacks would pass, `/children: deep-equal` finds only the text.
 *
 * @param root - the element that holds the drawing
 * @param written - the file's text
 * @param name - what the drawing is called, for the message
 */
export const expectSnapshot = async (
    root: Locator,
    written: string,
    name: string
): Promise<void> => {
    // Playwright would take an empty one for a new one, and pass.
    expect(
        written.trim(),
        `the snapshot of ${name} is empty: run it with --update-snapshots, and read what it wrote`
    ).not.toBe('');
    expect(await root.ariaSnapshot(), `the accessibility tree of ${name}`).toBe(written.trimEnd());
};
