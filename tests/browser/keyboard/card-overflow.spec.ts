/** The card with the large picture by keyboard: its links are the stops, the card is none. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-overflow/card-overflow-narrow-default', async ({ page }) => {
    const stage = await openExample(page, 'card-overflow/card-overflow-narrow-default');

    for (const name of ['ultrices eget dolor', 'Lorem Ipsum']) {
        await page.keyboard.press('Tab');
        const link = stage.getByRole('link', { name });
        await expect(link).toBeFocused();
        await expect(link).not.toHaveCSS('outline-style', 'none');
    }

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-overflow/ours-looks#hover', async ({ page }) => {
    const stage = await openExample(page, 'card-overflow/ours-looks', { region: 'hover' });
    const card = stage.locator('.card-overflow');
    const resting = await card.evaluate((element) => getComputedStyle(element).boxShadow);

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link')).toBeFocused();
    await expect(card).not.toHaveCSS('box-shadow', resting);
});
