/**
 * What a page with many components prints once for most of them, and that nothing gets lost by it.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { type Rows, shareRows } from '../../../../docs/.vitepress/theme/markdown/shared-rows';

/** A component whose one table `t` has a row of one cell per word. */
const withRows = (name: string, words: string): [string, Rows] => [
    name,
    {
        t: words
            .split(' ')
            .filter(Boolean)
            .map((word) => [word])
    }
];

/** The words of the table again. */
const wordsOf = ({ t = [] }: Rows): string => t.map(([word]) => word).join(' ');

describe('the rows that components share', () => {
    it('are taken out where more than half have them, those of all first', () => {
        const { shared, own } = shareRows([
            withRows('A', 'x1 x2 x3 all a'),
            withRows('B', 'x1 x2 x3 all'),
            withRows('C', 'x1 x2 x3 all c'),
            withRows('D', 'all c')
        ]);

        expect(shared.map(({ names, rows }) => [names.join(''), wordsOf(rows)])).toEqual([
            ['ABCD', 'all'],
            ['ABC', 'x1 x2 x3']
        ]);
        expect(own.map(([name, rows]) => [name, wordsOf(rows)])).toEqual([
            ['A', 'a'],
            ['B', ''],
            ['C', 'c'],
            ['D', 'c']
        ]);
    });

    it('stay with their components when they are few', () => {
        const { shared, own } = shareRows([
            withRows('A', 'x1 x2'),
            withRows('B', 'x1 x2'),
            withRows('C', 'c')
        ]);

        expect(shared).toEqual([]);
        expect(own.map(([, rows]) => wordsOf(rows))).toEqual(['x1 x2', 'x1 x2', 'c']);
    });

    it('are the same only when every cell is, and their table', () => {
        const { shared } = shareRows([
            ['A', { t: [['x', 'one']], u: [['y']] }],
            ['B', { t: [['x', 'two']], u: [] }],
            ['C', { t: [['y']], u: [] }]
        ]);

        expect(shared).toEqual([]);
    });

    it('leave out a component without a row, in the end too', () => {
        const { shared, own } = shareRows([
            withRows('A', 'x1 x2 x3'),
            withRows('B', 'x1 x2 x3'),
            withRows('C', '')
        ]);

        expect(shared).toHaveLength(1);
        expect(own.map(([name]) => name)).toEqual(['A', 'B']);
    });
});
