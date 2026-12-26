/**
 * @module
 * Keeps a copy of what the refresh is about to overwrite, so a failure can undo it.
 */
import { cpSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';

/**
 * Copies files and folders of the repo aside, untracked files included: git may not know them yet.
 *
 * @param repo - the repo root
 * @param paths - what is going to be written, from the repo root; one may be missing
 * @param shelf - an empty folder for the copies
 * @returns puts every path back as it was; a path that was missing is removed again
 */
export const keepCopies = (repo: string, paths: string[], shelf: string): (() => void) => {
    const present = paths.filter((file) => existsSync(path.join(repo, file)));
    for (const file of present)
        cpSync(path.join(repo, file), path.join(shelf, file), {
            recursive: true,
            preserveTimestamps: true
        });
    return () => {
        for (const file of paths) rmSync(path.join(repo, file), { recursive: true, force: true });
        for (const file of present)
            cpSync(path.join(shelf, file), path.join(repo, file), {
                recursive: true,
                preserveTimestamps: true
            });
    };
};
