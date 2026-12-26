/** The widest event card with the keyboard alone: buttons, then icons, or the whole card as a link. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-event-long/card-event-long-season-default#filled', async ({ page }) => {
    const stage = await openExample(page, 'card-event-long/card-event-long-season-default', {
        region: 'filled'
    });

    for (const [role, name] of [
        ['button', 'Details'],
        ['button', 'Tickets'],
        ['link', 'Share'],
        ['link', 'Save']
    ] as const) {
        await page.keyboard.press('Tab');
        await expect(stage.getByRole(role, { name })).toBeFocused();
    }
    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-event-long/vue-link#href', async ({ page }) => {
    const stage = await openExample(page, 'card-event-long/vue-link', { region: 'href' });
    const card = stage.getByRole('link', { name: /^Tuesday, September 3, 2030 The sound of/ });

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(stage.locator('output')).toHaveText('1');
});

test('card-event-long/vue-link#disabled', async ({ page }) => {
    const stage = await openExample(page, 'card-event-long/vue-link', { region: 'disabled' });

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
    await stage.locator('.card-event-long').click({ force: true });
    await expect(stage.locator('output')).toHaveText('0');
});
