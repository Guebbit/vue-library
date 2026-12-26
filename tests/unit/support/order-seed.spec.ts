/**
 * `tests/support/unit/order-seed.ts`: one commit, one shuffle order.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { gitEnvironment } from '../../../scripts/git-base.ts';
import { commitSeed, headOf, seedOf } from '../../support/unit/order-seed.ts';

describe('seedOf', () => {
    it('is the same for the same commit and differs between commits', () => {
        expect(seedOf('3f64e54f0aaaaaaa')).toBe(seedOf('3f64e54f0aaaaaaa'));
        expect(seedOf('3f64e54f0aaaaaaa')).not.toBe(seedOf('d63e558a2aaaaaaa'));
    });

    it('is the first 28 bits of the sha, a non-negative integer', () => {
        expect(seedOf('0000001ffff')).toBe(1);
        expect(seedOf('fffffff0000')).toBe(268_435_455);
    });
});

describe('commitSeed', () => {
    it('takes the CI commit when GITHUB_SHA is set', () => {
        vi.stubEnv('GITHUB_SHA', 'abcdef0123456789');

        expect(commitSeed()).toBe(seedOf('abcdef0123456789'));
    });

    it('takes HEAD of the checkout otherwise', () => {
        vi.stubEnv('GITHUB_SHA', undefined);

        expect(commitSeed()).toBe(seedOf(headOf(process.cwd())));
    });
});

describe('headOf', () => {
    it('gives the sha a checkout is on', () => {
        const sha = '3f64e54f0123456789abcdef0123456789abcdef';
        const root = mkdtempSync(path.join(os.tmpdir(), 'order-seed-'));
        onTestFinished(() => rmSync(root, { recursive: true, force: true }));
        execFileSync('git', ['init', '--quiet'], { cwd: root, env: gitEnvironment() });
        // On a sha instead of a branch, as CI checks out.
        writeFileSync(path.join(root, '.git', 'HEAD'), `${sha}\n`);

        expect(headOf(root)).toBe(sha);
    });

    it('gives zeros in a checkout without a commit', () => {
        const root = mkdtempSync(path.join(os.tmpdir(), 'order-seed-'));
        onTestFinished(() => rmSync(root, { recursive: true, force: true }));
        execFileSync('git', ['init', '--quiet'], { cwd: root, env: gitEnvironment() });

        expect(headOf(root)).toBe('0000000');
    });

    it('stops where git refuses to answer: that is not a checkout without a commit', () => {
        const root = mkdtempSync(path.join(os.tmpdir(), 'order-seed-'));
        onTestFinished(() => rmSync(root, { recursive: true, force: true }));

        expect(() => headOf(root)).toThrow(`git cannot name the commit of ${root}`);
    });
});
