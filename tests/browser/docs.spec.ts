/**
 * The built docs site: the home page and the fixture's page, as `npm run docs:build` left them. Its
 * playgrounds have a file of their own, `docs-playground.spec.ts`.
 *
 * `npm run docs:build`, then `npm run test:visual -- --grep "docs/"`.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { expect, type Locator, type Page, type Response, test } from '@playwright/test';
import { ROOT } from '../../scripts/docs/repo-references';
import { type AxeFailure, runAxe } from '../support/browser/axe';
import {
    code,
    FIXTURE,
    live,
    open,
    openLive,
    pagesWhere,
    playground,
    serveSite
} from '../support/browser/docs-site';

const HOME = '/';

/** The box of one example. */
const demo = (page: Page, example: string): Locator =>
    page.getByRole('group', { name: `Example fixture/${example}`, exact: true });

/** The first button of the tonal demo. */
const tonal = (page: Page): Locator =>
    demo(page, 'button-tonal-default').locator('.demo-live > *').first();

serveSite();

test('docs/served: a page with a film and pictures from outside asks no other computer @engines', async ({
    page
}) => {
    const outside: Response[] = [];
    page.on('response', (response) => {
        if (new URL(response.url()).hostname !== '127.0.0.1') outside.push(response);
    });
    await openLive(page, '/components/card.html');

    const hosts = new Set(outside.map((response) => new URL(response.url()).hostname));
    expect([...hosts].toSorted()).toEqual(['assets.guebbit.com', 'placedog.net']);
    // An answer the test made itself comes from no address.
    const addresses = await Promise.all(outside.map((response) => response.serverAddr()));
    expect(addresses.filter(Boolean)).toEqual([]);
});

test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('docs/served: the home page says what there is', async ({ page }) => {
        await open(page, HOME);

        await expect(page.getByRole('heading', { level: 1 })).toContainText('vue-ui');
        await expect(page.getByRole('status')).toHaveText(/component/);
    });

    test('docs/served: a component page is whole, its code behind a link', async ({ page }) => {
        await open(page, FIXTURE);

        await expect(demo(page, 'vue-press').getByRole('button', { name: 'Press' })).toBeVisible();
        await expect(live(page)).toBeVisible();
        await expect(code(page)).toContainText('<UiFixture>Send message</UiFixture>');
        for (const title of ['Props', 'Slots', 'Events', 'Classes', 'Variables', 'Source'])
            await expect(page.getByRole('heading', { level: 2, name: title })).toBeVisible();
        await expect(playground(page)).toContainText('to, it takes a route of your app.');
        await expect(page.locator('.vp-doc a[href*="github.com/Guebbit/css-ui"]')).toHaveCount(0);

        const link = demo(page, 'vue-press').locator('.demo-code').getByRole('link');

        await expect(link).toBeVisible();

        await open(page, (await link.getAttribute('href'))!);

        await expect(page.getByRole('heading', { level: 1 })).toHaveText('fixture/vue-press');
        await expect(page.locator('pre').last()).toContainText('presses');
    });

    test('docs/served: the source of a component is one press and a link away', async ({
        page
    }) => {
        await open(page, FIXTURE);
        const source = page.locator('h2#source + details');

        await expect(source.getByRole('link')).toBeHidden();

        await source.locator('summary').click();
        await open(page, (await source.getByRole('link').getAttribute('href'))!);

        await expect(page.locator('pre')).toContainText('defineComponent');
    });
});

test.describe('code that is loaded when it is opened', () => {
    test('docs/code: of a demo and of the source, not before', async ({ page }) => {
        const asked: string[] = [];
        page.on('request', (request) => {
            const { pathname } = new URL(request.url());
            if (pathname.startsWith('/code/')) asked.push(pathname);
        });
        await openLive(page, FIXTURE);
        const box = demo(page, 'vue-press');

        expect(asked).toEqual([]);

        const toggle = box.getByRole('button', { name: 'Code', exact: true });
        await toggle.click();

        await expect(box.locator('.demo-code .blocks > .active')).toContainText('presses');
        await expect(box.getByRole('link', { name: 'The code in a page' })).toHaveCount(0);

        await toggle.click();
        await toggle.click();
        const source = page.locator('h2#source + details');
        await source.locator('summary').click();

        await expect(source.locator('pre')).toContainText('defineComponent');
        expect(asked).toEqual(['/code/fixture/vue-press.html', '/code/fixture/source.html']);
    });

    test('docs/code: stays a link where it cannot be loaded, and the next try asks again', async ({
        page
    }) => {
        await page.route('**/code/**', (route) => route.abort());
        const said = await openLive(page, FIXTURE);
        const box = demo(page, 'vue-press');
        const toggle = box.getByRole('button', { name: 'Code', exact: true });
        await toggle.click();

        await expect(box.locator('.demo-code').getByRole('link')).toBeVisible();
        // The browser's own word, and the reason of ours.
        expect(said.join('\n')).toContain('TypeError: Failed to fetch');

        await page.unroute('**/code/**');
        await toggle.click();
        await toggle.click();

        await expect(box.locator('.demo-code pre').first()).toBeVisible();
    });

    /** What each sent, in bytes gzipped, when the code of its demos still stood in the page. */
    const WEIGHTS = { card: 75_059, 'input-choice': 75_228, 'input-select': 76_727 };

    for (const [name, before] of Object.entries(WEIGHTS))
        test(`docs/weight: ${name} sends less than half of the html it did`, () => {
            const html = readFileSync(
                path.join(ROOT, `docs/.vitepress/dist/components/${name}.html`)
            );

            expect(gzipSync(html).length).toBeLessThan(before / 2);
        });
});

for (const [name, address] of [
    ['home', HOME],
    ['fixture', FIXTURE]
])
    test(`docs/hydration: the ${name} page wakes up without a word`, async ({ page }) => {
        const said = await openLive(page, address);
        await page.waitForLoadState('networkidle');

        expect(said).toEqual([]);
    });

test('docs/outline: lists every section of the page', async ({ page }) => {
    await openLive(page, FIXTURE);

    await expect(page.locator('.VPDocAsideOutline a.outline-link')).toHaveText([
        'With a role of its own',
        'Try it',
        'Behaviour only Vue has',
        'Props',
        'Slots',
        'Events',
        'Classes',
        'Variables',
        'Source'
    ]);
});

/** Those that list their headings. */
const PAGES_WITH_OUTLINE = pagesWhere((text) => !/^aside: false$/m.test(text));

for (const address of PAGES_WITH_OUTLINE)
    test(`docs/outline: only headings of the page or the shell on ${address}`, async ({ page }) => {
        await openLive(page, address);
        const entries = await page
            .locator('.VPDocAsideOutline a.outline-link')
            .evaluateAll((links) =>
                links.map((link) => {
                    const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
                    const target = document.querySelector(`#${CSS.escape(id)}`);
                    // The Markdown step gives each heading it writes a link to itself.
                    const isOwn = target?.matches(':has(> .header-anchor), .relations-title');
                    return { text: link.textContent, isOwn };
                })
            );

        expect(entries.length).toBeGreaterThan(0);
        expect(entries.filter(({ isOwn }) => !isOwn)).toEqual([]);
    });

test('docs/outline: every page is asked', () => {
    expect(PAGES_WITH_OUTLINE.length).toBeGreaterThan(70);
});

/** Titles that components draw in the demos and the playgrounds of a page. */
const drawnTitles = (page: Page): Promise<string[]> =>
    page
        .locator('.demo-live :is(h1, h2, h3, h4, h5, h6)[id]')
        .evaluateAll((headings) => headings.map(({ textContent }) => textContent.trim()));

test.describe('titles inside a demo', () => {
    const DIALOG = '/components/dialog.html';

    // The served page has no list at all: VitePress writes it when the page wakes up.
    test('docs/outline: are not listed', async ({ page }) => {
        await openLive(page, DIALOG);
        const own = await page
            .locator('.vp-doc :is(h2, h3)[id]:not(.demo-live *, .overview-preview *)')
            .evaluateAll((headings) => headings.map(({ id }) => `#${id}`));
        const titles = await drawnTitles(page);
        const links = page.locator('.VPDocAsideOutline a.outline-link');

        expect(titles).toContain('Delete 3 photos?');
        expect(own).toContain('#places');
        await expect(links).toHaveCount(own.length);
        expect(
            await links.evaluateAll((all) => all.map((link) => link.getAttribute('href')))
        ).toEqual(own);
    });

    test('docs/outline: are not listed on a narrow screen', async ({ page }) => {
        await page.setViewportSize({ width: 600, height: 800 });
        await openLive(page, DIALOG);
        await page.getByRole('button', { name: 'On this page' }).click();
        const menu = page.locator('.VPLocalNavOutlineDropdown .items');

        await expect(menu.getByRole('link', { name: 'Places' })).toBeVisible();
        expect(await menu.getByRole('link', { name: 'Delete 3 photos?' }).count()).toBe(0);
    });

    test('docs/search: are not found', async ({ page }) => {
        await openLive(page, DIALOG);
        await page.getByRole('button', { name: 'Search' }).click();
        const search = page.locator('.VPLocalSearchBox');

        const found = search.locator('.result');
        await search.getByRole('searchbox').fill('Dialog');
        await expect(found.first()).toBeVisible();
        const before = await found.allTextContents();
        await search.getByRole('searchbox').fill('Delete 3 photos');
        // The old results stand until the new ones are there.
        await expect.poll(() => found.allTextContents()).not.toEqual(before);

        expect(await search.locator('.result .title', { hasText: 'photos' }).count()).toBe(0);
    });
});

test('docs/import: a component says how it comes into an app, css included', async ({ page }) => {
    await openLive(page, '/components/button.html');
    const block = page.locator('h2#import + div');

    await expect(block).toContainText("import { UiButton, UiButtonGroup } from '@guebbit/vue-ui';");
    await expect(block).toContainText("import '@guebbit/css-ui/dist/atoms/button.css';");
    // Two components on one page: each has its own entry.
    await expect(page.locator('.VPDocAsideOutline a[href="#uibuttongroup"]')).toHaveCount(1);
});

test.describe('a demo that moves', () => {
    test('docs/play: shows it as under the pointer, then at rest again', async ({ page }) => {
        await openLive(page, FIXTURE);

        await expect(tonal(page)).toHaveClass(/animate-on-hover/);

        await demo(page, 'button-tonal-default').getByRole('button', { name: 'Play' }).click();

        await expect(tonal(page)).toHaveClass(/animate-on-active/);
        await expect(tonal(page)).toHaveClass(/animate-on-hover/, { timeout: 4000 });
        await expect(tonal(page)).not.toHaveClass(/active/);
    });

    test('docs/play: says why nothing moves for who asked for less motion', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await openLive(page, FIXTURE);
        const box = demo(page, 'button-tonal-default');

        await expect(box.getByRole('status')).toBeEmpty();

        await box.getByRole('button', { name: 'Play' }).click();

        await expect(box.getByRole('status')).toContainText('This is intended');
    });

    test('docs/play: is only where something waits for it', async ({ page }) => {
        await openLive(page, FIXTURE);
        const plays = (example: string): Locator =>
            demo(page, example).getByRole('button', { name: 'Play' });

        await expect(plays('button-tonal-default')).toHaveCount(1);
        await expect(playground(page).getByRole('button', { name: 'Play' })).toHaveCount(0);
    });

    /** Some only draw the class: their source says it in a function or in a script. */
    const PAGES_WITH_DEMO = pagesWhere((text) => /^<Demo /m.test(text));

    for (const address of PAGES_WITH_DEMO)
        test(`docs/play: stands on every demo that waits for the pointer, ${address}`, async ({
            page
        }) => {
            await openLive(page, address);
            const silent = await page.locator('.demo:has(> .demo-code)').evaluateAll((boxes) =>
                boxes
                    .filter(
                        (box) =>
                            // A playground has the control `animate` for it.
                            box.getAttribute('aria-label')!.startsWith('Example ') &&
                            [...box.querySelectorAll('.demo-live [class]')].some((element) =>
                                [...element.classList].some((name) => name.endsWith('on-hover'))
                            ) &&
                            !box.querySelector('.demo-play')
                    )
                    .map((box) => box.getAttribute('aria-label'))
            );

            await expect(page.getByRole('group', { name: /^Example / }).first()).toBeVisible();
            expect(silent).toEqual([]);
        });

    test('docs/play: many pages are asked', () => {
        expect(PAGES_WITH_DEMO.length).toBeGreaterThan(70);
    });
});

test('docs/demo: a component without a role has no switch for one', async ({ page }) => {
    await openLive(page, '/components/panel.html');

    await expect(page.getByRole('group', { name: /^Example panel/ }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'No role' })).toHaveCount(0);
});

for (const width of [1280, 1360, 1920])
    test(`docs/demo: the bar stands on one line in a window of ${width} @engines`, async ({
        page
    }) => {
        await page.setViewportSize({ width, height: 900 });
        await openLive(page, '/components/list.html');
        // The longest one: Play, the switch, a chosen width with its number, direction, Playground, code.
        const bar = page.locator('.demo-bar:has(.demo-play):has(.demo-switch)').first();
        await bar.getByRole('slider').press('ArrowLeft');

        await expect(bar.locator('output')).toHaveText(/^\d+px$/);

        const { height, free } = await bar.evaluate((element) => {
            const { columnGap, paddingInlineStart } = getComputedStyle(element);
            const parts = [...element.children].map((part) => part.getBoundingClientRect().width);
            const used = parts.reduce((sum, part) => sum + part, 0);
            const gaps = (Number.parseFloat(columnGap) || 0) * (parts.length - 1);
            const room = element.clientWidth - 2 * Number.parseFloat(paddingInlineStart);
            return { height: element.clientHeight, free: room - used - gaps };
        });

        // One row of buttons, 28px each, and the room around it.
        expect(height).toBeLessThan(28 * 2);
        // The browser of the tests hides its scrollbar. A reader's takes 15px of the page.
        expect(free).toBeGreaterThanOrEqual(15);
    });

/** The pages whose examples have the switch "Brand / No role". */
const PAGES_WITH_ROLE = pagesWhere((text) =>
    text.split('\n').some((line) => line.startsWith('<Demo ') && !line.includes('no-role'))
).filter((address) => address.startsWith('/components/'));

for (const address of PAGES_WITH_ROLE)
    test(`docs/demo: the switch for a role changes each example that has one, ${address}`, async ({
        page
    }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await openLive(page, address);
        await page.addStyleTag({
            content: '*, ::before, ::after { transition: none !important; }'
        });
        const switched = page.locator('.demo:has(.demo-switch)');

        await expect(switched.first()).toBeVisible();

        const unchanged = await switched.evaluateAll((boxes) => {
            const paints = [
                'color',
                'background-color',
                'background-image',
                'fill',
                'stroke',
                'stop-color',
                'border-top-color',
                'border-right-color',
                'border-bottom-color',
                'border-left-color',
                'outline-color',
                'box-shadow',
                'text-shadow',
                'text-decoration-color',
                'accent-color',
                '-webkit-text-stroke-color'
            ];
            return boxes
                .filter((box) => {
                    const stage = box.querySelector('.demo-stage')!;
                    const parts = [...stage.querySelectorAll('.demo-live *')];
                    // Some colours come only when the pointer is there.
                    for (const part of stage.querySelectorAll('.demo-live [class]')) {
                        const classes = part.getAttribute('class')!;
                        part.setAttribute(
                            'class',
                            `${classes.replaceAll('on-hover', 'on-active')} active`
                        );
                    }
                    const [withRole, without] = [true, false].map((isOn) => {
                        stage.classList.toggle('use-brand', isOn);
                        return parts
                            .flatMap((part) =>
                                [undefined, '::before', '::after'].flatMap((pseudo) => {
                                    const style = getComputedStyle(part, pseudo);
                                    return paints.map((paint) => style.getPropertyValue(paint));
                                })
                            )
                            .join(';');
                    });
                    return withRole === without;
                })
                .map((box) => box.getAttribute('aria-label'));
        });

        expect(unchanged, 'write `no-role` on their <Demo>').toEqual([]);
    });

test('docs/demo: the switch is asked for on most pages', () => {
    expect(PAGES_WITH_ROLE.length).toBeGreaterThan(50);
});

test.describe('a demo', () => {
    test('docs/demo: neighbours on separate lines have a gap', async ({ page }) => {
        await openLive(page, FIXTURE);
        const buttons = demo(page, 'vue-press').locator('.demo-live button');
        const [first, second] = await Promise.all([
            buttons.nth(0).boundingBox(),
            buttons.nth(1).boundingBox()
        ]);

        expect(second!.x - (first!.x + first!.width)).toBeGreaterThan(3);
        // The blank itself: outside a flex box it is the only gap there is.
        expect(await buttons.nth(0).evaluate((button) => button.nextSibling?.nodeType)).toBe(3);
    });

    test('docs/demo: is alive, and a link stays on the page', async ({ page }) => {
        await openLive(page, FIXTURE);
        await demo(page, 'vue-press').getByRole('button', { name: 'Press' }).click();
        await demo(page, 'vue-link').getByRole('link', { name: 'Next page' }).click();

        await expect(demo(page, 'vue-press').getByLabel('Presses')).toHaveText('1');
        await expect(demo(page, 'vue-link').getByLabel('Address')).toHaveText('/next');
        expect(new URL(page.url()).pathname).toBe(FIXTURE);
    });

    test('docs/demo: a component does not wear the look of the text around it', async ({
        page
    }) => {
        await openLive(page, FIXTURE);

        await expect(demo(page, 'vue-link').getByRole('link', { name: 'Next page' })).toHaveCSS(
            'text-decoration-line',
            'none'
        );
    });

    test('docs/demo: one role for the page, none where the code has a colour', async ({ page }) => {
        await openLive(page, FIXTURE);
        const other = demo(page, 'vue-link').locator('.demo-stage');

        await expect(other).toHaveClass(/use-brand/);

        await demo(page, 'vue-press').getByRole('button', { name: 'No role' }).click();

        await expect(other).not.toHaveClass(/use-brand/);

        const own = demo(page, 'button-tonal-primary');

        await expect(own.getByRole('button', { name: 'No role' })).toHaveCount(0);

        await own.getByRole('button', { name: 'Code', exact: true }).click();

        await expect(own.getByRole('link', { name: 'add your own colour' })).toHaveAttribute(
            'href',
            '/guide/add-your-own-colour.html'
        );
    });

    test('docs/demo: width, direction and code by keyboard', async ({ page }) => {
        await openLive(page, FIXTURE);
        const box = demo(page, 'button-tonal-default');
        const stage = box.locator('.demo-stage');
        await box.getByLabel('Width').focus();
        await page.keyboard.press('Home');

        await expect.poll(async () => (await stage.boundingBox())!.width).toBe(320);
        await expect(box.getByLabel('Width')).toHaveAttribute('aria-valuetext', '320 pixels');

        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect(stage).toHaveAttribute('dir', 'rtl');

        await page.keyboard.press('Tab');
        await page.keyboard.press('Enter');

        await expect(box.locator('.demo-code')).toBeVisible();
        await expect(box.getByRole('button', { name: 'Code', exact: true })).toBeFocused();
    });

    test('docs/demo: the width stands at its end when it is full', async ({ page }) => {
        await page.setViewportSize({ width: 900, height: 900 });
        await openLive(page, '/components/card-pricing.html');
        const box = page.getByRole('group', { name: /^Example/ }).first();
        const slider = box.getByLabel('Width');
        const left = (): Promise<number> =>
            slider.evaluate((field: HTMLInputElement) => Number(field.max) - field.valueAsNumber);
        await page.setViewportSize({ width: 1920, height: 900 });
        const room = await box.evaluate((frame) => frame.clientWidth);

        await expect(slider).toHaveAttribute('max', String(room));
        expect(await left()).toBe(0);

        await slider.press('ArrowLeft');

        await expect(slider).toHaveAttribute('aria-valuetext', `${room - 1} pixels`);
        expect(await left()).toBe(1);
    });

    test('docs/demo: a caption opens the tab of its code', async ({ page }) => {
        await openLive(page, FIXTURE);
        const box = demo(page, 'button-tonal-default');

        await expect(box.locator('.demo-code')).toBeHidden();

        await box.getByRole('button', { name: 'Code of disabled' }).click();

        await expect(box.locator('.demo-code .blocks > .active')).toContainText('disabled');
        await expect(box.locator('.demo-code .tabs input:checked + label')).toHaveText('disabled');
    });

    test('docs/demo: nothing clips, and the page can give it room', async ({ page }) => {
        await openLive(page, FIXTURE);
        const overflows = await page
            .locator('.demo, .demo-stage, .demo-tiles, .demo-tile, .demo-live')
            .evaluateAll((parts) => parts.map((part) => getComputedStyle(part).overflow));

        // Five boxes, each with its four parts.
        expect(overflows.length).toBeGreaterThanOrEqual(25);
        expect(new Set(overflows)).toEqual(new Set(['visible']));

        // From the `<style>` of the page itself: 4em.
        for (const box of [demo(page, 'vue-press'), playground(page)])
            await expect(box.locator('.demo-live')).toHaveCSS('min-height', '64px');
    });
});

test('docs/motion: says that still demos are intended, only where they are', async ({ page }) => {
    await openLive(page, FIXTURE);
    const line = page.getByText('Your system asks for less motion');

    await expect(line).toHaveCount(0);

    await page.emulateMedia({ reducedMotion: 'reduce' });

    await expect(line).toBeVisible();
});

test('docs/search: does not find the fixture', async ({ page }) => {
    await openLive(page, HOME);
    await page.getByRole('button', { name: 'Search' }).click();
    // The home page has a search box of its own, for the catalogue.
    const search = page.locator('.VPLocalSearchBox');
    await search.getByRole('searchbox').fill('UiFixture');

    await expect(search.locator('.no-results')).toBeVisible();
});

/** What VitePress's own theme fails, by rule and by the start of the element. */
const VITEPRESS_FAILURES = [
    // A group of the sidebar is a button with a button in it.
    { rule: 'nested-interactive', element: '<div class="item" role="button"' },
    // The button is named "Search" and shows its keys too.
    { rule: 'label-content-name-mismatch', element: '<button type="button" class="DocSearch' },
    // The colours of code are those of its default themes, as on css-ui's site.
    { rule: 'color-contrast', element: '<span style="--shiki-light' }
];

/** Whether VitePress has to repair it, not we. */
const isOfVitepress = ({ rule, element }: AxeFailure): boolean =>
    VITEPRESS_FAILURES.some((known) => known.rule === rule && element.startsWith(known.element));

for (const scheme of ['light', 'dark'] as const)
    for (const [name, address] of [
        ['home', HOME],
        ['fixture', FIXTURE]
    ])
        test(`docs/axe: the ${name} page, ${scheme}`, async ({ page }) => {
            await page.emulateMedia({ colorScheme: scheme });
            await openLive(page, address);
            const codeButtons = page.getByRole('button', { name: 'Code', exact: true });
            for (const button of await codeButtons.all())
                if ((await button.getAttribute('aria-expanded')) === 'false') await button.click();
            await page.locator('.demo details').evaluateAll((groups) => {
                for (const group of groups) (group as HTMLDetailsElement).open = true;
            });
            // The components on the stages are css-ui's colours, judged in `axe.spec.ts`.
            await page
                .locator('.demo-live')
                .evaluateAll((stages) => stages.map((stage) => stage.replaceChildren()));

            const failures = await runAxe(page.locator('body'));

            expect(failures.filter((failure) => !isOfVitepress(failure))).toEqual([]);
        });

for (const [name, address] of [
    ['home', HOME],
    ['fixture', FIXTURE]
])
    test(`docs/phone: the ${name} page does not scroll sideways at 360px`, async ({ page }) => {
        await page.setViewportSize({ width: 360, height: 740 });
        await openLive(page, address);

        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
    });

for (const [folder, component] of [
    ['card-calendar', 'UiCardCalendar'],
    ['card-event-lite', 'UiCardEventLite'],
    ['card-event-long', 'UiCardEventLong'],
    ['card-event-minimal', 'UiCardEventMinimal']
])
    test(`docs/dates: ${component} tells a screen reader the whole date`, async ({ page }) => {
        const said = await openLive(page, `/components/${folder}.html`);

        await expect(
            page
                .getByRole('group', { name: `Playground of ${component}` })
                .getByRole('img', { name: 'Wednesday, August 14, 2030 at 7:00 PM', exact: true })
        ).toHaveCount(1);
        expect(said).toEqual([]);
    });

test('docs/phone: a table is a list of props, and still a table to a screen reader', async ({
    page
}) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openLive(page, FIXTURE);
    const row = page.getByRole('row', { name: /^size / });
    const [name, description] = await Promise.all([
        row.getByRole('cell').first().boundingBox(),
        row.locator('[data-label=Description]').boundingBox()
    ]);

    await expect(page.getByRole('table').first()).toBeVisible();
    expect(description!.y).toBeGreaterThan(name!.y);
    // The whole width is the description's.
    expect(description!.width).toBeGreaterThan(300);
});
