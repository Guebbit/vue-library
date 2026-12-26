/**
 * The model of the theme editor: what it reads and refuses, its contrast, its advice, its files. And
 * the script in the head of the site, which is built from it.
 */
// @vitest-environment node
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createContext, runInContext } from 'node:vm';
import postcss from 'postcss';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ROLES, siteCssOf } from '../../../../docs/.vitepress/theme/editor/line';
import {
    type Advice,
    adviceFor,
    bestText,
    checksOf,
    contrast,
    countWeak,
    type DarkBy,
    fileOf,
    formatRatio,
    MODES,
    type PageColors,
    pageFromVariables,
    parseTheme,
    readColor,
    type Role,
    schemeOf,
    type Theme,
    TINT,
    variablesOf,
    withEngaged,
    writeTheme
} from '../../../../docs/.vitepress/theme/editor/model';
import ownThemes from '../../../../docs/.vitepress/theme/editor/own-themes.data';
import { PRESETS } from '../../../../docs/.vitepress/theme/editor/presets';
import { buildHeadScript, READER_THEME } from '../../../../scripts/docs/head-script';

const own = ownThemes.load();

const { Harbour: harbour } = PRESETS;

/** Every theme a reader can start from. */
const STARTS: [string, Theme][] = [
    ['This site', own.site],
    ['Getting started', own.gettingStarted],
    ...Object.entries(PRESETS)
];

/** Numbers from 0 to 1 that are the same in each run. https://en.wikipedia.org/wiki/Lehmer_random_number_generator */
const createDice = (seed: number): (() => number) => {
    let state = seed;
    return () => {
        state = (state * 48_271) % 2_147_483_647;
        return state / 2_147_483_647;
    };
};

/** A theme nobody would choose. */
const randomTheme = (seed: number): Theme => {
    const dice = createDice(seed);
    const color = (): string =>
        Math.floor(dice() * 2 ** 24)
            .toString(16)
            .padStart(6, '0');
    const engaged = ROLES.map(() => dice() < 0.5);
    const page = (): PageColors =>
        pageFromVariables(
            Object.fromEntries(
                ROLES.flatMap((role, at) =>
                    [
                        `--${role}`,
                        `--on-${role}`,
                        ...(engaged[at] ? [`--active-${role}`, `--active-on-${role}`] : [])
                    ].map((name) => [name, color()])
                )
            )
        );
    return { light: page(), dark: page() };
};

const RANDOM = Array.from({ length: 200 }, (_, at) => randomTheme(at + 1));

describe('a colour as people write it', () => {
    it.each([
        ['#0af', '00aaff'],
        ['0AF', '00aaff'],
        [' #00aaff ', '00aaff'],
        ['0 170 255', '00aaff'],
        ['0, 170, 255', '00aaff'],
        ['rgb(0, 170, 255)', '00aaff'],
        ['rgb( 0 170 255 )', '00aaff']
    ])('"%s" is read', (text, color) => {
        expect(readColor(text)).toBe(color);
    });

    it.each([
        '',
        '#',
        '#0a',
        '#00aaf',
        '#00aaffcc',
        '0 170',
        '0 170 256',
        'rgb(0 0 0',
        'red',
        '1.5 0 0'
    ])('"%s" is refused', (text) => {
        expect(readColor(text)).toBeUndefined();
    });
});

describe('contrast', () => {
    // The first two by definition, the others as WebAIM's checker and css-ui's guide give them.
    it.each([
        ['000000', 'ffffff', 21],
        ['336699', '336699', 1],
        ['777777', 'ffffff', 4.48],
        ['0000ff', 'ffffff', 8.59],
        ['ff0000', 'ffffff', 4],
        ['005ac8', '18181b', 2.8],
        ['00bcd4', '000000', 9.1],
        ['00bcd4', 'ffffff', 2.3]
    ])('of %s and %s is %d', (one, other, ratio) => {
        const digits = String(ratio).split('.', 2)[1]?.length ?? 0;

        expect(Number(contrast(one, other).toFixed(digits))).toBe(ratio);
        expect(contrast(other, one)).toBe(contrast(one, other));
    });

    it('takes black or white for the better one as the two contrasts say', () => {
        const colors = RANDOM.flatMap((theme) => ROLES.map((role) => theme.dark[role].color));
        const greys = Array.from({ length: 256 }, (_, at) => at.toString(16).padStart(2, '0'));

        const wrong = [...colors, ...greys.map((two) => two.repeat(3))].filter((color) => {
            const other = bestText(color) === '000000' ? 'ffffff' : '000000';
            return contrast(color, bestText(color)) < contrast(color, other);
        });

        expect(wrong).toEqual([]);
    });

    it('of the better of black and white is never under 4.5', () => {
        const colors = RANDOM.flatMap((theme) => ROLES.map((role) => theme.light[role].color));

        expect(colors).toHaveLength(1000);
        expect(colors.filter((color) => contrast(color, bestText(color)) < 4.5)).toEqual([]);
    });

    it('never reads as passed when it failed', () => {
        expect(formatRatio(4.47, 4.5)).toBe('4.4');
        expect(formatRatio(4.52, 4.5)).toBe('4.5');
        expect(formatRatio(2.31, 4.5)).toBe('2.3');
    });
});

describe('the themes to start from', () => {
    it.each(STARTS.slice(1))('%s: every pair can be read, light and dark', (_, theme) => {
        for (const mode of MODES)
            for (const role of ROLES)
                expect(
                    checksOf(theme[mode], role).filter(({ isGood }) => !isGood),
                    `${role}, ${mode}`
                ).toEqual([]);
    });

    it("This site has css-ui's demo colours, and says which are weak", () => {
        const weak = MODES.map((mode) =>
            ROLES.filter((role) => adviceFor(own.site[mode], role).length > 0)
        );

        expect(own.site.light.primary.color).toBe('00bcd4');
        expect(own.site.dark.surface.color).toBe('111111');
        expect(weak).toEqual([['primary', 'secondary', 'success'], ['error']]);
        expect(countWeak(own.site.light)).toBe(3);
    });
});

/** The light page of Harbour with another first role. */
const pageWith = (primary: PageColors['primary']): PageColors => ({
    ...harbour.light,
    primary
});

/** Presses the first button of a role until there is none: text, text under the pointer, shade. */
const cureAll = (
    page: PageColors,
    role: Role
): { presses: number; left: Advice[]; page: PageColors } => {
    let now = page;
    for (let presses = 0; presses < 3; presses += 1) {
        const cure = adviceFor(now, role).find((advice) => advice.cure)?.cure;
        if (!cure) return { presses, left: adviceFor(now, role), page: now };
        now = { ...now, [role]: { ...now[role], ...cure.change } };
    }
    return { presses: 3, left: adviceFor(now, role), page: now };
};

/** Whether black or white can be read on a tint of itself on a ground: on a middle grey neither can. */
const canBeTinted = (ground: string): boolean =>
    [0, 1].some(
        (ink) =>
            ratioOf(
                [ink, ink, ink],
                lightOf(ground).map((part) => part * 0.9 + ink * 0.1)
            ) >= 4.51
    );

/** Red, green and blue, from 0 to 1. */
const lightOf = (hex: string): number[] =>
    [1, 3, 5].map((at) => Number.parseInt(`#${hex}`.slice(at, at + 2), 16) / 255);

/** The formula of WCAG 2.2 once more, so that the model does not judge itself. */
const ratioOf = (one: number[], other: number[]): number => {
    const [low, high] = [one, other]
        .map((color) =>
            color
                .map((part) => (part > 0.04045 ? ((part + 0.055) / 1.055) ** 2.4 : part / 12.92))
                .reduce((sum, part, at) => sum + part * [0.2126, 0.7152, 0.0722][at], 0.05)
        )
        .toSorted((a, b) => a - b);
    return high / low;
};

/** The text on a colour: the chosen one, else the better of black and white. */
const textOn = (hex: string, chosen?: string): number[] => lightOf(chosen ?? bestText(hex));

/** What a reader sees of a role: each text on its ground, as css-ui draws them. */
const seenOf = (page: PageColors, role: Role): Record<string, number> => {
    const { color, text, active, activeText } = page[role];
    const [ground, rest, engaged] = [page.surface.color, color, active ?? color].map((hex) =>
        lightOf(hex)
    );
    return {
        filled: ratioOf(textOn(color, text), rest),
        ...(active && { filledEngaged: ratioOf(textOn(active, activeText), engaged) }),
        outlined: ratioOf(rest, ground),
        outlinedEngaged: ratioOf(
            engaged,
            ground.map((part, at) => part * 0.9 + engaged[at] * 0.1)
        )
    };
};

/** Under what a drawing in 8 bits cannot reach: the browser rounds the tint. */
const NEARLY = 4.5 - 0.03;

describe('the pair under the pointer of outlined and plain buttons', () => {
    it("lies on the tint of css-ui's own rule", () => {
        const file = createRequire(import.meta.url).resolve(
            '@guebbit/css-ui/dist/atoms/button.css'
        );
        const tints = new Set<string>();
        postcss.parse(readFileSync(file, 'utf8')).walkRules((rule) => {
            if (rule.selector.includes(':hover:is(.button-outlined, .button-plain'))
                rule.walkDecls('background-color', ({ value }) => {
                    tints.add(value);
                });
        });

        expect([...tints]).toEqual([
            `color-mix(in srgb, currentcolor ${TINT * 100}%, transparent)`
        ]);
    });

    it('is weak where the engaged colour is none for a text, whatever the rest says', () => {
        const page = pageWith({ color: '005ac8', active: 'ff9800' });
        const [{ words, cure }, ...others] = adviceFor(page, 'primary');

        expect(others).toEqual([]);
        expect(words).toMatch(
            /^Under the pointer .* outlined or plain button has 2\.0, .* 4\.5\.$/
        );
        expect(cure?.label).toBe('Darken it');
        // The colour at rest was right.
        expect(cure?.change).not.toHaveProperty('color');
        expect(countWeak({ ...harbour.light, primary: page.primary })).toBe(1);
    });

    it("is weak where the role's own colour only just passes on the page", () => {
        // 4.5 on a grey page, and 4.0 on a tint of itself there.
        const page: PageColors = {
            ...PRESETS.Ink.dark,
            surface: { color: '3a3a3a', text: 'ffffff' },
            primary: { color: 'a9a9a9' }
        };
        const [{ words, cure }, ...others] = adviceFor(page, 'primary');

        expect(others).toEqual([]);
        expect(words).toContain('Under the pointer');
        expect(cure?.label).toBe('Lighten it');
    });

    it('one press cures the colour and the engaged one', () => {
        const page = pageWith({ color: '00bcd4', active: 'ff9800' });
        const advice = adviceFor(page, 'primary');

        expect(advice.map(({ cure }) => cure?.label)).toEqual(['Darken it', undefined]);

        const cured = pageWith({ ...page.primary, ...advice[0].cure!.change });

        expect(Object.values(seenOf(cured, 'primary')).filter((ratio) => ratio < NEARLY)).toEqual(
            []
        );
    });

    it('has no cure on a middle grey, and says so once', () => {
        const page: PageColors = {
            ...harbour.light,
            surface: { color: '777777' },
            primary: { color: '000000' }
        };
        const advice = adviceFor(page, 'primary');

        expect(advice).toHaveLength(1);
        expect(advice[0].cure).toBeUndefined();
    });
});

describe('advice', () => {
    it('is not given where all is well', () => {
        expect(adviceFor(harbour.light, 'primary')).toEqual([]);
    });

    it('names the number, the limit and the way out', () => {
        const [first, ...others] = adviceFor(pageWith({ color: '00bcd4' }), 'primary');

        expect(others).toEqual([]);
        expect(first.words).toMatch(/^2\.3 on the page: .*4\.5.*3/);
        expect(first.cure?.label).toBe('Darken it');
    });

    it('tells a line from a text', () => {
        const [{ words }] = adviceFor(pageWith({ color: '2f9e44' }), 'primary');

        expect(words).toContain('enough for a line');
    });

    it('offers the other text where the colour is right', () => {
        const [{ cure }] = adviceFor(pageWith({ color: '005ac8', text: '000000' }), 'primary');

        expect(cure).toEqual({ label: 'Use white text', change: { text: undefined } });
    });

    it('asks for more at rest where there is no colour under the pointer', () => {
        // 5.0 on white, both ways.
        const color = '15803d';

        expect(adviceFor(pageWith({ color, active: '0f4a25' }), 'primary')).toEqual([]);
        expect(adviceFor(pageWith({ color }), 'primary')[0].words).toContain('5.4');
    });

    it('cures: after each press nothing of that kind is left, whatever the colours', () => {
        const pages = RANDOM.flatMap((theme) => MODES.map((mode) => theme[mode]));
        const cured = pages.flatMap((page) =>
            ROLES.map((role) => ({ role, ...cureAll(page, role) }))
        );

        expect(cured.reduce((sum, { presses }) => sum + presses, 0)).toBeGreaterThan(1000);
        expect(cured.filter(({ left }) => left.some(({ cure }) => cure))).toEqual([]);
        // Only a ground of middle grey has no way out: its colour is the reader's.
        expect(
            cured.filter(
                ({ role, left, page }) =>
                    role !== 'surface' && left.length > 0 && canBeTinted(page.surface.color)
            )
        ).toEqual([]);
    });

    it('is right: what it cured or let pass can be read, by a sum of our own', () => {
        const pages = RANDOM.flatMap((theme) => MODES.map((mode) => theme[mode])).filter((page) =>
            canBeTinted(page.surface.color)
        );
        const roles = ROLES.filter((role) => role !== 'surface');
        const weak = pages.flatMap((page) =>
            roles.flatMap((role) =>
                Object.entries(seenOf(cureAll(page, role).page, role)).filter(
                    ([, ratio]) => ratio < NEARLY
                )
            )
        );

        expect(pages.length).toBeGreaterThan(300);
        expect(weak).toEqual([]);
    });

    it('proposes the nearest shade: one step back is still too weak', () => {
        const [{ cure }] = adviceFor(pageWith({ color: '00bcd4' }), 'primary');
        const shade = cure!.change.color!;

        expect(contrast(shade, 'ffffff')).toBeGreaterThanOrEqual(5.4);
        expect(contrast(shade, 'ffffff')).toBeLessThan(5.6);
    });
});

describe('another colour under the pointer', () => {
    it('comes on both pages and can be read, and goes from both', () => {
        const isOn = withEngaged(PRESETS.Ink, 'primary', true);

        for (const mode of MODES) {
            const { active, color } = isOn[mode].primary;
            expect(active).not.toBe(color);
            expect(checksOf(isOn[mode], 'primary').map(({ pair }) => pair)).toContain('active');
        }
        expect(writeTheme(withEngaged(isOn, 'primary', false))).toBe(writeTheme(PRESETS.Ink));
    });
});

describe('the line of a theme', () => {
    it.each(STARTS)('%s: written, read and written again it is the same', (_, theme) => {
        const line = writeTheme(theme);

        expect(writeTheme(parseTheme(line)!)).toBe(line);
        expect(line.length).toBeLessThan(260);
    });

    it('the same for random themes', () => {
        for (const theme of RANDOM) {
            const line = writeTheme(theme);
            expect(writeTheme(parseTheme(line)!)).toBe(line);
        }
    });

    it('is refused whole for one wrong thing', () => {
        const line = writeTheme(PRESETS.Ink);
        const engaged = writeTheme(withEngaged(PRESETS.Ink, 'primary', true)).split('.');
        const spoilt = [
            '',
            line.slice(1),
            `2${line.slice(1)}`,
            line.slice(0, -1),
            `${line}0`,
            `${line}.`,
            `${line}\n`,
            ` ${line}`,
            line.toUpperCase(),
            line.replace('18181b', '18181g'),
            line.replace('18181b', 'red;}*{'),
            `${line}</style><script>alert(1)</script>`,
            line.split('.').slice(0, -1).join('.'),
            // Under the pointer on the light page alone.
            [...engaged.slice(0, 6), ...line.split('.').slice(6)].join('.')
        ];

        expect(parseTheme(line)).toBeDefined();
        expect(spoilt.filter((text) => parseTheme(text) !== undefined)).toEqual([]);
    });

    it('survives any single change of a character, or is refused', () => {
        const line = writeTheme(harbour);
        let refused = 0;
        for (let at = 0; at < line.length; at += 1)
            for (const sign of ['g', ';', '}', '<', '%', ' ', '-']) {
                const theme = parseTheme(line.slice(0, at) + sign + line.slice(at + 1));
                expect(theme).toBeUndefined();
                refused += 1;
            }

        expect(refused).toBe(line.length * 7);
    });
});

/** The variables under one selector, and whether it stands in a media query. */
const blocks = (css: string): Record<string, Record<string, string>> => {
    const found: Record<string, Record<string, string>> = {};
    postcss.parse(css).walkRules((rule) => {
        const { parent } = rule;
        const media = parent?.type === 'atrule' ? 'media ' : '';
        const variables: Record<string, string> = {};
        rule.walkDecls(/^--/, ({ prop, value }) => {
            variables[prop] = value;
        });
        rule.walkDecls('color-scheme', ({ value }) => {
            variables['color-scheme'] = value;
        });
        found[media + rule.selector] = variables;
    });
    return found;
};

describe('the css file', () => {
    it.each([
        ['system', 'media :root'],
        ['class', '.dark'],
        ['none', undefined]
    ] satisfies [DarkBy, string | undefined][])('dark by %s', (darkBy, selector) => {
        const { body, ':root': light, ...others } = blocks(fileOf(harbour, darkBy));

        expect(body).toEqual({});
        expect(light).toEqual({ 'color-scheme': 'light', ...variablesOf(harbour.light) });
        expect(others).toEqual(
            selector ? { [selector]: { 'color-scheme': 'dark', ...variablesOf(harbour.dark) } } : {}
        );
    });

    it('takes the scheme of its surface: a page that is always dark is dark for the browser too', () => {
        const alwaysDark: Theme = { light: harbour.dark, dark: harbour.dark };
        const { ':root': page } = blocks(fileOf(alwaysDark, 'none'));

        expect(page['color-scheme']).toBe('dark');
        expect(schemeOf(harbour.light)).toBe('light');
    });

    it.each(['getting-started/src/theme.css', 'guide/src/dark.css'])(
        'the one a guide shows says its scheme too, %s',
        (file) => {
            const css = readFileSync(`tests/package/apps/${file}`, 'utf8');
            const [page] = Object.values(blocks(css));

            expect(page['color-scheme']).toBe(file.includes('dark') ? 'dark' : 'light');
        }
    );

    it('is no wider than the code of these docs', () => {
        for (const [, theme] of STARTS)
            for (const darkBy of ['system', 'class', 'none'] as const)
                for (const line of fileOf(theme, darkBy).split('\n'))
                    expect(line.length).toBeLessThanOrEqual(72);
    });
});

describe('the css variables of a page', () => {
    it('names the one that is missing', () => {
        expect(() => pageFromVariables({ '--primary': '0 0 0' })).toThrow('--on-primary');
        expect(() => pageFromVariables({ '--primary': 'oklch(0.5 0 0)' })).toThrow('oklch');
    });
});

/** Runs the script in a page that is only what it touches, and gives the css and the mark. */
const run = async (hash: string, getItem: () => string | null) => {
    const drawn: { textContent: string }[] = [];
    const dataset: Record<string, string> = {};
    const page = {
        location: { hash },
        localStorage: { getItem },
        document: {
            documentElement: { dataset },
            querySelector: () => null,
            createElement: () => ({}),
            head: { append: (style: { textContent: string }) => drawn.push(style) }
        }
    };
    runInContext(await buildHeadScript(READER_THEME), createContext(page));
    return { css: drawn.map(({ textContent }) => textContent).join(''), ...dataset };
};

/** A store the browser does not open. */
const closed = (): never => {
    throw new Error('closed');
};

/** The variables of a page as the site's css writes them. */
const written = (page: PageColors): string[] =>
    Object.entries(variablesOf(page)).map(([name, value]) => `${name}:${value}`);

describe('the css of this site', () => {
    it('has the variables of both pages, and the first role on `brand` too', () => {
        const [light, dark] = siteCssOf(writeTheme(PRESETS.Forest)).split('}', 2);

        expect(light.startsWith('html:root{')).toBe(true);
        expect(dark.startsWith('html:root.dark{')).toBe(true);
        for (const [css, page] of [
            [light, PRESETS.Forest.light],
            [dark, PRESETS.Forest.dark]
        ] as const) {
            const values = css.slice(css.indexOf('{') + 1).split(';');
            expect(values).toEqual(expect.arrayContaining(written(page)));
            expect(values).toContain(`--brand:${variablesOf(page)['--primary']}`);
            expect(values).toContain(`--worn-scheme:${schemeOf(page)}`);
            // Else the site's own second colour would answer to the pointer.
            expect(values).toContain('--active-brand:initial');
        }
    });
});

describe('the script in the head', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    const [mine, theirs] = [writeTheme(PRESETS.Plum), writeTheme(PRESETS.Forest)];

    it('does nothing without a theme, or with a spoilt one', async () => {
        expect(await run('', () => null)).toEqual({ css: '' });
        expect(await run(`#theme=${theirs};}`, () => 'red')).toEqual({ css: '' });
    });

    it('puts on what is kept, and a link before that', async () => {
        const [kept, both, linked] = await Promise.all([
            run('', () => mine),
            run(`#theme=${theirs}`, () => mine),
            run(`#theme=${theirs}`, () => null)
        ]);

        expect(kept.css).toContain('--brand:134 25 143;');
        expect(kept).toMatchObject({ themeWorn: 'mine' });
        expect(both.css).toContain('--brand:31 107 58;');
        expect(both).toMatchObject({ themeWorn: 'linked-over-mine' });
        expect(linked).toMatchObject({ themeWorn: 'linked' });
    });

    it('says what lies over the own theme: a preset, or nothing at all', async () => {
        const [over, bare, preset] = await Promise.all([
            run('', () => `${theirs} ${mine}`),
            run('', () => `- ${mine}`),
            run('', () => `${theirs} -`)
        ]);

        expect(over.css).toContain('--brand:31 107 58;');
        expect(over).toMatchObject({ themeWorn: 'over-mine' });
        expect(bare).toEqual({ css: '', themeWorn: 'over-mine' });
        expect(preset).toMatchObject({ themeWorn: 'mine' });
    });

    it('takes a link to the kept theme for the kept one', async () => {
        expect(await run(`#theme=${mine}`, () => mine)).toMatchObject({ themeWorn: 'mine' });
    });

    it('works where the store is closed', async () => {
        expect(await run('', closed)).toEqual({ css: '' });
        expect(await run(`#theme=${theirs}`, closed)).toMatchObject({ themeWorn: 'linked' });
    });

    it('leaves the process as it was: the dev server of the docs runs in it', async () => {
        vi.stubEnv('NODE_ENV', undefined);
        await buildHeadScript(READER_THEME);

        expect(process.env.NODE_ENV).toBeUndefined();

        vi.stubEnv('NODE_ENV', 'development');
        await buildHeadScript(READER_THEME);

        expect(process.env.NODE_ENV).toBe('development');
    });

    it('can stand in html', async () => {
        const script = await buildHeadScript(READER_THEME);

        expect(script).not.toMatch(/<\/|<!--/);
        // It is sent with every page.
        expect(script.length).toBeLessThan(1500);
    });
});
