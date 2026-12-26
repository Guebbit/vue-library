/**
 * `scripts/docs/repo-references.ts` — the set of files every reference check resolves against.
 *
 * `repoTargets`: what a citation may resolve to, and what it may not.
 * `allowed`:        the paths a clean checkout legitimately lacks.
 */
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { gitEnvironment } from '../../../../scripts/git-base';
import { allowed, repoTargets } from '../../../../scripts/docs/repo-references';

/** `execFile` without blocking the event loop. */
const run = promisify(execFile);

describe('repoTargets', () => {
    /** A scratch repo, so the case controls exactly which files exist. */
    let root: string;

    beforeEach(async () => {
        root = await mkdtemp(path.join(os.tmpdir(), 'repo-references-'));
        // git: an empty repo, then stage files — `ls-files` lists the index, no commit needed.
        await run('git', ['init', '--quiet'], { cwd: root, env: gitEnvironment() });
        for (const file of ['.gitignore', 'src/kept.ts']) {
            await mkdir(path.dirname(path.join(root, file)), { recursive: true });
            await writeFile(path.join(root, file), 'dist\n');
        }
        await run('git', ['add', '.'], { cwd: root, env: gitEnvironment() });
    });

    afterEach(() => rm(root, { recursive: true, force: true }));

    it('resolves a tracked source file', () => {
        expect(repoTargets(root).targets.has('src/kept.ts')).toBe(true);
    });

    it('does not resolve a file deleted from the tree but not yet staged', async () => {
        await rm(path.join(root, 'src/kept.ts'));

        expect(repoTargets(root).targets.has('src/kept.ts')).toBe(false);
    });

    it('resolves a new file nobody staged, but not an ignored one', async () => {
        await writeFile(path.join(root, 'src/new.ts'), '');
        await mkdir(path.join(root, 'dist'));
        await writeFile(path.join(root, 'dist/built.js'), '');
        const { targets, roots } = repoTargets(root);

        expect(targets.has('new.ts')).toBe(true);
        expect(targets.has('built.js')).toBe(false);
        expect([...roots].toSorted()).toEqual(['.gitignore', 'src']);
    });

    it('resolves a folder, and only root names count as roots', () => {
        const { targets, roots } = repoTargets(root);

        expect(targets.has('src')).toBe(true);
        expect(roots.has('kept.ts')).toBe(false);
    });
});

describe('allowed', () => {
    it('accepts a directory on the way to an allowlisted prefix', () => {
        expect(allowed('reports')).toBe(true);
        expect(allowed('reports/mutation')).toBe(true);
    });

    it('refuses a path that is neither allowlisted nor on the way to one', () => {
        expect(allowed('src/gone.ts')).toBe(false);
    });
});
