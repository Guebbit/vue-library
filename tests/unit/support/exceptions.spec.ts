/**
 * The accepted differences, both ways: each kind does its one job, and turns red when nothing needs
 * it any more. The records are made here; none of them is a real one.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import type { ExampleException } from '../../../docs/examples/types';
import { checkCoverage, classesIn } from '../../support/examples/coverage';
import {
    checkRecords,
    correctReference,
    type ExampleNames,
    exceptionsFor,
    judgeAxe,
    judgeMarkup,
    judgePixels,
    judgeStyles,
    unusedAdds
} from '../../support/examples/exceptions';
import type { AddedAttribute } from '../../support/examples/normalise';

/** What every record says. */
const SAID = {
    example: 'button-default',
    region: 'icon',
    reason: 'why',
    endsWhen: 'when',
    accepted: { by: 'architect', on: '2026-12-25' }
} as const;

/** The files the records speak of. */
const FILES: ExampleNames[] = [
    {
        file: 'button-default',
        kind: 'compared',
        regions: ['default', 'icon'],
        reference: ['default', 'icon', 'old']
    },
    { file: 'button-whole', kind: 'compared', regions: [''], reference: [''] },
    { file: 'vue-toggle', kind: 'vue', regions: [''], reference: [] }
];

/** An `adds` record. */
const adds = (tag: string, attributes: string[], place: object = {}): ExampleException => ({
    ...SAID,
    ...place,
    check: 'adds',
    tag,
    attributes
});

/** A `markup` record. */
const markup = (from: string, to: string): Extract<ExampleException, { check: 'markup' }> => ({
    ...SAID,
    check: 'markup',
    from,
    to,
    count: 1
});

/** Whether a comparison passes: the same text, and nothing to say. */
const passes = ({ reference, current, problems }: ReturnType<typeof judgeMarkup>): boolean =>
    reference === current && problems.length === 0;

describe('the records themselves', () => {
    it('pass when they are right', () => {
        const records: ExampleException[] = [
            markup('<i>', ''),
            adds('time', ['role', 'aria-label'], { example: '*', region: undefined }),
            { ...SAID, region: 'old', check: 'region' },
            { ...SAID, example: 'button-whole', region: undefined, check: 'pixels', maxRatio: 0.1 },
            {
                ...SAID,
                example: 'vue-toggle',
                region: undefined,
                check: 'axe',
                rule: 'x',
                surface: 'dark',
                count: 1
            }
        ];

        expect(checkRecords(records, FILES)).toEqual([]);
    });

    it.each<[string, ExampleException, string]>([
        [
            'an example that does not exist',
            { ...SAID, example: 'button-gone', check: 'region' },
            'there is no such example'
        ],
        ['an empty reason', { ...SAID, reason: ' ', check: 'region' }, '`reason` is empty'],
        ['an empty `from`', markup('', '<b>'), '`from` is empty'],
        ['no attribute at all', adds('a', []), '`attributes` is empty'],
        [
            'an empty date',
            { ...SAID, accepted: { by: 'user', on: '' }, check: 'region' },
            '`accepted.on` is empty'
        ],
        [
            'no region where the file has some',
            { ...SAID, region: undefined, check: 'pixels', maxRatio: 0.1 },
            'say which region, one of default, icon'
        ],
        [
            'a region our file does not have',
            { ...SAID, region: 'gone', check: 'pixels', maxRatio: 0.1 },
            'our file has no such region'
        ],
        [
            'a file that is not compared',
            { ...SAID, example: 'vue-toggle', region: undefined, check: 'pixels', maxRatio: 0.1 },
            'is not compared with css-ui'
        ],
        [
            'a `region` css-ui no longer has',
            { ...SAID, region: 'gone', check: 'region' },
            'css-ui no longer has the region'
        ],
        [
            'a `region` our file has',
            { ...SAID, region: 'icon', check: 'region' },
            'our file has the region'
        ],
        [
            "`'*'` with another check than `adds`",
            { ...SAID, example: '*', region: undefined, check: 'pixels', maxRatio: 0.1 },
            'is for `adds` only'
        ],
        ["`'*'` with a region", adds('a', ['role'], { example: '*' }), 'takes no region'],
        [
            'an attribute that may not be added',
            adds('a', ['href']),
            '`href` on <a> cannot be added'
        ],
        ['`value` on another tag', adds('button', ['value']), '`value` on <button> cannot be added']
    ])('are red: %s', (_, record, message) => {
        expect(checkRecords([record], FILES).join('\n')).toContain(message);
    });

    it('allow `value` on an `input`', () => {
        expect(checkRecords([adds('input', ['value'])], FILES)).toEqual([]);
    });

    it('are red when two share a place, a single one and one for the whole folder too', () => {
        const single = adds('a', ['role', 'aria-label']);
        const whole = adds('a', ['aria-label'], { example: '*', region: undefined });

        expect(checkRecords([single, single], FILES)).toHaveLength(2);
        expect(checkRecords([markup('<i>', '<b>'), markup('<i>', '<u>')], FILES)).toHaveLength(1);
        for (const records of [
            [single, whole],
            [whole, single]
        ])
            expect(checkRecords(records, FILES)).toEqual([
                'two exceptions for one place: button-default#icon adds aria-label on <a>. Keep one'
            ]);
    });

    it('reach the drawing they name, and with `*` every one', () => {
        const [single, whole] = [adds('a', ['role']), adds('b', ['role'], { example: '*' })];
        const records = [single, whole];

        expect(exceptionsFor(records, 'button-default', 'icon')).toEqual([single, whole]);
        expect(exceptionsFor(records, 'button-default', 'default')).toEqual([whole]);
        expect(exceptionsFor(records, 'button-whole', '')).toEqual([whole]);
    });
});

describe('`markup`', () => {
    const html = '<ul><li></li></ul>';

    const ours = '<ul><li></li><li></li></ul>';

    const right = markup('<li></li>', '<li></li><li></li>');

    it("changes css-ui's text before anything is compared", () => {
        expect(passes(judgeMarkup(html, ours, [right]))).toBe(true);
        expect(correctReference(html, [right])).toEqual({ html: ours, problems: [] });
        expect(passes(judgeMarkup(html, ours, []))).toBe(false);
    });

    it('is red when its text is not there as often as it says', () => {
        const { problems } = judgeMarkup(html, ours, [{ ...right, count: 2 }]);

        expect(problems[0]).toContain("is 1 times in css-ui's region, not 2");
    });

    it('is red, and called unused, when both sides are equal without it', () => {
        const { problems } = judgeMarkup(ours, ours, [markup('<ul>', '<ul class="">')]);

        expect(problems).toEqual([
            'exception `markup` for button-default#icon is unused: both sides are equal without it. Take it out'
        ]);
    });

    it('is red when both sides still differ with it', () => {
        const { reference, current } = judgeMarkup(html, ours, [markup('<li></li>', '<li>x</li>')]);

        expect(current).not.toBe(reference);
    });
});

describe('`text`', () => {
    const html = '<p>Use <code>a-class</code>.</p>';

    const ours = '<p>Use <code>aProp</code>.</p>';

    const right: ExampleException = {
        ...markup('Use <code>a-class</code>', 'Use <code>aProp</code>'),
        check: 'text'
    };

    it('changes the words, and is called unused without need', () => {
        expect(passes(judgeMarkup(html, ours, [right]))).toBe(true);
        expect(
            judgeMarkup(html, html, [{ ...right, from: '.</p>', to: '!</p>' }]).problems
        ).toEqual([expect.stringContaining('exception `text` for button-default#icon is unused')]);
    });

    it('is refused when it changes a tag too', () => {
        expect(checkRecords([right], FILES)).toEqual([]);
        expect(checkRecords([{ ...right, to: 'Use <b>aProp</b>' }], FILES)).toEqual([
            expect.stringContaining('It may differ in text only')
        ]);
    });
});

describe('`adds`', () => {
    const record = adds('time', ['role', 'aria-label']);

    const plain = '<p><time>1</time></p>';

    const added = '<p><time role="img" aria-label="one">1</time></p>';

    it('takes the attributes off ours, and says where and what they were', () => {
        const result = judgeMarkup(plain, added, [record]);

        expect(passes(result)).toBe(true);
        expect(result.added).toMatchObject([
            { attribute: 'role', value: 'img', place: 'p > time' },
            { attribute: 'aria-label', value: 'one', place: 'p > time' }
        ]);
    });

    it('leaves the same attribute on another tag a difference', () => {
        const { reference, current } = judgeMarkup(
            '<b>x</b><time>1</time>',
            '<b role="img">x</b><time role="img" aria-label="one">1</time>',
            [record]
        );

        expect(reference).toContain('<b>');
        expect(current).toContain('<b role="img">');
        expect(current).toContain('<time>');
    });

    it('leaves an attribute it does not name a difference', () => {
        const ours = added.replace('role', 'title="x" role');

        expect(judgeMarkup(plain, ours, [record]).current).toContain('<time title="x">');
    });

    it('is red, attribute by attribute, when css-ui has the same value', () => {
        const css = '<p><time role="img">1</time></p>';
        const { reference, current, problems } = judgeMarkup(css, added, [record]);

        expect(current).toBe(reference);
        expect(problems).toEqual([
            'exception `adds` for button-default#icon is unused: no <time> gains `role` any more. Take it out'
        ]);
    });

    it('is red with both values when css-ui has another one', () => {
        const css = '<p><time role="note">1</time></p>';
        const { problems } = judgeMarkup(css, added, [record]);

        expect(problems[0]).toBe('p > time: css-ui has role="note", ours "img"');
    });

    it('takes `value` off an `input`, and no forbidden attribute off anything', () => {
        const input = judgeMarkup('<input>', '<input value="1">', [adds('input', ['value'])]);
        const button = judgeMarkup('<button></button>', '<button value="1"></button>', [
            adds('button', ['value'])
        ]);
        const link = judgeMarkup('<a></a>', '<a target="x"></a>', [adds('a', ['target'])]);

        expect(passes(input)).toBe(true);
        expect(button.current).not.toBe(button.reference);
        expect(link.current).not.toBe(link.reference);
    });

    it('keeps the numbers of other ids when it takes an `aria-labelledby` off', () => {
        const css = '<div><h2>T</h2><label for="a"></label><input id="a"></div>';
        const ours =
            '<div aria-labelledby="v-0"><h2 id="v-0">T</h2><label for="v-1"></label><input id="v-1"></div>';

        expect(passes(judgeMarkup(css, ours, [adds('div', ['aria-labelledby'])]))).toBe(true);
    });

    describe('for the whole folder', () => {
        const whole = adds('time', ['role'], { example: '*', region: undefined });

        /** What three examples of a folder take off, as the folder's own test collects it. */
        const addedIn = (ours: string[]): AddedAttribute[] =>
            ours.flatMap((html) => judgeMarkup(plain, html, [whole]).added);

        it('is used when one example of three needs it', () => {
            const one = '<p><time role="img">1</time></p>';

            expect(unusedAdds([whole], addedIn([plain, one, plain]))).toEqual([]);
        });

        it('is unused when none does, and no single drawing says so', () => {
            expect(unusedAdds([whole], addedIn([plain, plain, plain]))).toEqual([
                'exception `adds` for * is unused: no <time> gains `role` any more. Take it out'
            ]);
            expect(judgeMarkup(plain, plain, [whole]).problems).toEqual([]);
        });
    });
});

describe('`style`', () => {
    const record: ExampleException = {
        ...SAID,
        check: 'style',
        part: 'button',
        property: 'radius'
    };

    const radius = { part: 'button', property: 'radius' };

    const fill = { part: 'button', property: 'fill' };

    it('takes its own difference out and no other', () => {
        expect(judgeStyles([radius, fill], [record])).toEqual({ left: [fill], unused: [] });
    });

    it('is unused when that part no longer differs', () => {
        const { left, unused } = judgeStyles([fill], [record]);

        expect(left).toEqual([fill]);
        expect(unused[0]).toContain('is unused: button · radius no longer differs');
    });
});

describe('`pixels`', () => {
    const records: ExampleException[] = [{ ...SAID, check: 'pixels', maxRatio: 0.01 }];

    it.each([
        ['within the limit, without a record', 0.001, [], false, 0],
        ['above the limit, without a record', 0.0011, [], true, 0],
        ['up to what is accepted', 0.01, records, false, 0],
        ['above what is accepted', 0.011, records, true, 0],
        ['within the limit, with a record nobody needs', 0.001, records, false, 1]
    ])('%s', (_, ratio, given, isTooMuch, unused) => {
        const judged = judgePixels(ratio, 0.001, given);

        expect(judged.isTooMuch).toBe(isTooMuch);
        expect(judged.unused).toHaveLength(unused);
    });
});

/** Failures of one rule. */
const failures = (count: number, rule = 'color-contrast') =>
    Array.from({ length: count }, (_, index) => ({
        rule,
        element: `<b>${index}</b>`,
        message: 'too faint'
    }));

/** An `axe` record for the light surface. */
const accept = (count: number): ExampleException[] => [
    { ...SAID, check: 'axe', rule: 'color-contrast', surface: 'light', count }
];

/** Judges three failures of ours beside one of css-ui's. */
const judgeThree = (accepted: number) =>
    judgeAxe(failures(3), failures(1), accept(accepted), 'light');

describe('`axe`', () => {
    it("passes what css-ui's own region fails too, and no more often", () => {
        expect(judgeAxe(failures(2), failures(2), [], 'light')).toEqual({
            problems: [],
            unused: []
        });
        expect(judgeAxe(failures(2), failures(1), [], 'light').problems[0]).toBe(
            'axe color-contrast on light: ours 2, css-ui 1'
        );
        expect(
            judgeAxe(failures(1), failures(1, 'target-size'), [], 'light').problems.join('\n')
        ).toContain('<b>0</b> too faint');
    });

    it('accepts exactly the number it says, css-ui`s own included', () => {
        expect(judgeThree(3)).toEqual({ problems: [], unused: [] });
        expect(judgeThree(2).problems[0]).toBe(
            'axe color-contrast on light: ours 3, css-ui 1, accepted 2'
        );
        expect(judgeThree(4).problems).not.toEqual([]);
    });

    it('is for one surface', () => {
        const { problems, unused } = judgeAxe(failures(1), [], accept(1), 'dark');

        expect(problems).not.toEqual([]);
        expect(unused).toEqual([]);
    });

    it('is unused when ours fails no more often than css-ui', () => {
        const { problems, unused } = judgeAxe(failures(1), failures(1), accept(1), 'light');

        expect(problems).toEqual([]);
        expect(unused[0]).toContain('is unused');
    });
});

/** The three places a class may be drawn. */
const drawn = (compared: string[], ours: string[], reference: string[]) => ({
    compared: new Set(compared),
    ours: new Set(ours),
    reference: new Map(reference.map((name) => [name, 'button-tonal-default.html']))
});

describe('the classes of the options', () => {
    const tables = [
        {
            name: 'UiButton.options.ts',
            table: { variant: { filled: null, tonal: 'button-tonal' }, block: { true: 'a b' } }
        }
    ];

    it('are all drawn by a compared example or one of ours', () => {
        expect(checkCoverage(tables, drawn(['button-tonal', 'a'], ['b'], ['a']))).toEqual([]);
    });

    it('are named when the only example of one is gone', () => {
        expect(checkCoverage(tables, drawn(['a', 'b'], [], []))).toEqual([
            'UiButton.options.ts · variant "tonal" writes the class "button-tonal", and no example draws it: add an `ours-` file'
        ]);
    });

    it('may not be only in ours when css-ui draws them', () => {
        const [problem] = checkCoverage(
            tables,
            drawn(['a', 'b'], ['button-tonal'], ['button-tonal'])
        );

        expect(problem).toContain('which css-ui draws in button-tonal-default.html');
    });

    it('are read from html', () => {
        expect(classesIn('<b class="a  b"><i data-class="c" class="d"></i></b>')).toEqual([
            'a',
            'b',
            'd'
        ]);
    });
});
