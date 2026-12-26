/**
 * The tab Code: every playground prints there what it prints in the docs, and a demo what it draws.
 */
import { expect, test } from '@playwright/test';
import { readExample } from '../../scripts/docs/examples/read';
import { openPreview, openStory, printedCodes } from './preview';
import { docsCodes, stories } from './site';

/** Into how many tests the playgrounds are dealt. */
const PARTS = 4;

const flat = (text: string): string => text.replaceAll(/\s+/g, ' ').trim();

const inDocs = docsCodes();

test('the docs have the code of every playground', () => {
    expect(Object.keys(inDocs).toSorted()).toEqual(
        stories
            .filter(({ kind }) => kind === 'playground')
            .map(({ id }) => id)
            .toSorted()
    );
    expect(Object.values(inDocs).filter((code) => !code.includes('<Ui'))).toEqual([]);
});

for (let part = 0; part < PARTS; part += 1)
    test(`a playground prints the code of the docs, part ${part + 1} of ${PARTS}`, async ({
        page
    }) => {
        const ids = Object.keys(inDocs).filter((_, place) => place % PARTS === part);
        await openPreview(page, 'light');
        const printed = await printedCodes(page, ids);

        expect(ids.length).toBeGreaterThan(20);
        expect(printed).toEqual(Object.fromEntries(ids.map((id) => [id, inDocs[id]])));
    });

test('a demo prints what it draws, and says when that is a part of the file', async ({ page }) => {
    const parts = stories.filter(({ kind, only }) => kind === 'demo' && only);
    const whole = stories.filter(({ kind, only }) => kind === 'demo' && !only).slice(0, 20);
    const all = [...parts, ...whole];
    await openPreview(page, 'light');
    const printed = await printedCodes(
        page,
        all.map(({ id }) => id)
    );
    const facts = all.map(({ id, file, only }) => {
        const { regions } = readExample(file);
        const code = flat(printed[id]);
        const drawn = regions.filter(({ name }) => !only || only.includes(name));
        return {
            id,
            isPart: code.startsWith('<!-- Part of the file -->'),
            shouldBe: drawn.length < regions.length,
            // Two regions may be written alike: then the text says nothing.
            missing: drawn.filter(({ template }) => !code.includes(flat(template))).length,
            tooMuch: regions.filter(
                ({ template }) =>
                    code.includes(flat(template)) &&
                    drawn.every((one) => !flat(one.template).includes(flat(template)))
            ).length
        };
    });

    expect(parts.length).toBeGreaterThan(30);
    expect(
        facts.filter(
            ({ isPart, shouldBe, missing, tooMuch }) => isPart !== shouldBe || missing + tooMuch > 0
        )
    ).toEqual([]);
});

test('one example of a demo is drawn and printed by itself, also the one called "all"', async ({
    page
}) => {
    const story = await openStory(page, 'card-countdown--vue-live');

    await expect(story.locator('.demo-live')).toHaveCount(4);

    await page.locator('#control-example').selectOption('all');

    await expect(story.locator('.demo-live')).toHaveCount(1);

    await page.getByRole('tab', { name: /^Code/ }).click();
    const code = page.locator('#storybook-panel-root pre').first();

    await expect(code).toContainText('Part of the file');
    await expect(code).not.toContainText('Italian');
    await expect(code).not.toContainText('by the minute');
});
