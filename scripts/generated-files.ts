/**
 * @module
 * Writing generated files, and the `--check` mode that only compares them. Shared by every
 * `gen:<name>` script, so `npm run check:generated` words a stale file the same way everywhere.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/** Generated files by their path from the repo root, with the whole text of each. */
export type GeneratedFiles = Record<string, string>;

/** Whether the command line asks to compare only. */
export const isCheck = (): boolean => process.argv.includes('--check');

/**
 * The generated files that are missing or differ from what the generator would write now.
 *
 * @param root - the repo root
 * @param files - what the generator makes
 * @returns one line per stale file
 */
export const staleFiles = (root: string, files: GeneratedFiles): string[] =>
    Object.entries(files)
        .filter(([file, text]) => {
            const target = path.join(root, file);
            return !existsSync(target) || readFileSync(target, 'utf8') !== text;
        })
        .map(([file]) => `${file} is out of date: run npm run gen`);

/**
 * Writes the files.
 *
 * @param root - the repo root
 * @param files - what the generator makes
 */
export const writeFiles = (root: string, files: GeneratedFiles): void => {
    for (const [file, text] of Object.entries(files)) {
        const target = path.join(root, file);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, text);
    }
};

/**
 * The end of every generator: writes its files or, with `--check`, prints what is wrong and sets the
 * exit code.
 *
 * @param root - the repo root
 * @param files - what the generator makes
 * @param extraProblems - what else `--check` has found, one line each
 */
export const finish = (root: string, files: GeneratedFiles, extraProblems: string[] = []): void => {
    if (!isCheck()) {
        writeFiles(root, files);
        return;
    }
    const problems = [...extraProblems, ...staleFiles(root, files)];
    for (const line of problems) console.error(line);
    if (problems.length > 0) process.exitCode = 1;
};

/**
 * One key of an object literal, quoted only where JavaScript asks for it.
 *
 * @param key - the key
 */
export const objectKey = (key: string): string => (/^[a-z_$][\w$]*$/i.test(key) ? key : `'${key}'`);
