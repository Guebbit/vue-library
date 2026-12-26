/**
 * Every story of the built Storybook draws, on a light and on a dark page, and says nothing in the
 * console. One after the other in few pages: changing the story is much faster than loading the page
 * again. Looks, axe and the keyboard have their tests on the examples themselves, in `tests/browser`.
 */
import { expect, test } from '@playwright/test';
import { blankTiles, openPreview, show } from './preview';
import { stories, tilesWithText } from './site';

/** Into how many tests the stories are dealt, for each page. */
const PARTS = 16;

/** Whether each tile of a story has a text, by its id. */
const texts = new Map(stories.map((story) => [story.id, tilesWithText(story)]));

/** Chromium's word on a css line of css-ui, not on a story. */
const KNOWN = 'position-visibility: anchors-visible';

for (const theme of ['light', 'dark'] as const)
    for (let part = 0; part < PARTS; part += 1)
        test(`every story, ${theme}, part ${part + 1} of ${PARTS}`, async ({ page, request }) => {
            const index = await request.get('index.json');
            const { entries } = (await index.json()) as { entries: Record<string, unknown> };
            const ids = Object.keys(entries).filter((_, place) => place % PARTS === part);
            expect(ids.length).toBeGreaterThan(0);

            const said: Record<string, string[]> = {};
            let current = 'before the first story';
            const note = (text: string): void => {
                said[current] = [...(said[current] ?? []), text.slice(0, 300)];
            };
            page.on('pageerror', (error) => {
                note(error.message);
            });
            page.on('console', (message) => {
                const isLoud = ['warning', 'error'].includes(message.type());
                if (isLoud && !message.text().includes(KNOWN)) note(message.text());
            });

            await openPreview(page, theme);
            for (const id of ids) {
                current = id;
                const end = await show(page, id);
                if (end !== 'storyFinished') note(end);
                const drawn = await page.evaluate(() => ({
                    isDark: document.documentElement.classList.contains('dark'),
                    tiles: document.querySelectorAll('.demo-live').length
                }));
                const expected = texts.get(id)!;
                if (drawn.tiles !== expected.length) note(`draws ${drawn.tiles} tiles`);
                const blank = await blankTiles(page, expected);
                if (blank.length > 0) note(`draws nothing in tile ${blank.join(', ')}`);
                if (drawn.isDark !== (theme === 'dark')) note(`is not ${theme}`);
            }

            expect(said).toEqual({});
        });

test('a tile in which nobody sees anything is found', async ({ page }) => {
    const tiles = {
        text: '<p>Words</p>',
        picture: '<i style="display: block; width: 20px; height: 20px"></i>',
        nothing: '',
        flat: '<div></div>',
        hidden: '<p style="visibility: hidden">Words</p>',
        'without its words': '<div style="height: 20px"></div>'
    };
    await page.setContent(
        Object.values(tiles)
            .map((tile) => `<div class="demo-live">${tile}</div>`)
            .join('')
    );
    const names = Object.keys(tiles);
    const blank = await blankTiles(
        page,
        names.map((name) => name !== 'picture')
    );

    expect(blank.map((place) => names[place])).toEqual([
        'nothing',
        'flat',
        'hidden',
        'without its words'
    ]);
});
