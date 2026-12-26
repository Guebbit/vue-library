/**
 * @module
 * Where each css variable of a css-ui component starts, read from the "Default" column of css-ui's
 * own page: its css states the values in no single readable place.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** css-ui's pages, copied with its examples. */
const PAGES = 'tests/reference/css-ui/components';

/** A row of the table: its first cell holds the names, its last one the value, the one before it words. */
const ROW = /^\|(?<names>[^|]*`--[^|]*)\|(?:.*\|)?(?<words>[^|]*)\|(?<start>[^|]*)\|\s*$/;

/**
 * The sentence that lends the rest of another page's table, under this page's prefix: "Every other
 * variable of [Input](…) exists here under `--input-select-`", "Every [variable of Input](…) exists
 * under this name too".
 */
const LENT =
    /Every (?:other variable of \[[^\]]+\]|\[variable of [^\]]+\])\(\/components\/(?<level>[\w-]+)\/(?<folder>[\w-]+)#variables\) exists (?:here under `|under this name too)/;

/** What an empty last cell leaves to the words: "the fill; else the role, else the page". */
const ELSE = /; else (?<start>.+)$/;

/** Words that name two more variables: "With `active-` before `main` or `on`: the engaged ones". */
const ENGAGED_TOO = 'With `active-` before `main` or `on`';

/** Where that `active-` goes: `--thing-main-color`, `--thing-on-main-color`. */
const ROLE_NAME = /-(?=(?:on-)?main-color$)/;

/** Another variable and the one value used without it: "`--duration`, `0.3s`". */
const FALLBACK = /^(`--[^`]+`), (`[^`-][^`]*`)$/;

/** A list of values, with what stands before and after it: "doors: `--a`, `--b`, then `1`". */
const LIST = /^(?<before>[^`]*)(?<values>`[^`]+`(?:, `[^`]+`)+)(?<after>.*)$/s;

/**
 * The value of each name of a row: its own where the row lists several, else the same. Two values
 * for four names are "at rest, engaged" of two things.
 */
const share = (start: string, count: number): string[] => {
    const { before = '', values = '', after = '' } = LIST.exec(start)?.groups ?? {};
    const each = values.split(', ');
    return Array.from({ length: count }, (_, index) =>
        each.length > 1 && count % each.length === 0
            ? `${before}${each[index % each.length]}${after}`
            : start
    );
};

/**
 * Reads the starting values from the text of a css-ui page. Several names in one row have a value
 * each, or share the one there is. An empty cell is read from the words before it. Another variable is named as in `vars`, without Sass's `$`.
 *
 * @param text - the page
 * @returns Markdown by the variable's full name; a row without a value is left out
 */
export const parseStarts = (text: string): Map<string, string> => {
    const starts = new Map<string, string>();
    // A bar inside a cell is written `\|`.
    for (const line of text.replaceAll(String.raw`\|`, '\0').split('\n')) {
        const row = ROW.exec(line)?.groups;
        // `null` is Sass's word for "not set": what follows it says what is used then.
        const cell = row?.start.trim() || ELSE.exec(row?.words.trim() ?? '')?.groups!.start;
        const start = cell
            ?.replaceAll('\0', '|')
            .replace(/^`null`(?::\s*)?/, '')
            .replaceAll(/\$(?=[a-z])/g, '')
            // The order of css-ui's rows: ours has another one, and the words are enough.
            .replace(/(?<= colour) below$/, '');
        if (!row || !start) continue;
        const names = row.names.match(/--[\w-]+/g)!;
        const values =
            names.length === 1
                ? [start.replace(FALLBACK, '$1, then $2')]
                : share(start, names.length);
        const hasEngaged = row.words.includes(ENGAGED_TOO);
        for (const [index, name] of names.entries()) {
            starts.set(name, values[index]);
            if (hasEngaged && ROLE_NAME.test(name))
                starts.set(name.replace(ROLE_NAME, '-active-'), values[index]);
        }
    }
    return starts;
};

/**
 * The starting values of a folder; empty for one css-ui has no page of. Where the page says that every
 * other variable of a second page exists here too, those are read from there and named as here.
 *
 * @param root - the repo root
 * @param level - css-ui's folder of the level, `atoms`
 * @param folder - `button`
 */
export const readStarts = (root: string, level: string, folder: string): Map<string, string> => {
    const page = path.join(root, PAGES, level, `${folder}.md`);
    if (!existsSync(page)) return new Map<string, string>();
    const text = readFileSync(page, 'utf8');
    const own = parseStarts(text);
    const lent = LENT.exec(text)?.groups;
    if (!lent) return own;
    const rename = (words: string): string =>
        words.replaceAll(`--${lent.folder}-`, () => `--${folder}-`);
    const others = [...readStarts(root, lent.level, lent.folder)].map(
        ([name, start]) => [rename(name), rename(start)] as const
    );
    // What the page itself says comes last, so it wins.
    return new Map([...others, ...own]);
};
