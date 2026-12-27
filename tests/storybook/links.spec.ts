/**
 * From the docs to Storybook and back: every link of a demo or a playground names a story that is
 * there, and a story is dressed as the page the reader comes from.
 */
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import { type Theme, variablesOf, writeTheme } from '../../docs/.vitepress/theme/editor/model';
import { PRESETS } from '../../docs/.vitepress/theme/editor/presets';
import { weakTexts } from '../support/browser/axe';
import { openPreview, show } from './preview';
import { SITE } from './site';

/** Opens a link in its new page. */
const follow = async (context: BrowserContext, press: () => Promise<void>): Promise<Page> => {
    const [opened] = await Promise.all([context.waitForEvent('page'), press()]);
    return opened;
};

test('every link names a story, and every story has its link', () => {
    const { entries } = JSON.parse(
        readFileSync(path.join(SITE, 'storybook/index.json'), 'utf8')
    ) as { entries: Record<string, unknown> };
    const linked = globSync('{components,guide,library,recipes}/*.html', { cwd: SITE }).flatMap(
        (file) =>
            [
                ...readFileSync(path.join(SITE, file), 'utf8').matchAll(
                    /class="demo-storybook" href="[^"]*\?path=\/story\/([^&"]+)/g
                )
            ].map(([, id]) => id)
    );

    expect(linked.length).toBeGreaterThan(500);
    expect(linked.toSorted()).toEqual(Object.keys(entries).toSorted());
});

test('a demo opens as it stands on the page, and leads back', async ({ page, context }) => {
    // The page starts dark: the link must know it without a press.
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/components/button.html');
    const demo = page.getByRole('group', { name: 'Example button/button-tonal-default' });
    await demo.getByRole('button', { name: 'No role' }).click();
    await demo.getByRole('button', { name: 'Right to left' }).click();
    const opened = await follow(context, () =>
        demo.getByRole('link', { name: /^Playground/ }).click()
    );
    const story = opened.frameLocator('#storybook-preview-iframe');

    await expect(story.locator('.demo-live .button-tonal').first()).toBeVisible();
    await expect(story.locator('html')).toHaveClass(/dark/);
    await expect(story.locator('#storybook-root')).toHaveAttribute('dir', 'rtl');
    await expect(story.locator('.use-brand')).toHaveCount(0);

    await opened.getByRole('link', { name: 'Read the docs' }).click();

    await expect(opened).toHaveURL(/\/components\/button\.html$/);
    await expect(opened.getByRole('heading', { level: 1 })).toHaveText(/^Button/);
});

// The switch "Right to left" sets `dir` alone: docs/guide/theming.md, "Right to left".
test('its css asks for the direction, as css-ui does, and for no language', () => {
    const css = globSync('storybook/**/*.css', { cwd: SITE })
        .map((file) => readFileSync(path.join(SITE, file), 'utf8'))
        .join('\n');

    expect(css).toMatch(/\.dropdown-item[^{}]*:dir\(rtl\)/);
    expect(css).not.toContain(':lang(');
});

test('a playground and the menu lead there too, and the name of the site back', async ({
    page,
    context
}) => {
    await page.goto('/components/button.html');
    const box = page.getByRole('group', { name: 'Playground of UiButton', exact: true });
    const opened = await follow(context, () =>
        box.getByRole('link', { name: /^Playground/ }).click()
    );

    await expect(opened).toHaveURL(/button--playground-button/);
    await expect(
        opened.frameLocator('#storybook-preview-iframe').locator('.demo-live .button')
    ).toBeVisible();

    await opened
        .getByRole('link', { name: /vue-ui docs/ })
        .first()
        .click();

    await expect(opened.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(opened).not.toHaveURL(/storybook/);

    const menu = await follow(context, () =>
        page.locator('.VPNavBarMenu').getByRole('link', { name: 'Playground' }).click()
    );

    await expect(menu.locator('#storybook-preview-iframe')).toBeVisible();
});

test('a story wears the theme the reader keeps on the site', async ({ page }) => {
    await page.addInitScript((line) => {
        localStorage.setItem('vue-ui-theme', line);
    }, writeTheme(PRESETS.Forest));
    await page.goto('iframe.html?id=button--tonal&viewMode=story');
    await page.locator('.demo-live .button').first().waitFor();

    expect(
        await page.evaluate(() =>
            getComputedStyle(document.documentElement).getPropertyValue('--primary')
        )
    ).toBe(variablesOf(PRESETS.Forest.light)['--primary']);
});

/** Themes whose surface is not that of Storybook's page. */
const SURFACES: Record<string, { page: 'light' | 'dark'; theme: Theme }> = {
    'dark on the light page': {
        page: 'light',
        theme: { light: PRESETS.Harbour.dark, dark: PRESETS.Harbour.dark }
    },
    'light on the dark page': {
        page: 'dark',
        theme: { light: PRESETS.Ink.light, dark: PRESETS.Ink.light }
    }
};

for (const [name, { page: side, theme }] of Object.entries(SURFACES))
    test(`the page has the ground of the theme, ${name}`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.addInitScript((line) => {
            localStorage.setItem('vue-ui-theme', line);
        }, writeTheme(theme));
        // It turns the addon's own axe off: a page runs one at a time. A story opened by its address
        // would start it before anybody can say so.
        await openPreview(page, side);
        for (const story of ['button--tonal', 'field--basics', 'list--regular']) {
            expect(await show(page, story)).toBe('storyFinished');

            await expect(page.locator('body')).toHaveCSS(
                'color-scheme',
                side === 'light' ? 'dark' : 'light'
            );
            expect(await weakTexts(page, 'body')).toEqual([]);
        }
    });

test('a story follows a theme that is changed in a tab of the docs', async ({ page, context }) => {
    await page.goto('iframe.html?id=button--tonal&viewMode=story');
    await page.locator('.demo-live .button').first().waitFor();
    const docs = await context.newPage();
    await docs.goto('/guide/theme-editor.html');
    await docs.getByRole('button', { name: 'Forest' }).click();

    await expect
        .poll(() =>
            page.evaluate(() =>
                getComputedStyle(document.documentElement).getPropertyValue('--primary')
            )
        )
        .toBe(variablesOf(PRESETS.Forest.light)['--primary']);
});
