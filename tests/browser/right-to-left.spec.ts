/**
 * css-ui on a page from right to left, as its css is and as Vite 8 builds it for release: what the
 * section "Right to left" of `docs/guide/theming.md` says, in all three engines. The two dropdowns
 * stand for the rest: they mirror a sign and a drawing by `:dir(rtl)`.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, type Page, test } from '@playwright/test';
import { build, type Rolldown } from 'vite';
import { ROOT } from '../../scripts/docs/repo-references';
import { fencedBlocks } from '../support/examples/fenced-blocks';

const CSS_UI = path.join(ROOT, 'node_modules/@guebbit/css-ui/dist/css-ui.css');

/** The browsers the guide tells an app to build for. */
const targetOfGuide = (): string[] => {
    const page = readFileSync(path.join(ROOT, 'docs/guide/theming.md'), 'utf8');
    const [list] = fencedBlocks(page, 'ts').flatMap(
        ({ code }) => /cssTarget: \[(.+?)\]/s.exec(code)?.[1] ?? []
    );
    return [...list.matchAll(/'(.+?)'/g)].map(([, browser]) => browser);
};

/** The css of css-ui as an app releases it. Unset browsers: Vite's own. */
const release = async (cssTarget?: string[]): Promise<string> => {
    const { output } = (await build({
        configFile: false,
        logLevel: 'error',
        root: import.meta.dirname,
        build: { write: false, cssTarget, rolldownOptions: { input: CSS_UI } }
    })) as Rolldown.RolldownOutput;
    const file = output.find(({ fileName }) => fileName.endsWith('.css'));
    if (file?.type !== 'asset') throw new Error('the build wrote no css');
    return String(file.source);
};

/** Whether each of css-ui's signs is mirrored: the arrow of an entry that opens more, twice, and the chain of the last board. */
const mirrored = async (page: Page, css: string, attributes: string): Promise<boolean[]> => {
    await page.setContent(`<!doctype html><html ${attributes}><style>${css}</style><body>
        <ul class="dropdown"><li><button class="dropdown-item" popovertarget="more">More</button></li></ul>
        <ul class="dropdown-signs">
            <li><button class="dropdown-item" popovertarget="more">More</button></li>
            <li><button class="dropdown-item dropdown-danger">Delete</button></li>
        </ul>
        <div id="more" popover></div>`);
    return page.evaluate(() => {
        const arrows = ['.dropdown', '.dropdown-signs'].map(
            (list) =>
                getComputedStyle(document.querySelector(`${list} .dropdown-item`)!, '::after').scale
        );
        const board = document.querySelector('.dropdown-signs > :last-child')!;
        const chain = getComputedStyle(board, '::before').backgroundPositionX;
        return [...arrows.map((scale) => scale === '-1 1'), chain === '100%'];
    });
};

const ALL = [true, true, true];

const NONE = [false, false, false];

test.describe('right to left', { tag: '@engines' }, () => {
    test('css-ui follows `dir`', async ({ page }) => {
        const css = readFileSync(CSS_UI, 'utf8');

        expect(await mirrored(page, css, 'dir="rtl"')).toEqual(ALL);
        expect(await mirrored(page, css, 'dir="ltr" lang="ar"')).toEqual(NONE);
    });

    // Red as soon as Vite leaves `:dir()` alone: then the section of the guide, the line in
    // `.storybook/main.ts` and the one in the findings can go.
    test('a release of Vite 8 follows `lang`', async ({ page }) => {
        const css = await release();

        expect(await mirrored(page, css, 'dir="rtl" lang="ar"')).toEqual(ALL);
        expect(await mirrored(page, css, 'dir="rtl"')).toEqual(NONE);
        expect(await mirrored(page, css, 'dir="ltr" lang="ar"')).toEqual(ALL);
    });

    test('a release with the line of the guide follows `dir`', async ({ page }) => {
        const css = await release(targetOfGuide());

        expect(await mirrored(page, css, 'dir="rtl"')).toEqual(ALL);
        expect(await mirrored(page, css, 'dir="ltr" lang="ar"')).toEqual(NONE);
    });
});
