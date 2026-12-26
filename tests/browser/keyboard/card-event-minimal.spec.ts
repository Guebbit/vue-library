/**
 * The smallest event card with the keyboard alone, and one date on the four date cards: a screen
 * reader gets the same whole date from each.
 */
import { expect, openExample, test } from '../../support/browser/index';

test('card-event-minimal/card-event-minimal-programme-default', async ({ page }) => {
    const stage = await openExample(
        page,
        'card-event-minimal/card-event-minimal-programme-default'
    );
    const cards = stage.locator('.card-event-minimal');
    await expect(cards).toHaveCount(4);
    const line = (index: number) =>
        cards.nth(index).evaluate((element) => getComputedStyle(element).borderBottomColor);
    const resting = await line(3);

    for (const index of [0, 1, 2, 3]) {
        await page.keyboard.press('Tab');
        await expect(cards.nth(index).getByRole('button', { name: 'Tickets' })).toBeFocused();
        // The card of the focused button shows its line.
        await expect.poll(() => line(index)).not.toBe(resting);
    }
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-event-minimal/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'card-event-minimal/vue-link');
    const cards = stage.locator('.card-event-minimal');

    await page.keyboard.press('Tab');
    await expect(cards.first()).toBeFocused();
    await expect(cards.first()).toHaveAccessibleName('Wednesday, August 14, 2030 Night sailing');
    await expect(cards.first()).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#night-sailing$/);

    await page.keyboard.press('Tab');
    await expect(cards.nth(1)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(cards.nth(2)).toBeFocused();

    // The disabled card is passed over, and a click on it goes nowhere.
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
    const address = page.url();
    await cards.nth(3).click({ force: true });
    expect(page.url()).toBe(address);
});
