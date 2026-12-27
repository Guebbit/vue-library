/** The grid with the keyboard alone: a link tile is one stop, and the one with the focus lights up. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** How strong the light on the edge of each tile is, and how large the tile is drawn. */
const looksOf = (stage: Locator): Promise<{ light: number; scale: number }[]> =>
    stage.locator('.bento-tile').evaluateAll((tiles) =>
        tiles.map((tile) => ({
            light: Number(getComputedStyle(tile, '::after').opacity),
            scale: new DOMMatrix(getComputedStyle(tile).transform).a
        }))
    );

/** The light of each tile alone. */
const lightsOf = async (stage: Locator): Promise<number[]> => {
    const looks = await looksOf(stage);
    return looks.map(({ light }) => light);
};

/** Waits until only the tile at `index` is lit, and the others have stepped back. */
const expectLit = (stage: Locator, index: number): Promise<void> =>
    expect
        .poll(() => looksOf(stage))
        .toEqual(
            [0, 1, 2].map((place) =>
                place === index ? { light: 1, scale: 1 } : { light: 0, scale: 0.98 }
            )
        );

test('panel-bento/vue-link#links: two stops, and Enter follows', async ({ page }) => {
    const stage = await openExample(page, 'panel-bento/vue-link', { region: 'links' });

    await page.keyboard.press('Tab');
    const reports = stage.getByRole('link', { name: /^Reports The whole week in one look/ });
    await expect(reports).toBeFocused();
    await expect(reports).toHaveCSS('outline-style', 'solid');
    await expectLit(stage, 0);

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#reports$/);

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: /^Sync/ })).toBeFocused();
    await expectLit(stage, 1);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);

    await stage.getByRole('link', { name: /^Rules/ }).click({ force: true });
    await expect(page).toHaveURL(/#reports$/);
});

test('panel-bento/vue-link#links, with reduced motion: lit, and nothing plays', async ({
    page
}) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stage = await openExample(page, 'panel-bento/vue-link', { region: 'links' });

    await page.keyboard.press('Tab');
    await expect.poll(() => lightsOf(stage)).toEqual([1, 0, 0]);
    const playing = await stage
        .locator('.panel-bento')
        .evaluate(
            (grid) =>
                grid
                    .getAnimations({ subtree: true })
                    .filter((animation) => animation instanceof CSSAnimation).length
        );
    expect(playing).toBe(0);
});

test('panel-bento/ours-list: the link in each heading is a stop, and lights its tile', async ({
    page
}) => {
    const stage = await openExample(page, 'panel-bento/ours-list');

    for (const [index, name] of [
        'The whole week in one look',
        'Five good weeks',
        'Seven good days'
    ].entries()) {
        await page.keyboard.press('Tab');
        await expect(stage.getByRole('heading').getByRole('link', { name })).toBeFocused();
        await expect
            .poll(() => lightsOf(stage))
            .toEqual([0, 1, 2].map((place) => (place === index ? 1 : 0)));
        // The others step back, though the focus is in the tile and not on it.
        await expect
            .poll(() =>
                stage
                    .locator('.bento-tile')
                    .evaluateAll((tiles) =>
                        tiles.map((tile) => new DOMMatrix(getComputedStyle(tile).transform).a)
                    )
            )
            .toEqual([0, 1, 2].map((place) => (place === index ? 1 : 0.98)));
    }
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});
