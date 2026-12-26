/**
 * `scripts/ci/known-until.ts` — which written-down dates it reads, and when one warns or fails.
 */
import { describe, expect, it } from 'vitest';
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
            failures: [],
            warnings: []
        });
    });

    it('warns from 14 days ahead, and on the day itself', () => {
        expect(judgeExpiries(at('2027-01-14'), '2026-12-31').warnings).toEqual([
            'f: x: expires on 2027-01-14 (14 days).'
        ]);
        expect(judgeExpiries(at('2026-12-31'), '2026-12-31').warnings).toHaveLength(1);
    });

    it('fails the day after the date', () => {
        expect(judgeExpiries(at('2026-12-30'), '2026-12-31').failures).toEqual([
            'f: x: expired on 2026-12-30. Fix it, or renew the date on purpose.'
        ]);
    });

    it('fails a value that is not a date instead of passing it', () => {
        expect(judgeExpiries(at('soon'), '2026-12-31').failures).toEqual([
            'f: x: "soon" is not a YYYY-MM-DD date'
        ]);
    });
});
