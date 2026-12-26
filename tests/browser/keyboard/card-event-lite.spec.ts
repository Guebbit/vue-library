/** The event row with the keyboard alone: its buttons are the stops, or the whole row as a link. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-event-lite/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'card-event-lite/vue-link');
    const cards = stage.locator('.card-event-lite');

    await page.keyboard.press('Tab');
    await expect(cards.first()).toBeFocused();
    await expect(cards.first()).toHaveAccessibleName(
        /^Wednesday, August 14, 2030 Night sailing 19:00 to 23:00/
    );
    await expect(cards.first()).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#night-sailing$/);

    await page.keyboard.press('Tab');
    await expect(cards.nth(1)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(cards.nth(2)).toBeFocused();

    // The disabled card is passed over.
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-event-lite/vue-link#disabled', async ({ page }) => {
    const stage = await openExample(page, 'card-event-lite/vue-link', { region: 'disabled' });
    const card = stage.locator('.card-event-lite');
    const line = () => card.evaluate((element) => getComputedStyle(element).borderColor);
    const resting = await line();

    // css-ui's line on hover asks for the class: the ARIA state alone would let it through.
    await card.hover();
    await page.waitForTimeout(400);
    expect(await line()).toBe(resting);
});

test('card-event-lite/card-event-lite-agenda-default', async ({ page }) => {
    const stage = await openExample(page, 'card-event-lite/card-event-lite-agenda-default');
    const tickets = stage.getByRole('button', { name: 'Tickets' });
    await expect(tickets).toHaveCount(2);

    await page.keyboard.press('Tab');
    await expect(tickets.first()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(tickets.last()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});
