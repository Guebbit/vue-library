/**
 * Where a css variable starts, read from the tables of css-ui's pages.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import type { ApiFile } from '../../../../scripts/docs/api/types';
import { parseStarts, readStarts } from '../../../../scripts/docs/api/starts';
import { ROOT } from '../../../../scripts/docs/repo-references';

const api = import.meta.glob<ApiFile>('/docs/generated/api/*.json', {
    eager: true,
    import: 'default'
});

describe('a table of css-ui', () => {
    it('gives the last cell by the full name of the variable', () => {
        const starts = parseStarts(
            [
                '| Variable | Sass | Default |',
                '| --- | --- | --- |',
                '| `--thing-gap` | `$gap` | `8px` |',
                '| `--thing-a`, `--thing-b` | – | `1` |',
                '| `--thing-side` | `left\\|right` | `left\\|right` |',
                '| `--thing-none` | `$none` | `null`: the colour of the text |',
                '| `--thing-empty` | `$empty` | `null` |',
                'The text about `--thing-text`.'
            ].join('\n')
        );

        expect(Object.fromEntries(starts)).toEqual({
            '--thing-gap': '`8px`',
            '--thing-a': '`1`',
            '--thing-b': '`1`',
            '--thing-side': '`left|right`',
            '--thing-none': 'the colour of the text'
        });
    });

    it('gives the engaged colours too, where the words of the row name them', () => {
        const starts = parseStarts(
            [
                '| `--thing-main-color`<br>`--thing-on-main-color` | Colour. With `active-` before `main` or `on`: the engaged ones | the role |',
                '| `--other-main-color` | Colour while active | the role |'
            ].join('\n')
        );

        expect(Object.fromEntries(starts)).toEqual({
            '--thing-main-color': 'the role',
            '--thing-active-main-color': 'the role',
            '--thing-on-main-color': 'the role',
            '--thing-active-on-main-color': 'the role',
            '--other-main-color': 'the role'
        });
    });

    it('gives each name of a row its own value, where the row has one for each', () => {
        const starts = parseStarts(
            [
                '| `--thing-y`, `--thing-x` | Scale | `1`, `2.5` |',
                '| `--thing-fill`, `--thing-text` | Role | `--fill`, `--text`, then `1` |',
                '| `--thing-in`, `--thing-out` | Doors | doors: `--fill`, `--text`, then `1`; else none |',
                '| `--thing-one`, `--thing-two` | Same | `--fill`, then `1` |',
                '| `--a-rest`, `--a-active`, `--b-rest`, `--b-active` | Twice | `0`, `1` |'
            ].join('\n')
        );

        expect(Object.fromEntries(starts)).toEqual({
            '--thing-y': '`1`',
            '--thing-x': '`2.5`',
            '--thing-fill': '`--fill`, then `1`',
            '--thing-text': '`--text`, then `1`',
            '--thing-in': 'doors: `--fill`, then `1`; else none',
            '--thing-out': 'doors: `--text`, then `1`; else none',
            '--thing-one': '`--fill`, then `1`',
            '--thing-two': '`--fill`, then `1`',
            '--a-rest': '`0`',
            '--a-active': '`1`',
            '--b-rest': '`0`',
            '--b-active': '`1`'
        });
    });

    it('does not point to a row by the order of css-ui', () => {
        const page = '| `--thing-popup-main-color` | c | the main and the active colour below |';

        expect(parseStarts(page).get('--thing-popup-main-color')).toBe(
            'the main and the active colour'
        );
    });

    it('names another variable as `vars` does, not as Sass', () => {
        expect(
            parseStarts('| `--thing-active-x` | Shift | `$x * 0.5` |').get('--thing-active-x')
        ).toBe('`x * 0.5`');
    });

    it('says "then" between another variable and the one value used without it', () => {
        const starts = parseStarts(
            [
                '| `--thing-duration` | Time | `--duration`, `0.3s` |',
                '| `--thing-ground` | Ground | `--ground`, `--surface`, then the text turned round |',
                '| `--thing-side` | Side | `24px`, `44px` for a finger |'
            ].join('\n')
        );

        expect(Object.fromEntries(starts)).toEqual({
            '--thing-duration': '`--duration`, then `0.3s`',
            '--thing-ground': '`--ground`, `--surface`, then the text turned round',
            '--thing-side': '`24px`, `44px` for a finger'
        });
    });

    it('is read from the words before it where its cell is empty', () => {
        const starts = parseStarts(
            [
                '| `--thing-fill`, `--thing-text` | fill and text; else the role, else the page |  |',
                '| `--thing-edge` | Private: the card writes it | |'
            ].join('\n')
        );

        expect(Object.fromEntries(starts)).toEqual({
            '--thing-fill': 'the role, else the page',
            '--thing-text': 'the role, else the page'
        });
    });

    it('is not asked for where css-ui has no page', () => {
        expect(readStarts(ROOT, 'atoms', 'no-such-folder').size).toBe(0);
    });

    it('is read from the page that lends the variable, unless the own page has it', () => {
        const starts = readStarts(ROOT, 'atoms', 'input-select');

        expect(starts.get('--input-select-tonal-opacity')).toBe('`12%`');
        // Input's own page: `--error`, then a colour.
        expect(starts.get('--input-select-error-color')).toBe("`--error`, then Input's");
        expect(starts.has('--input-tonal-opacity')).toBe(false);
    });

    it('is read from it too where the page says "under this name too"', () => {
        const starts = readStarts(ROOT, 'atoms', 'input-upload');

        expect(starts.get('--input-upload-tonal-opacity')).toBe('`12%`');
        // Its own page.
        expect(starts.get('--input-upload-dash')).toBe('`8px`');
    });

    it('is not read from a page that is named without lending', () => {
        // "Appearances, sizes and states are Input's": Field links Input, and lends nothing.
        expect(readStarts(ROOT, 'atoms', 'field').has('--field-tonal-opacity')).toBe(false);
    });

    it('is not read from a page that is only named', () => {
        const starts = readStarts(ROOT, 'atoms', 'input');

        expect([...starts.keys()].filter((name) => !name.startsWith('--input-'))).toEqual([]);
    });
});

/** css-ui's pages, as text. */
const pages = Object.values(
    import.meta.glob<string>('/tests/reference/css-ui/components/**/*.md', {
        eager: true,
        query: '?raw',
        import: 'default'
    })
);

/** The variables that stand alone in the first cell of their row, with or without their Sass name. */
const alone = new Set(
    pages.flatMap((text) =>
        [...text.matchAll(/^\| `(--[\w-]+)`(?:<br>`\$[\w-]+`)? \|/gm)].map(([, name]) => name)
    )
);

/**
 * Whether a start is a list with a value for each of several variables. `24px`, `44px` for a finger:
 * words after the last one make it the values of one variable. So does a last "then" where the
 * variable has its row for itself: that is a chain, each used without the one before.
 */
const isForSeveral = (start: string, isAlone: boolean): boolean =>
    /^`[^`]+`(?:, `[^`]+`)+(?:$|, then )/.test(start) && !(isAlone && start.includes(', then '));

describe('the data of the site', () => {
    const variables = Object.values(api)
        .filter(({ folder }) => folder !== 'fixture')
        .flatMap(({ components }) => components)
        .flatMap(({ name, variables: own }) =>
            own.map(({ css, start }) => ({ of: `${name} ${css}`, css, start }))
        );

    it('has a start for every variable of every component', () => {
        expect(variables.length).toBeGreaterThan(300);
        expect(variables.filter(({ start }) => !start).map(({ of }) => of)).toEqual([]);
    });

    it('has no list of values that belong to several variables', () => {
        const several = variables.filter(({ css, start = '' }) =>
            isForSeveral(start, alone.has(css))
        );

        expect(several.map(({ of, start }) => `${of}: ${start}`)).toEqual([]);
    });

    it.each<[string, boolean, boolean]>([
        ['`--ground`, `--surface`, then the text turned round', true, false],
        ['`--fill`, `--text`, then `1`', false, true],
        ['`1`, `2.5`', true, true],
        ['`24px`, `44px` for a finger', false, false]
    ])('reads %s, alone in its row: %s, as a list for several: %s', (start, isAlone, expected) => {
        expect(isForSeveral(start, isAlone)).toBe(expected);
    });
});
