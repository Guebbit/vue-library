/** The calendar leaf as a link: one stop that looks engaged, and none when it is off. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-calendar/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'card-calendar/vue-link');
    const leaf = stage.locator('.card-calendar');
    const head = leaf.first().locator('.calendar-head');
    const resting = await head.evaluate((element) => getComputedStyle(element).backgroundColor);

    await page.keyboard.press('Tab');
    await expect(
        stage.getByRole('link', { name: 'August 2030 Wednesday, August 14, 2030' })
    ).toBeFocused();
    await expect(leaf.first()).toHaveCSS('outline-style', 'solid');
    await expect(head).not.toHaveCSS('background-color', resting);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#leaf$/);

    await page.keyboard.press('Tab');
    await expect(leaf.nth(1)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(leaf.nth(2)).toBeFocused();
    await expect(leaf.nth(2)).toHaveAttribute('aria-current', 'page');

    // The disabled leaf is passed over.
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-calendar/vue-link#disabled', async ({ page }) => {
    const stage = await openExample(page, 'card-calendar/vue-link', { region: 'disabled' });
    const address = page.url();

    await stage.locator('.card-calendar').click({ force: true });
    expect(page.url()).toBe(address);
});
