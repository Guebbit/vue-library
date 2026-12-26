/**
 * `runCompiler`: a compiler that finds a mistake says so, and one that dies is no clean program.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { runCompiler } from '../../support/unit/run-compiler';

/** Runs a line of script in place of the compiler. */
const run = (code: string): Promise<string> => runCompiler(['--eval', code], import.meta.dirname);

describe('a compiler', () => {
    it('gives nothing when nothing is wrong', async () => {
        await expect(run('')).resolves.toBe('');
    });

    it('gives what it found, though it exits with an error', async () => {
        await expect(
            run('console.log("a.ts(1,1): error TS2322: no"); process.exitCode = 2')
        ).resolves.toContain('TS2322');
    });

    it.each([
        ['is killed before it prints', 'process.kill(process.pid, "SIGKILL")'],
        ['ends without a word', 'process.exitCode = 1'],
        ['cannot start', 'require("./not-there.js")']
    ])('is a failure when it %s', async (_, code) => {
        await expect(run(code)).rejects.toThrow('the compiler did not finish');
    });
});
