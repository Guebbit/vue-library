/**
 * The theme editor of the built docs site: what it changes, keeps, sends and copies, and that every
 * page wears the theme before anything of it is drawn.
 *
 * `npm run docs:build`, then `npm run test:visual -- --grep "docs/theme"`.
 */
import path from 'node:path';
import { type BrowserContext, expect, type Locator, type Page, test } from '@playwright/test';
import vue from '@vitejs/plugin-vue';
import { build, type Rolldown } from 'vite';
import {
    type DarkBy,
    fileOf,
    MODES,
    type Theme,
    variablesOf,
    writeTheme
} from '../../docs/.vitepress/theme/editor/model';
import ownThemes from '../../docs/.vitepress/theme/editor/own-themes.data';
import { PRESETS } from '../../docs/.vitepress/theme/editor/presets';
import { ROOT } from '../../scripts/docs/repo-references';
import { sourceAlias, vueJsx } from '../../vite.shared';
import { runAxe, weakTexts } from '../support/browser/axe';
import { FIXTURE, open, openLive, serveSite } from '../support/browser/docs-site';

const EDITOR = '/guide/theme-editor.html';

const { Harbour: harbour, Forest: forest } = PRESETS;

const { site } = ownThemes.load();

/** The address of the editor with somebody's theme. */
const linkOf = (theme: Theme): string => `${EDITOR}#theme=${writeTheme(theme)}`;

/** A colour as a browser prints it. */
const printed = (hex: string): string =>
    `rgb(${[0, 2, 4].map((at) => Number.parseInt(hex.slice(at, at + 2), 16)).join(', ')})`;

/** The first role of the editor. */
const primaryOf = (page: Page): Locator => page.getByRole('region', { name: /^Primary/ });

/** Writes the first colour of the theme. */
const writeColor = (page: Page): Promise<void> =>
    primaryOf(page).getByRole('textbox', { name: 'Primary, colour: write' }).fill('#102030');

const preset = (page: Page, name: string): Locator =>
    page.locator('.theme-top').getByRole('button', { name, exact: true });

const preview = (page: Page): Locator => page.getByRole('group', { name: 'Preview' });

const act = (page: Page, name: string): Locator =>
    page.locator('.theme-top').getByRole('button', { name, exact: true });

/** The line over the page. */
const notice = (page: Page): Locator => page.getByRole('complementary', { name: 'Theme' });

/** The first colour of the page itself. */
const worn = (page: Page): Promise<string> =>
    page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--primary'));

/** What the browser keeps: the reader's own theme, or what is worn and the own one, with a blank between. */
const kept = (page: Page): Promise<string | null> =>
    page.evaluate(() => localStorage.getItem('vue-ui-theme'));

/** Keeps a theme before the first page is opened. Later pages find what the site itself wrote. */
const keepBefore = (context: BrowserContext, theme: Theme): Promise<unknown> =>
    context.addInitScript((line) => {
        if (sessionStorage.getItem('was-here')) return;
        sessionStorage.setItem('was-here', 'yes');
        localStorage.setItem('vue-ui-theme', line);
    }, writeTheme(theme));

/** What the browser tells of parts that moved by themselves. TypeScript does not know it yet. */
interface Shift extends PerformanceEntry {
    sources: { node: Node | null }[];
}

declare global {
    /** How often something moved, the menu included. */
    var shifts: number | undefined;
    /** How many parts moved, without the menu. */
    var moved: number | undefined;
}

serveSite();

test.describe('docs/theme: the editor', () => {
    test('docs/theme: is worked by keyboard, from a preset to the file @engines', async ({
        page
    }) => {
        const said = await openLive(page, EDITOR);
        await preset(page, 'Harbour').focus();
        await page.keyboard.press('Enter');

        await expect(preset(page, 'Harbour')).toHaveAttribute('aria-pressed', 'true');
        await expect(preview(page).getByRole('button', { name: 'Filled' })).toHaveCSS(
            'background-color',
            printed(harbour.light.primary.color)
        );

        // A colour that is written, in one of the ways people write it.
        const primary = primaryOf(page);
        const field = primary.getByRole('textbox', { name: 'Primary, colour: write' });
        await field.focus();
        await field.press('ControlOrMeta+a');
        await page.keyboard.type('0 188 21');

        await expect(field).toHaveValue('0 188 21');

        await page.keyboard.type('2');

        await expect(primary.getByText('2.3 on the page')).toBeVisible();
        expect(await worn(page)).toBe('0 188 212');

        await field.press('Tab');

        await expect(field).toHaveValue('#00bcd4');
        await expect(primary.getByRole('radio', { name: 'black' }).first()).toBeFocused();

        // Its cure, and the focus stays with the role.
        const darken = primary.getByRole('button', { name: 'Darken it' });
        await darken.focus();
        await page.keyboard.press('Space');

        await expect(darken).toHaveCount(0);
        await expect(primary).toBeFocused();
        await expect(primary).toContainText('✓ Contrast');

        // The other page.
        await page.getByRole('radio', { name: 'The light page' }).focus();
        await page.keyboard.press('ArrowRight');

        await expect(page.getByRole('radio', { name: 'The dark page' })).toBeChecked();
        await expect(field).toHaveValue(`#${harbour.dark.primary.color}`);
        await expect(preview(page)).toHaveCSS(
            'background-color',
            printed(harbour.dark.surface.color)
        );

        await page.getByRole('radio', { name: 'as the system says' }).focus();
        await page.keyboard.press('ArrowRight');

        await expect(page.getByRole('region', { name: 'theme.css' })).toContainText('.dark {');
        expect(said).toEqual([]);
    });

    test('docs/theme: a wrong colour changes nothing, and says how to write one', async ({
        page
    }) => {
        await openLive(page, EDITOR);
        const field = page.getByRole('textbox', { name: 'Primary, colour: write' });
        await field.fill('blue');

        await expect(field).toHaveAttribute('aria-invalid', 'true');
        await expect(field).toHaveAccessibleDescription(/#0af/);
        expect(await kept(page)).toBeNull();

        await field.blur();

        await expect(field).toHaveValue('#00bcd4');
        await expect(field).toHaveAttribute('aria-invalid', 'false');
    });

    test('docs/theme: a preset and a reset can be undone, each with the focus at hand', async ({
        page
    }) => {
        await openLive(page, EDITOR);

        await expect(act(page, 'Reset')).toBeDisabled();
        await expect(act(page, 'Undo')).toHaveCount(0);

        await preset(page, 'Forest').click();
        await act(page, 'Reset').press('Enter');

        await expect(act(page, 'Undo')).toBeFocused();
        await expect(preset(page, 'This site')).toHaveAttribute('aria-pressed', 'true');
        expect(await kept(page)).toBeNull();

        await page.keyboard.press('Enter');

        await expect(act(page, 'Reset')).toBeFocused();
        await expect(preset(page, 'Forest')).toHaveAttribute('aria-pressed', 'true');
        expect(await kept(page)).toBe(`${writeTheme(forest)} -`);
    });

    test('docs/theme: another colour under the pointer comes to both pages', async ({ page }) => {
        await openLive(page, linkOf(forest));
        const engage = primaryOf(page).getByRole('switch');
        await engage.check();

        await expect(page.getByRole('textbox', { name: 'Primary, engaged: write' })).toBeVisible();

        await page.getByRole('radio', { name: 'The dark page' }).check();

        await expect(engage).toBeChecked();

        const filled = preview(page).getByRole('button', { name: 'Filled' });
        const field = page.getByRole('textbox', { name: 'Primary, engaged: write' });
        await field.fill('#ffffff');
        await filled.hover();

        await expect(filled).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    });

    test('docs/theme: says how many pairs are weak on each page', async ({ page }) => {
        await openLive(page, EDITOR);

        await expect(
            page.getByRole('radio', { name: /The light page.* 3 under the limit/s })
        ).toBeChecked();
        await expect(
            page.getByRole('radio', { name: /The dark page.* 1 under the limit/s })
        ).toBeVisible();

        await preset(page, 'Harbour').click();

        await expect(page.locator('.theme-count')).toHaveCount(0);
    });

    for (const [width, colorScheme] of [
        [1360, 'light'],
        [390, 'dark']
    ] as const)
        test(`docs/theme: axe and the room at ${width}, ${colorScheme} @engines`, async ({
            page
        }) => {
            await page.setViewportSize({ width, height: 844 });
            await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
            // The colours of "This site" are weak, and the page says so itself.
            await openLive(page, linkOf(harbour));
            await page.getByRole('button', { name: 'Keep it' }).click();

            await expect(notice(page)).toBeHidden();
            // The words of the preview fade from one theme to the next.
            await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);

            expect(await runAxe(page.locator('.theme-editor'))).toEqual([]);

            const { sideways, small } = await page.locator('.theme-editor').evaluate((editor) => ({
                sideways:
                    document.documentElement.scrollWidth - document.documentElement.clientWidth,
                small: [
                    ...editor.querySelectorAll(
                        '.demo-word, .demo-boolean > label, .theme-pair > input, .theme-line > button'
                    )
                ]
                    .filter((target) => {
                        const { width: across, height } = target.getBoundingClientRect();
                        return across < 24 || height < 24;
                    })
                    .map((target) => target.outerHTML)
            }));

            expect(sideways).toBe(0);
            expect(small).toEqual([]);
        });

    test('docs/theme: the preview stays in view while the colours scroll', async ({ page }) => {
        const primary = page.getByRole('group', { name: 'Roles' }).getByRole('button').first();
        for (const width of [1360, 390]) {
            await page.setViewportSize({ width, height: 844 });
            await openLive(page, EDITOR);
            await page.getByRole('textbox', { name: 'Surface, text: write' }).focus();

            await expect(primary).toBeInViewport({ ratio: 1 });
            await expect(
                page.getByRole('textbox', { name: 'Surface, text: write' })
            ).toBeInViewport({
                ratio: 1
            });
        }
    });
});

test.describe('docs/theme: the site', () => {
    test('docs/theme: wears it on every page, says so, and takes it off @engines', async ({
        page
    }) => {
        await openLive(page, EDITOR);
        await preset(page, 'Harbour').click();

        await expect(notice(page)).toBeHidden();

        const said = await openLive(page, FIXTURE);
        const filled = page
            .getByRole('group', { name: 'Example fixture/vue-press', exact: true })
            .getByRole('button', { name: 'Press' });

        await expect(filled).toHaveCSS('background-color', printed(harbour.light.primary.color));
        await expect(notice(page)).toContainText('This site wears your theme.');
        expect(await runAxe(notice(page))).toEqual([]);
        // The line is seen first and read last: the way past the menu stays the first stop.
        await page.keyboard.press('Tab');
        await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
        await expect(notice(page).getByRole('link', { name: 'Change it' })).toHaveAttribute(
            'href',
            EDITOR
        );

        await page.evaluate(() => document.documentElement.classList.add('dark'));

        await expect(filled).toHaveCSS('background-color', printed(harbour.dark.primary.color));

        await notice(page).getByRole('button', { name: 'Take it off' }).click();

        await expect(notice(page)).toBeHidden();
        await expect(filled).toHaveCSS('background-color', printed(site.dark.primary.color));
        expect(await kept(page)).toBeNull();
        expect(said).toEqual([]);
    });

    test('docs/theme: the line covers nothing, wide and narrow', async ({ page, context }) => {
        await keepBefore(context, harbour);
        for (const width of [1360, 1024, 390, 320]) {
            await page.setViewportSize({ width, height: 844 });
            await openLive(page, FIXTURE);
            const { bottom, words } = await notice(page).evaluate((line) => ({
                bottom: line.getBoundingClientRect().bottom,
                words: line.querySelector('.theme-notice-mine')!.getBoundingClientRect().bottom
            }));
            const nav = (await page.locator('.VPNavBar').boundingBox())!;

            expect(words, `the words at ${width}`).toBeLessThanOrEqual(bottom);
            expect(nav.y, `the menu at ${width}`).toBeGreaterThanOrEqual(bottom - 1);
            expect(
                await page.evaluate(
                    () =>
                        document.documentElement.scrollWidth - document.documentElement.clientWidth
                )
            ).toBe(0);
        }
    });

    test('docs/theme: is on before the first script of the page @engines', async ({
        page,
        context
    }) => {
        await keepBefore(context, harbour);
        // Nothing of ours but the page itself and its css: what is drawn now is the first picture.
        await page.route(/\.js$/, (route) => route.abort());
        await open(page, FIXTURE);

        expect(await page.evaluate(() => '__vue_app__' in document.querySelector('#app')!)).toBe(
            false
        );
        await expect(
            page
                .getByRole('group', { name: 'Example fixture/vue-press', exact: true })
                .getByRole('button', { name: 'Press' })
        ).toHaveCSS('background-color', printed(harbour.light.primary.color));
        await expect(notice(page)).toContainText('This site wears your theme.');

        await page.goto(new URL(EDITOR, page.url()).href);

        // The preview too; the fields, which hold our colours still, are not shown.
        await expect(preview(page).getByRole('button', { name: 'Filled' })).toHaveCSS(
            'background-color',
            printed(harbour.light.primary.color)
        );
        await expect(page.locator('.theme-roles')).toBeHidden();
    });

    test('docs/theme: nothing moves when a page with a theme wakes up', async ({
        page,
        context
    }) => {
        await keepBefore(context, harbour);
        await context.addInitScript(() => {
            new PerformanceObserver((list) => {
                for (const { sources } of list.getEntries() as Shift[])
                    for (const { node } of sources)
                        // VitePress's own menu settles a little, with a theme and without.
                        if (!(node instanceof Element && node.closest('.VPNav')))
                            globalThis.moved = (globalThis.moved ?? 0) + 1;
                globalThis.shifts = (globalThis.shifts ?? 0) + list.getEntries().length;
            }).observe({ type: 'layout-shift', buffered: true });
        });
        await openLive(page, '/guide/theming.html');

        // The menu's own is there: the browser does tell.
        await expect.poll(() => page.evaluate(() => globalThis.shifts)).toBeGreaterThan(0);
        expect(await page.evaluate(() => globalThis.moved)).toBeUndefined();
    });

    test('docs/theme: only the editor loads what judges colours', async ({ page }) => {
        const loaded: Promise<string>[] = [];
        page.on('response', (response) => {
            if (response.url().endsWith('.js')) loaded.push(response.text());
        });
        const hasAdvice = async (address: string): Promise<boolean> => {
            loaded.length = 0;
            await openLive(page, address);
            await page.waitForLoadState('networkidle');
            const texts = await Promise.all(loaded);

            expect(texts.join('')).toContain('Your own theme is put away.');

            return texts.some((text) => text.includes('Darken it'));
        };

        expect(await hasAdvice(FIXTURE)).toBe(false);
        expect(await hasAdvice(EDITOR)).toBe(true);
    });

    test('docs/theme: works in a browser that keeps nothing @engines', async ({
        page,
        context
    }) => {
        await context.addInitScript(() => {
            Object.defineProperty(globalThis, 'localStorage', {
                get: () => {
                    throw new DOMException('closed', 'SecurityError');
                }
            });
        });
        await openLive(page, linkOf(harbour));
        await preset(page, 'Forest').click();

        await expect(page.getByText('This browser keeps nothing')).toBeVisible();
        expect(await worn(page)).toBe('31 107 58');

        await page.getByRole('link', { name: 'Theming', exact: true }).first().click();

        await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Theming/);
        expect(await worn(page)).toBe('31 107 58');
        await expect(notice(page)).toContainText('This site wears your theme.');
    });
});

/** Goes to another page of the site by its menu, without loading it anew. */
const goOn = async (page: Page): Promise<void> => {
    await page.locator('.VPNavBarMenu').getByRole('link', { name: 'Guide' }).click();
    await page.waitForURL(/getting-started/);
};

/** The field in which the colour of a role is written. */
const field = (page: Page, role: string): Locator =>
    page.getByRole('textbox', { name: `${role}, colour: write` });

/** What a box cuts off nobody sees, and axe would judge it on the ground of the page. */
const hideCutOff = (boxes: (HTMLElement | SVGElement)[]): void => {
    for (const box of boxes) {
        box.removeAttribute('inert');
        const { bottom } = box.getBoundingClientRect();
        const parts = [...box.querySelectorAll<HTMLElement>('*')].filter(
            (part) => part.children.length === 0 && part.getBoundingClientRect().bottom > bottom
        );
        for (const part of parts) part.style.visibility = 'hidden';
    }
};

/** Lets axe judge the pictures of the catalogue: they are inert, and it leaves out what nobody can reach. */
const showPictures = (page: Page): Promise<void> =>
    page.locator('.overview-preview').evaluateAll(hideCutOff);

test.describe('docs/theme: the own theme', () => {
    /** Harbour with another first colour: the reader's own. */
    const own = writeTheme({
        ...harbour,
        light: { ...harbour.light, primary: { ...harbour.light.primary, color: '102030' } }
    });

    const OWN = '16 32 48';

    /** Opens the editor and makes that theme by hand. */
    const makeOwn = async (page: Page): Promise<void> => {
        await openLive(page, EDITOR);
        await preset(page, 'Harbour').click();
        await writeColor(page);

        await expect.poll(() => kept(page)).toBe(own);
    };

    test('docs/theme: comes back after any number of presets, a reset, a link and a new visit @engines', async ({
        page
    }) => {
        await makeOwn(page);

        await expect(act(page, 'Back to mine')).toHaveCount(0);

        await preset(page, 'Forest').click();
        await preset(page, 'Plum').click();
        await act(page, 'Reset').click();

        await expect(act(page, 'Back to mine')).toBeVisible();

        await page.reload();
        await page.waitForLoadState('networkidle');

        expect(await worn(page)).toBe(variablesOf(site.light)['--primary']);

        await preset(page, 'Forest').click();
        await openLive(page, linkOf(PRESETS.Ink));
        await notice(page).getByRole('button', { name: 'Back to mine' }).click();

        expect(await worn(page)).toBe(OWN);
        expect(await kept(page)).toBe(own);

        await preset(page, 'Ink').click();
        await act(page, 'Back to mine').press('Enter');

        expect(await kept(page)).toBe(own);
        await expect(act(page, 'Undo')).toBeFocused();
    });

    test('docs/theme: undo is one step, also after the same preset twice', async ({ page }) => {
        await makeOwn(page);
        await preset(page, 'Forest').click();
        await preset(page, 'Forest').click();
        await act(page, 'Undo').click();

        await expect.poll(() => kept(page)).toBe(own);
        await expect(act(page, 'Undo')).toHaveCount(0);
        await expect(act(page, 'Back to mine')).toHaveCount(0);
    });

    test('docs/theme: a colour on a preset makes a new one, and the old one waits', async ({
        page
    }) => {
        await makeOwn(page);
        await preset(page, 'Forest').click();
        await page.getByRole('textbox', { name: 'Primary, colour: write' }).fill('#403020');

        await expect.poll(() => worn(page)).toBe('64 48 32');

        const newer = await kept(page);

        await act(page, 'Back to mine').click();

        await expect.poll(() => kept(page)).toBe(own);

        await act(page, 'Undo').click();

        await expect.poll(() => kept(page)).toBe(newer);

        // Presets over the newer one bring the newer one back.
        await preset(page, 'Ink').click();
        await act(page, 'Back to mine').click();

        await expect.poll(() => kept(page)).toBe(newer);

        await page.reload();
        await page.waitForLoadState('networkidle');

        await expect(act(page, 'Back to mine')).toHaveCount(0);
        expect(await kept(page)).toBe(newer);
    });

    test('docs/theme: every page says that it is put away, and it can be forgotten', async ({
        page
    }) => {
        await makeOwn(page);
        await goOn(page);
        await notice(page).getByRole('button', { name: 'Take it off' }).click();

        await expect(notice(page)).toContainText('Your own theme is put away.');
        expect(await runAxe(notice(page))).toEqual([]);

        await page.reload();
        await page.waitForLoadState('networkidle');
        await notice(page).getByRole('button', { name: 'Back to mine' }).click();

        expect(await worn(page)).toBe(OWN);

        await notice(page).getByRole('button', { name: 'Take it off' }).click();
        await notice(page).getByRole('button', { name: 'Forget it' }).click();

        await expect(notice(page)).toBeHidden();
        expect(await kept(page)).toBeNull();
    });
});

test.describe('docs/theme: two tabs', () => {
    test('docs/theme: each follows what the other keeps @engines', async ({ page, context }) => {
        const [reading, older] = [await context.newPage(), await context.newPage()];
        await openLive(reading, FIXTURE);
        await openLive(older, EDITOR);
        await openLive(page, EDITOR);
        await field(page, 'Primary').fill('#102030');

        await expect(field(older, 'Primary')).toHaveValue('#102030');
        await expect.poll(() => worn(reading)).toBe('16 32 48');
        await expect(notice(reading)).toBeVisible();

        await field(older, 'Secondary').fill('#403020');

        await expect(field(page, 'Secondary')).toHaveValue('#403020');
        await expect(field(page, 'Primary')).toHaveValue('#102030');

        await notice(reading).getByRole('button', { name: 'Take it off' }).click();

        await expect(preset(page, 'This site')).toHaveAttribute('aria-pressed', 'true');
        await expect(act(page, 'Back to mine')).toBeVisible();
    });

    test('docs/theme: a change is made on what the browser holds now', async ({
        page,
        context
    }) => {
        // As a tab the browser had put to sleep: no news reaches it.
        const asleep = await context.newPage();
        await asleep.addInitScript(() => {
            addEventListener('storage', (event) => event.stopImmediatePropagation(), true);
        });
        await openLive(asleep, EDITOR);
        await openLive(page, EDITOR);
        await field(page, 'Primary').fill('#102030');

        await expect.poll(() => kept(page)).not.toBeNull();
        await expect(field(asleep, 'Primary')).toHaveValue('#00bcd4');

        await field(asleep, 'Secondary').fill('#403020');

        await expect(field(asleep, 'Primary')).toHaveValue('#102030');
        await expect(field(page, 'Primary')).toHaveValue('#102030');
        await expect(field(page, 'Secondary')).toHaveValue('#403020');
    });
});

test.describe('docs/theme: the ground of a worn theme', () => {
    /** A theme whose light page is dark or the reverse, or both of one colour. */
    const GROUNDS: Record<string, { scheme: 'light' | 'dark'; theme: Theme }> = {
        'a dark surface on the light page': {
            scheme: 'light',
            theme: { light: harbour.dark, dark: harbour.dark }
        },
        'a light surface on the dark page': {
            scheme: 'dark',
            // Not Harbour: css-ui draws a subtitle with an opacity of 0.7, which its blue does not bear.
            theme: { light: PRESETS.Ink.light, dark: PRESETS.Ink.light }
        },
        'a deep blue one on the light page': {
            scheme: 'light',
            theme: {
                light: { ...harbour.dark, surface: { color: '0b2a4a' } },
                dark: { ...harbour.dark, surface: { color: '0b2a4a' } }
            }
        }
    };

    for (const [name, { scheme, theme }] of Object.entries(GROUNDS))
        for (const address of [
            '/components/field.html',
            '/components/list.html',
            '/components/button.html',
            '/'
        ])
            test(`docs/theme: ${name} is there wherever our components are, ${address}`, async ({
                page,
                context
            }) => {
                await keepBefore(context, theme);
                await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
                await openLive(page, address);
                const places = page.locator('.demo-stage, .overview-preview');

                expect(await places.count()).toBeGreaterThan(5);

                await showPictures(page);

                const ground = theme[scheme].surface.color;
                const isDark = scheme === 'light';
                for (const place of await places.all()) {
                    await expect(place).toHaveCSS('background-color', printed(ground));
                    await expect(place).toHaveCSS('color-scheme', isDark ? 'dark' : 'light');
                }

                expect(await weakTexts(page, '.demo-stage, .overview-preview')).toEqual([]);
            });

    test('docs/theme: without a theme nothing is painted', async ({ page }) => {
        await openLive(page, '/components/button.html');
        const place = page.locator('.demo-stage').first();

        await expect(place).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        await expect(place).toHaveCSS('color-scheme', 'normal');
    });
});

test.describe('docs/theme: a link', () => {
    test('docs/theme: shows a theme and keeps it only when told @engines', async ({ page }) => {
        const said = await openLive(page, linkOf(harbour));

        await expect(notice(page)).toContainText('This theme came with a link.');
        await expect(notice(page).getByRole('button')).toHaveText(['Keep it', 'Take it off']);
        await expect(preset(page, 'Harbour')).toHaveAttribute('aria-pressed', 'true');
        expect(await worn(page)).toBe('0 90 200');
        expect(await kept(page)).toBeNull();

        await notice(page).getByRole('button', { name: 'Keep it' }).click();

        await expect(notice(page)).toBeHidden();
        expect(await kept(page)).toBe(writeTheme(harbour));
        expect(new URL(page.url()).hash).toBe('');
        expect(said).toEqual([]);
    });

    test('docs/theme: gives way to the own theme again @engines', async ({ page, context }) => {
        await keepBefore(context, forest);
        await openLive(page, linkOf(harbour));

        await expect(notice(page).getByRole('button')).toHaveText(['Keep it', 'Back to mine']);
        expect(await kept(page)).toBe(writeTheme(forest));

        await notice(page).getByRole('button', { name: 'Back to mine' }).click();

        await expect(preset(page, 'Forest')).toHaveAttribute('aria-pressed', 'true');
        expect(await worn(page)).toBe('31 107 58');
        expect(await kept(page)).toBe(writeTheme(forest));
    });

    for (const [name, change] of [
        ['a colour', writeColor],
        ['a reset', (page: Page) => act(page, 'Reset').click()]
    ] as const)
        test(`docs/theme: ${name} over a link leaves the way back to the own theme @engines`, async ({
            page,
            context
        }) => {
            await keepBefore(context, harbour);
            await openLive(page, linkOf(forest));
            await change(page);

            await expect.poll(() => kept(page)).not.toBe(writeTheme(harbour));

            // Another page of the site is still the same visit.
            await page.locator('.VPNavBarMenu').getByRole('link', { name: 'Guide' }).click();
            await page.waitForURL(/getting-started/);
            await notice(page).getByRole('button', { name: 'Back to mine' }).click();

            await expect.poll(() => kept(page)).toBe(writeTheme(harbour));
            expect(await worn(page)).toBe(variablesOf(harbour.light)['--primary']);
            await expect(notice(page)).toContainText('This site wears your theme.');
        });

    test('docs/theme: a theme that was kept on purpose leaves no way back', async ({
        page,
        context
    }) => {
        await keepBefore(context, harbour);
        await openLive(page, linkOf(forest));
        await notice(page).getByRole('button', { name: 'Keep it' }).click();
        await writeColor(page);

        await expect.poll(() => kept(page)).not.toBe(writeTheme(forest));
        await expect(page.getByRole('button', { name: 'Back to mine' })).toBeHidden();
    });

    test('docs/theme: opened in a page that is already there, works too', async ({ page }) => {
        await openLive(page, EDITOR);
        await page.evaluate(
            (hash) => {
                location.hash = hash;
            },
            new URL(linkOf(harbour), page.url()).hash
        );

        await expect(notice(page)).toContainText('This theme came with a link.');
        await expect(preset(page, 'Harbour')).toHaveAttribute('aria-pressed', 'true');
    });

    const line = writeTheme(harbour);
    for (const [name, spoilt] of [
        ['too short', line.slice(0, -1)],
        ['with css in it', line.replace('005ac8', 'red;}*')],
        ['with html in it', `${line}</style><img src=x onerror=alert(1)>`],
        ['that is empty', '']
    ])
        test(`docs/theme: ${name} is refused whole @engines`, async ({ page }) => {
            const said = await openLive(page, `${EDITOR}#theme=${spoilt}`);

            await expect(preset(page, 'This site')).toHaveAttribute('aria-pressed', 'true');
            await expect(notice(page)).toBeHidden();
            await expect(page.locator('#reader-theme')).toHaveCount(0);
            expect(await worn(page)).toBe('0 188 212');
            expect(said).toEqual([]);
        });
});

/** The app of "Getting started" with a file in the place of its `theme.css`, built. */
const buildApp = async (css: string): Promise<Map<string, string | Uint8Array>> => {
    const app = path.join(ROOT, 'tests/package/apps/getting-started');
    const { output } = (await build({
        root: app,
        configFile: false,
        logLevel: 'error',
        resolve: { alias: sourceAlias },
        plugins: [
            {
                name: 'copied-theme',
                enforce: 'pre',
                load: (id) => (id === path.join(app, 'src/theme.css') ? css : undefined)
            },
            vue(),
            vueJsx()
        ],
        build: { write: false, cssMinify: false, minify: false }
    })) as Rolldown.RolldownOutput;
    return new Map(
        output.map((file) => [`/${file.fileName}`, file.type === 'chunk' ? file.code : file.source])
    );
};

/** The colours of a button and of the ground it stands on. */
const colorsOf = (button: Locator, ground: Locator): Promise<string[]> =>
    Promise.all([
        button.evaluate((element) => getComputedStyle(element).backgroundColor),
        button.evaluate((element) => getComputedStyle(element).color),
        ground.evaluate((element) => getComputedStyle(element).backgroundColor),
        ground.evaluate((element) => getComputedStyle(element).color)
    ]);

test.describe('docs/theme: what is copied', () => {
    test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium lets a test read it');

    for (const [darkBy, name] of [
        ['system', 'as the system says'],
        ['class', 'by the class dark'],
        ['none', 'none']
    ] satisfies [DarkBy, string][])
        test(`docs/theme: the file gives an app the colours of the preview, dark ${name}`, async ({
            page,
            context
        }) => {
            await context.grantPermissions(['clipboard-read', 'clipboard-write']);
            await openLive(page, EDITOR);
            await preset(page, 'Harbour').click();
            await page.getByRole('radio', { name, exact: true }).check();
            await page.getByRole('button', { name: 'Copy theme.css' }).click();

            await expect(page.getByText('Copied. It is your src/theme.css.')).toBeVisible();

            const copied = await page.evaluate(() => navigator.clipboard.readText());

            expect(copied).toBe(fileOf(harbour, darkBy));

            // What the preview shows of the two pages.
            const shown: Record<string, string[]> = {};
            const filled = preview(page).getByRole('button', { name: 'Filled' });
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await page.mouse.move(0, 0);
            for (const mode of MODES) {
                await page.getByRole('radio', { name: `The ${mode} page` }).check();
                await expect(filled).toHaveCSS(
                    'background-color',
                    printed(harbour[mode].primary.color)
                );
                await expect
                    .poll(() => page.evaluate(() => document.getAnimations().length))
                    .toBe(0);
                shown[mode] = await colorsOf(filled, preview(page));
            }

            const files = await buildApp(copied);
            const app = await context.newPage();
            await app.route('http://app.test/**', (route) => {
                const { pathname } = new URL(route.request().url());
                const at = pathname === '/' ? '/index.html' : pathname;
                const body = files.get(at);
                return body === undefined
                    ? route.fulfill({ status: 404 })
                    : route.fulfill({
                          body: typeof body === 'string' ? body : Buffer.from(body),
                          contentType: {
                              '.html': 'text/html',
                              '.js': 'text/javascript',
                              '.css': 'text/css'
                          }[path.extname(at)]
                      });
            });
            for (const mode of MODES) {
                await app.emulateMedia({ colorScheme: mode, reducedMotion: 'reduce' });
                await app.goto('http://app.test/');
                if (darkBy === 'class' && mode === 'dark')
                    await app.evaluate(() => document.documentElement.classList.add('dark'));
                const seen = darkBy === 'none' ? 'light' : mode;
                const button = app.getByRole('button', { name: 'Clicked 0 times' });

                await expect
                    .poll(() => colorsOf(button, app.locator('body')), `the ${mode} page`)
                    .toEqual(shown[seen]);
                // The browser draws its own parts, as the calendar's sign, for the same page.
                await expect(app.locator('body')).toHaveCSS('color-scheme', seen);

                // And every role, also those the app draws nothing in.
                const variables = variablesOf(harbour[seen]);
                expect(
                    await app.evaluate(
                        (names) =>
                            Object.fromEntries(
                                names.map((one) => [
                                    one,
                                    getComputedStyle(document.documentElement).getPropertyValue(one)
                                ])
                            ),
                        Object.keys(variables)
                    )
                ).toEqual(variables);
            }
        });

    test('docs/theme: the link brings the same theme to another browser', async ({
        page,
        context,
        browser
    }) => {
        await context.grantPermissions(['clipboard-read', 'clipboard-write']);
        await openLive(page, EDITOR);
        await preset(page, 'Plum').click();
        await page.getByRole('textbox', { name: 'Primary, colour: write' }).fill('#5b21b6');
        await page.getByRole('button', { name: 'Copy a link to it' }).click();

        await expect(page.getByText('Copied. The link holds all the colours.')).toBeVisible();

        const link = await page.evaluate(() => navigator.clipboard.readText());
        const other = await browser.newContext();
        const guest = await other.newPage();
        await guest.goto(link);

        await expect(guest.getByRole('textbox', { name: 'Primary, colour: write' })).toHaveValue(
            '#5b21b6'
        );
        expect(await worn(guest)).toBe('91 33 182');
        await expect(guest.getByRole('textbox', { name: 'Secondary, colour: write' })).toHaveValue(
            `#${PRESETS.Plum.light.secondary.color}`
        );
        await other.close();
    });

    test('docs/theme: where the browser forbids it, the page says what to do', async ({ page }) => {
        await page.addInitScript(() => {
            Object.defineProperty(navigator, 'clipboard', { value: undefined });
        });
        await openLive(page, EDITOR);
        await page.getByRole('button', { name: 'Copy a link to it' }).click();

        await expect(page.getByText(/^Copy it by hand: http.*#theme=1\./)).toBeVisible();
    });
});
