/** The book with the keyboard alone: one stop as a link, none by itself. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-book/card-book-shelf-default#lighthouse', async ({ page }) => {
    const stage = await openExample(page, 'card-book/card-book-shelf-default', {
        region: 'lighthouse'
    });
    const turning = stage.locator('.card-book > div');
    const resting = await turning.evaluate((element) => getComputedStyle(element).transform);

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Vol. 1 Lantern Point' })).toBeFocused();
    await expect(turning).not.toHaveCSS('transform', resting);
    await expect(stage.locator('.book-cover')).toHaveCSS('outline-style', 'solid');
});

test('card-book/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'card-book/vue-link');
    const address = stage.locator('output');
    await expect(address).toHaveText('/');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(address).toHaveText('/next');

    await page.keyboard.press('Tab');
    const current = stage.getByRole('link', { name: 'Lantern Point' });
    await expect(current).toBeFocused();
    await expect(current).toHaveAttribute('aria-current', 'page');

    // The disabled book is passed over.
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-book/card-book-regular-default#regular', async ({ page }) => {
    const stage = await openExample(page, 'card-book/card-book-regular-default', {
        region: 'regular'
    });

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});
