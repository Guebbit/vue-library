/**
 * `scripts/ci/known-until.ts` — which written-down dates it reads, when one warns, and that a passed
 * one is red only for the weekly workflow.
 */
// @vitest-environment node
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { scratchFolder } from '../../../support/unit/made-up-css-ui';
import { expiriesIn, judgeExpiries } from '../../../../scripts/ci/known-until';

describe('expiriesIn', () => {
    it('reads every `known-until` comment, indented or behind code, and passes over none', () => {
        const file = [
            '# known-until: 2027-01-31',
            'updates:',
            '    # known-until: 2027-03-31 TypeScript 7 has no JS API',
            '    - dependency-name: vite # known-until: 2027-05-31 a fault',
            '    - known-until: 2020-01-01',
            '    # known-until:'
        ].join('\n');

        expect(expiriesIn('a.yml', file)).toEqual([
            { label: 'a.yml:1', date: '2027-01-31' },
            { label: 'a.yml:3 TypeScript 7 has no JS API', date: '2027-03-31' },
            { label: 'a.yml:4 a fault', date: '2027-05-31' },
            // Not readable: the judge refuses these two.
            { label: 'a.yml:5', date: '- known-until: 2020-01-01' },
            { label: 'a.yml:6', date: '# known-until:' }
        ]);
    });
});

/** One written-down date. */
const at = (date: string) => [{ label: 'f: x', date }];

describe('judgeExpiries', () => {
    it('is silent more than 14 days ahead', () => {
        expect(judgeExpiries(at('2027-01-15'), '2026-12-31')).toEqual({
            unreadable: [],
            expired: [],
            close: []
        });
    });

    it('warns from 14 days ahead, and on the day itself', () => {
        expect(judgeExpiries(at('2027-01-14'), '2026-12-31').close).toEqual([
            'f: x: expires on 2027-01-14 (14 days).'
        ]);
        expect(judgeExpiries(at('2026-12-31'), '2026-12-31').close).toHaveLength(1);
    });

    it('has expired the day after the date', () => {
        expect(judgeExpiries(at('2026-12-30'), '2026-12-31').expired).toEqual([
            'f: x: expired on 2026-12-30. Fix it, or renew the date on purpose.'
        ]);
    });

    it('names a value that is not a date instead of passing it', () => {
        expect(judgeExpiries(at('soon'), '2026-12-31').unreadable).toEqual([
            'f: x: "soon" is not a YYYY-MM-DD date'
        ]);
    });
});

/** Runs the script over one file, and gives its exit code and all it said. */
const run = (date: string, ...options: string[]) => {
    const folder = scratchFolder({ 'dependabot.yml': `# known-until: ${date} a reason\n` });
    const { status, stdout, stderr } = spawnSync(
        path.join(ROOT, 'node_modules/.bin/tsx'),
        [path.join(ROOT, 'scripts/ci/known-until.ts'), folder, ...options],
        { encoding: 'utf8' }
    );
    return { status, said: stdout + stderr };
};

describe('check:expiry', () => {
    it('only warns of a passed date, and is red with `--strict`', () => {
        const usual = run('2020-01-01');
        const weekly = run('2020-01-01', '--strict');

        expect(usual.said).toContain('warning: .github/dependabot.yml:1 a reason: expired on');
        expect(usual.status).toBe(0);
        expect(weekly.said).toContain('[expiry] .github/dependabot.yml:1 a reason: expired on');
        expect(weekly.status).toBe(1);
    });

    it('is red for a date nobody can read, green for one far ahead', () => {
        expect(run('soon').status).toBe(1);
        expect(run('2999-01-01', '--strict').status).toBe(0);
    });
});
