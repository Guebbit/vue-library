/**
 * The harness itself: mistakes planted on purpose, each of which must be reported in words that
 * name the place and the property. Everything here is made-up html, so no component can turn it red.
 */
import type { Locator, Page } from '@playwright/test';
import { listExamples } from '../../scripts/docs/examples/read';
import { comeToRest, runAxe, weakTexts } from '../support/browser/axe';
import {
    attachPictures,
    compareDrawings,
    type Comparison,
    describeBlank,
    describePixels,
    describeStyle,
    MAX_PIXEL_RATIO
} from '../support/browser/comparison';
import { expectSnapshot } from '../support/browser/snapshots';
import { expect, openStage, type Stage, test } from '../support/browser/stage';
import { judgeAxe } from '../support/examples/exceptions';
import { readReference } from '../support/examples/reference';

/** A box with a dot in it, large enough not to be blank. */
const BOX = `
<div class="box" style="width: 120px; height: 60px; background: rgb(0 90 120); border-radius: 8px; box-shadow: 0 2px 4px rgb(0 0 0 / 50%)">
    <span class="dot" style="display: block; width: 6px; height: 6px; background: rgb(255 0 0)"></span>
</div>`;

/** Compares two texts that share a style. */
const compare = (stage: Stage, reference: string, current: string, style = '') =>
    compareDrawings(stage, { html: reference, style }, { html: current, style });

/** The width of the box's outline. */
const outlineOf = (root: Locator): Promise<string> =>
    root
        .locator('.box')
        .evaluate((element) => getComputedStyle(element).getPropertyValue('outline-width'));

/** What a comparison says about the look. */
const lookOf = ({ styles, pixels }: Comparison): string[] => [
    ...describeBlank(pixels),
    ...styles.map((difference) => describeStyle(difference)),
    ...(pixels.canvasDiffRatio > MAX_PIXEL_RATIO ? [describePixels(pixels)] : [])
];

test('harness/look: equal html has no difference @engines', async ({ stage }) => {
    const found = await compare(stage, BOX, BOX);

    expect(lookOf(found)).toEqual([]);
    expect(found.pixels.canvasDiffRatio).toBe(0);
    expect(found.problems).toEqual([]);
});

test('harness/look: names an extra wrapper', async ({ stage }) => {
    const found = await compare(stage, BOX, `<div>${BOX}</div>`);

    expect(lookOf(found)).toEqual(['elements · number: css-ui 2, ours 3']);
});

test('harness/look: names a wrong radius @engines', async ({ stage }) => {
    const found = await compare(stage, BOX, BOX.replace('radius: 8px', 'radius: 2px'));

    // Too small for the pixels to say it: only the styles do.
    expect(lookOf(found)).toEqual(['box · radius: css-ui [8,8,8,8], ours [2,2,2,2]']);
});

test('harness/look: names a wrong colour on a small element @engines', async ({ stage }) => {
    const found = await compare(stage, BOX, BOX.replace('rgb(255 0 0)', 'rgb(0 200 0)'));

    expect(lookOf(found)).toEqual(['dot · fill: css-ui [255,0,0,255], ours [0,200,0,255]']);
});

test('harness/look: names a wrong shadow', async ({ stage }) => {
    const found = await compare(stage, BOX, BOX.replace('0 2px 4px', '0 6px 4px'));

    expect(lookOf(found).join('\n')).toContain('box · shadow: css-ui {"lengths":"0 2 4 0"');
});

test('harness/look: names a wrong size, in styles and pixels @engines', async ({ stage }, info) => {
    const found = await compare(stage, BOX, BOX.replace('height: 60px', 'height: 90px'));
    await attachPictures(info, found);

    expect(lookOf(found)).toEqual([
        'box · size: css-ui [120,60], ours [120,90]',
        expect.stringMatching(/^pixels: [\d.]+ % of the stage differ/)
    ]);
    // What a red comparison leaves in the report.
    expect(info.attachments.map(({ name, contentType }) => [name, contentType])).toEqual([
        ['css-ui', 'image/png'],
        ['ours', 'image/png'],
        ['difference', 'image/png']
    ]);
});

test('harness/look: names a lost quotation mark', async ({ stage }) => {
    const style = '.quote::before { content: "“"; color: rgb(200 0 0); font-size: 60px; }';
    const quote = '<p class="quote">Words that somebody said</p>';
    const found = await compare(
        stage,
        quote,
        quote.replace('class="quote"', 'class="quote" style="--x: 1"'),
        `${style} .quote[style]::before { color: rgb(0 0 200); }`
    );

    expect(lookOf(found)[0]).toContain('quote::before · text colour');
});

test('harness/blank: is red when one side or both draw nothing', async ({ stage }) => {
    const nothing = '<div style="width: 10px; height: 10px"></div>';

    expect(lookOf(await compare(stage, nothing, nothing))).toEqual([
        expect.stringContaining("css-ui's side is blank")
    ]);
    expect(lookOf(await compare(stage, nothing, BOX))[0]).toContain("css-ui's side is blank");
    expect(lookOf(await compare(stage, BOX, nothing))).toContain('our side is blank');
});

test('harness/console: a warning is a problem, a late one too @engines', async ({ stage }) => {
    const read = () =>
        stage.page.evaluate(() => {
            // eslint-disable-next-line no-console -- the mistake that is planted
            console.warn('[vue-ui] planted');
            // eslint-disable-next-line no-console -- the mistake that is planted
            requestAnimationFrame(() => console.error('late'));
        });

    const { problems } = await stage.show({ html: BOX, style: '' }, read);

    expect(problems).toEqual(['console warning: [vue-ui] planted', 'console error: late']);
    // And it is not told of the next drawing.
    const next = await compare(stage, BOX, BOX);
    expect(next.problems).toEqual([]);
});

test('harness/console: a page of its own collects them too', async ({ page }) => {
    const messages = await openStage(page);
    // eslint-disable-next-line no-console -- the mistake that is planted
    await page.evaluate(() => console.warn('[vue-ui] planted'));

    expect(messages.take()).toEqual(['console warning: [vue-ui] planted']);
});

test('harness/body: an element left behind is a problem, and is removed', async ({ stage }) => {
    const { problems } = await stage.show({ html: BOX, style: '' }, () =>
        stage.page.evaluate(() => {
            document.body.append(document.createElement('aside'));
        })
    );

    expect(problems).toEqual(['left in <body> after unmounting: <aside></aside>']);
    await expect(stage.page.locator('aside')).toHaveCount(0);
});

test('harness/style: a style is gone with its drawing', async ({ stage }) => {
    const style = '.box { outline: 7px solid red; }';

    const styled = await stage.show({ html: BOX, style }, outlineOf);
    const plain = await stage.show({ html: BOX, style: '' }, outlineOf);

    expect(styled.seen).toBe('7px');
    expect(plain.seen).not.toBe('7px');
});

test('harness/pictures: names one css-ui does not have', async ({ stage }) => {
    const { problems } = await stage.show(
        { html: '<img alt="" src="/art/no-such-picture.svg">', style: '' },
        () => Promise.resolve()
    );

    expect(problems).toContain('no picture at /art/no-such-picture.svg');
});

test('harness/pictures: replaces one from outside', async ({ stage }) => {
    const { problems, seen } = await stage.show(
        { html: '<img alt="" src="https://placedog.net/500/300">', style: '' },
        (root) => root.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)
    );

    expect(problems).toEqual([]);
    expect(seen).toBeGreaterThan(0);
});

test('harness/examples: names one that does not exist', async ({ stage }) => {
    await expect(
        stage.show({ example: 'button/no-such' }, () => Promise.resolve())
    ).rejects.toThrow('There is no example "button/no-such"');
    // The reader finds real ones, so a run that compares nothing is no green run.
    expect(listExamples('fixture').length).toBeGreaterThan(0);
});

test('harness/freeze: a wall of moving rows equals itself twenty times', async ({ stage }) => {
    test.setTimeout(120_000);
    const rows = readReference({ folder: 'panel-wall', file: 'panel-wall-variants-default' }).find(
        ({ name }) => name === 'rows'
    );
    expect(rows).toBeDefined();

    const differences: string[] = [];
    for (let run = 1; run <= 20; run += 1) {
        const found = await compare(stage, rows!.html, rows!.html);
        differences.push(
            ...lookOf(found).map((line) => `run ${run}: ${line}`),
            ...(found.pixels.canvasDiffRatio > 0
                ? [`run ${run}: ${describePixels(found.pixels)}`]
                : [])
        );
    }

    expect(differences).toEqual([]);
});

test('harness/freeze: an animation that follows the scroll is left alone', async ({ stage }) => {
    const [{ html }] = readReference({
        folder: 'panel-stack',
        file: 'panel-stack-regular-default'
    });

    const found = await compare(stage, html, html);

    expect(found.problems).toEqual([]);
    expect(lookOf(found)).toEqual([]);
});

/** What axe finds on one piece of html, on the light surface. */
const axeOf = async (stage: Stage, html: string) => {
    const { seen } = await stage.show({ html, style: '' }, runAxe);
    return seen;
};

test('harness/axe: an icon button without a name fails @engines', async ({ stage }) => {
    const button = '<button type="button"><svg viewBox="0 0 24 24"></svg></button>';
    const named = button.replace('<button', '<button aria-label="Close"');

    const { problems } = judgeAxe(await axeOf(stage, button), [], [], 'light');

    expect(problems[0]).toBe('axe button-name on light: ours 1, css-ui 0');
    expect(problems[1]).toContain('<button type="button">');
    expect(judgeAxe(await axeOf(stage, named), [], [], 'light').problems).toEqual([]);
});

test('harness/axe: faint text passes only where css-ui has it too', async ({ stage }) => {
    const faint = await axeOf(stage, '<p style="color: rgb(200 200 200)">Faint</p>');
    const readable = await axeOf(stage, '<p>Readable</p>');

    expect(judgeAxe(faint, faint, [], 'light').problems).toEqual([]);
    expect(judgeAxe(faint, readable, [], 'light').problems[0]).toBe(
        'axe color-contrast on light: ours 1, css-ui 0'
    );
});

test('harness/axe: the dark surface is another ground', async ({ stage }) => {
    const text = '<p style="color: rgb(20 20 20)">Dark on dark</p>';
    const onDark = await stage.show({ html: text, style: '' }, runAxe, 'dark');

    expect(await axeOf(stage, text)).toEqual([]);
    expect(onDark.seen.map(({ rule }) => rule)).toEqual(['color-contrast']);
});

test('harness/snapshots: a file that says less than the page is red', async ({ stage }) => {
    const html = '<label><input type="checkbox" checked> News</label><p>Once a week</p>';
    const whole = '- checkbox "News" [checked]\n- text: News\n- paragraph: Once a week';
    const compare = (written: string) =>
        stage.show({ html, style: '' }, (root) => expectSnapshot(root, written, 'x'));

    await compare(whole);
    // A changed name, a lost text, a lost state, a lost name, and a new file.
    await expect(compare(whole.replace('"News"', '"Mail"'))).rejects.toThrow('tree of x');
    await expect(compare(whole.replace('\n- paragraph: Once a week', ''))).rejects.toThrow(
        'tree of x'
    );
    await expect(compare(whole.replace(' [checked]', ''))).rejects.toThrow('tree of x');
    await expect(compare(whole.replace(' "News"', ''))).rejects.toThrow('tree of x');
    await expect(compare('\n')).rejects.toThrow('the snapshot of x is empty');
});

/** Black on white, but on its way there or back it is too light to read. */
const FADES = `
<style>
    @keyframes appear { from { opacity: 0.1; } }
    @keyframes leave { to { color: #ccc; } }
    @keyframes turn { to { rotate: 1turn; } }
    .fades { background: #fff; color: #000; }
    .appear { animation: appear 0.6s linear; }
    .later { transition: opacity 0.6s linear; opacity: 0.1; }
    .leave { animation: leave 0.6s linear forwards; }
    .turn { width: 10px; height: 10px; background: #000; animation: turn 1s linear infinite; }
    .stopped { animation: appear 0.6s linear paused; }
</style>`;

/** Draws a page of its own: the stage would stop every animation. */
const draw = (page: Page, html: string): Promise<void> =>
    page.setContent(`<!doctype html><title>t</title>${FADES}<main class="fades">${html}</main>`);

for (const [name, judge] of Object.entries({
    runAxe: (page: Page) => runAxe(page.locator('.fades')),
    weakTexts: (page: Page) => weakTexts(page, '.fades')
}))
    test.describe(`harness/axe: ${name}`, { tag: '@engines' }, () => {
        test(`harness/axe: ${name} judges a text that fades in by its end`, async ({ page }) => {
            await draw(page, '<p class="appear">Words</p>');

            expect(await judge(page)).toEqual([]);
        });

        test(`harness/axe: ${name} waits for what one fade starts when it ends`, async ({
            page
        }) => {
            await draw(
                page,
                `<p class="appear" onanimationend="this.nextElementSibling.style.opacity = 1">One</p>
                <p class="later">Two</p>`
            );

            expect(await judge(page)).toEqual([]);
        });

        test(`harness/axe: ${name} finds a text that fades to a weak colour`, async ({ page }) => {
            await draw(page, '<p class="leave">Words</p>');

            expect(await judge(page)).toMatchObject([{ rule: 'color-contrast' }]);
        });

        test(`harness/axe: ${name} is not held up by what never ends, stands still or is taken away`, async ({
            page
        }) => {
            await draw(
                page,
                `<div class="turn"></div><div class="turn stopped"></div>
                <p class="appear" onanimationstart="setTimeout(() => this.remove(), 100)">Gone</p>`
            );

            expect(await judge(page)).toEqual([]);
        });
    });

test('harness/axe: a fade that ended while the page was busy is drawn to its end first @engines', async ({
    page
}) => {
    await draw(page, '<p class="appear">Words</p>');

    const opacity = await page.evaluate<string>(`(async () => {
        const text = document.querySelector('.appear');
        await new Promise(requestAnimationFrame);
        // The next task comes before the next frame, and long after the end.
        const { port1, port2 } = new MessageChannel();
        const nextTask = new Promise((resolve) => { port1.onmessage = resolve; });
        port2.postMessage('');
        const start = performance.now();
        while (performance.now() - start < 1000);
        await nextTask;
        await (${comeToRest.toString()})(text);
        return getComputedStyle(text).opacity;
    })()`);

    expect(opacity).toBe('1');
});
