/** The glowing card with the keyboard alone: a button stops its light, and a link opens its ring. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Whether the light and the ring of a card run. */
const playStates = (card: Locator): Promise<string[]> =>
    card.evaluate((element) => [
        getComputedStyle(element).animationPlayState,
        getComputedStyle(element, '::before').animationPlayState
    ]);

test('card-glow/vue-still', async ({ page }) => {
    const stage = await openExample(page, 'card-glow/vue-still');
    const card = stage.locator('.card-glow');
    const stopped = stage.locator('output');
    expect(await playStates(card)).toEqual(['running', 'running']);

    // The button stands outside the card: focus inside it would hold the light by itself.
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Stop the light' })).toBeFocused();
    await page.keyboard.press('Space');
    await expect(stopped).toHaveText('true');
    expect(await playStates(card)).toEqual(['paused', 'paused']);

    await page.keyboard.press('Space');
    await expect(stopped).toHaveText('false');
    expect(await playStates(card)).toEqual(['running', 'running']);
});

for (const [region, role] of [
    ['link', 'link'],
    ['default', 'button']
] as const)
    test(`card-glow/card-glow-regular-default#${region}`, async ({ page }) => {
        const stage = await openExample(page, 'card-glow/card-glow-regular-default', { region });
        const card = stage.locator('.card-glow');
        await expect(card).not.toHaveCSS('animation-name', /card-glow-turn/);

        await page.keyboard.press('Tab');
        const stop = stage.getByRole(role);
        await expect(stop).toBeFocused();
        await expect(stop).toHaveCSS('outline-style', 'solid');
        await expect(card).toHaveCSS('animation-name', /card-glow-turn/);

        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
    });

test('card-glow/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'card-glow/vue-link');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: /Live captions/ })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: /Ask the archive/ })).toBeFocused();

    // The disabled card is passed over.
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});
