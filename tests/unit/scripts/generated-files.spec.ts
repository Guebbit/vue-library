/**
 * `scripts/generated-files.ts`: the end of every generator. With `--check` a stale file is named and
 * makes the command fail, and nothing is written.
 */
// @vitest-environment node
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { finish } from '../../../scripts/generated-files';
import { readTree, scratchFolder, type Tree } from '../../support/unit/made-up-css-ui';

/** What a generator makes now. */
const FILES = { 'a.txt': 'new', 'deep/b.txt': 'same' };

/** Ends a generator in a folder with these files. */
const end = (tree: Tree, options: string[], problems?: string[]) => {
    const { argv, exitCode } = process;
    onTestFinished(() => {
        process.argv = argv;
        process.exitCode = exitCode;
    });
    process.argv = ['node', 'generate.ts', ...options];
    process.exitCode = undefined;
    const lines = vi.spyOn(console, 'error').mockReturnValue();
    const root = scratchFolder(tree);
    finish(root, FILES, problems);
    return {
        code: process.exitCode,
        lines: lines.mock.calls.map(([line]: unknown[]) => line),
        written: Object.fromEntries(
            Object.entries(readTree(root)).map(([file, text]) => [
                file,
                Buffer.from(text, 'base64').toString()
            ])
        )
    };
};

describe('with `--check`', () => {
    it.each([
        ['differs', { 'a.txt': 'old', 'deep/b.txt': 'same' }],
        ['is missing', { 'deep/b.txt': 'same' }]
    ])('a file that %s is named, fails, and is left as it is', (_, tree) => {
        expect(end(tree, ['--check'])).toEqual({
            code: 1,
            lines: ['a.txt is out of date: run npm run gen'],
            written: tree
        });
    });

    it('another problem fails too', () => {
        const { code, lines } = end({ ...FILES }, ['--check'], ['c.txt has no owner']);

        expect(code).toBe(1);
        expect(lines).toEqual(['c.txt has no owner']);
    });

    it('files that are as they should be pass in silence', () => {
        expect(end({ ...FILES }, ['--check'])).toEqual({
            code: undefined,
            lines: [],
            written: FILES
        });
    });
});

it('without it the files are written, and nothing fails', () => {
    expect(end({ 'a.txt': 'old' }, [])).toEqual({ code: undefined, lines: [], written: FILES });
});
