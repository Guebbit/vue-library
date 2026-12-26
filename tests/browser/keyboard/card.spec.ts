/** The card with the keyboard alone: one stop as a link, none by itself. */
import { expect, openExample, test } from '../../support/browser/index';

test('card/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'card/vue-link');
    const address = stage.locator('output');
    await expect(address).toHaveText('/');

    await page.keyboard.press('Tab');
    const first = stage.getByRole('link', { name: /Fir wood/ });
    await expect(first).toBeFocused();
    await expect(first).toHaveCSS('outline-style', 'solid');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(address).toHaveText('/next');

    await page.keyboard.press('Tab');
    const current = stage.getByRole('link', { name: /Across the lake/ });
    await expect(current).toBeFocused();
    await expect(current).toHaveAttribute('aria-current', 'page');

    // The disabled card is passed over, and a click on it does nothing either.
    await page.keyboard.press('Tab');
    const off = stage.getByRole('link', { name: /Winter tour/ });
    await expect(off).not.toBeFocused();
    await off.click({ force: true });
    await expect(address).toHaveText('/next');
});

test('card/card-regular-default#article', async ({ page }) => {
    const stage = await openExample(page, 'card/card-regular-default', { region: 'article' });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Book' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Map' })).toBeFocused();
});

test('card/card-media-default#image-hover', async ({ page }) => {
    const stage = await openExample(page, 'card/card-media-default', { region: 'image-hover' });
    const second = stage.locator('.show-on-active');
    await expect(second).toBeHidden();

    await page.keyboard.press('Tab');
    await expect(stage.locator('.card')).toBeFocused();
    await expect(second).toBeVisible();
});

test('card/vue-video', async ({ page }) => {
    const stage = await openExample(page, 'card/vue-video');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: /video/ })).toBeFocused();
});
