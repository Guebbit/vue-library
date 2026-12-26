/**
 * `scripts/docs/check-references.ts`, run as `check:docs-links` runs it, in a throw-away project:
 * what a page may claim, and that a sweep which reads nothing is red.
 */
// @vitest-environment node
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { gitEnvironment } from '../../../../scripts/git-base';

describe('check-references', () => {
    let project: string;

    /** Writes one file of the throw-away project. */
    const write = (file: string, text: string) => {
        mkdirSync(path.dirname(path.join(project, file)), { recursive: true });
        writeFileSync(path.join(project, file), text);
    };

    /** Runs the project's own copy of the script: it finds its root from where it lies. */
    const run = () =>
        spawnSync(path.join(ROOT, 'node_modules/.bin/tsx'), ['scripts/docs/check-references.ts'], {
            cwd: project,
            encoding: 'utf8',
            env: gitEnvironment()
        });

    beforeEach(() => {
        project = mkdtempSync(path.join(os.tmpdir(), 'check-references-'));
        cpSync(path.join(ROOT, 'scripts'), path.join(project, 'scripts'), { recursive: true });
        symlinkSync(path.join(ROOT, 'node_modules'), path.join(project, 'node_modules'));
        write('.gitignore', 'node_modules\nscripts\n');
        write('package.json', '{ "scripts": { "build": "x" } }');
        write('src/index.ts', '// npm run build, docs/guide/a.md#first\n');
        write(
            'docs/guide/a.md',
            '# A\n\n## First\n\n`src/index.ts`, `npm run build`, `text/html`\n'
        );
        execFileSync('git', ['init', '--quiet'], { cwd: project, env: gitEnvironment() });
    });

    afterEach(() => {
        rmSync(project, { recursive: true, force: true });
    });

    it('passes a page whose claims all hold', () => {
        const { status, stdout, stderr } = run();

        expect(stderr).toBe('');
        expect(stdout).toContain('1 pages, 1 references, 0 matching nothing');
        expect(status).toBe(0);
    });

    it('judges a link after a block that shows another block, and none inside it', () => {
        write(
            'docs/b.md',
            [
                '# B',
                '````md',
                '```md',
                '[inside](guide/a.md#gone-inside)',
                '````',
                '[after](guide/a.md#gone-after)',
                ''
            ].join('\n')
        );
        const { stderr, status } = run();

        expect(stderr).toContain('gone-after');
        expect(stderr).not.toContain('gone-inside');
        expect(status).toBe(1);
    });

    it('names each claim that does not hold', () => {
        write(
            'docs/b.md',
            [
                '`src/gone.ts` and `docs/guide/a.md#gone`',
                '[a](guide/a.md#nowhere)',
                'npm run nothing',
                '`src/your-app.ts` <!-- doc-paths:ignore -->'
            ].join('\n')
        );
        write('src/index.ts', '// npm run gone, docs/guide/a.md#second\n');
        const { status, stderr } = run();

        expect(stderr.trimEnd().split('\n').slice(0, -1)).toEqual([
            '  docs/b.md: src/gone.ts',
            '  docs/b.md: docs/guide/a.md#gone',
            '  docs/b.md: link guide/a.md#nowhere',
            '  docs/b.md: `npm run nothing` is not a script',
            '  src/index.ts: `npm run gone` is not a script',
            '  outside docs/: src/index.ts: docs/guide/a.md#second'
        ]);
        expect(status).toBe(1);
    });

    it('is red when it finds no page', () => {
        rmSync(path.join(project, 'docs'), { recursive: true });
        const { status, stderr } = run();

        expect(stderr).toContain('Read 0 pages');
        expect(status).toBe(1);
    });
});
