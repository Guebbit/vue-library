/** The ticket with the keyboard alone: one link, a link in its title, a button, and off. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** How the stub lies: css-ui turns it and moves it off. */
const lieOf = (stage: Locator): Promise<string> =>
    stage.locator('.card-ticket-stub').evaluate((stub) => {
        const { x, y, width } = stub.getBoundingClientRect();
        return [x, y, width].map((length) => length.toFixed(1)).join(' ');
    });

test('card-ticket/vue-link#whole', async ({ page }) => {
    const stage = await openExample(page, 'card-ticket/vue-link', { region: 'whole' });
    const ticket = stage.getByRole('link', {
        name: /Lisbon to Porto.*LIS Lisbon.*OPO Porto.*Barcode of booking R7 5521 08/
    });
    const atRest = await lieOf(stage);

    await page.keyboard.press('Tab');
    await expect(ticket).toBeFocused();
    await expect(ticket).toHaveCSS('outline-style', 'solid');
    await expect.poll(() => lieOf(stage)).not.toBe(atRest);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-ticket/card-ticket-regular-default#event', async ({ page }) => {
    await openExample(page, 'card-ticket/card-ticket-regular-default', { region: 'event' });

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#booking$/);
});

test('card-ticket/vue-link#title', async ({ page }) => {
    const stage = await openExample(page, 'card-ticket/vue-link', { region: 'title' });
    const atRest = await lieOf(stage);

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'The Glass Orchestra' })).toBeFocused();
    await expect.poll(() => lieOf(stage)).not.toBe(atRest);
});

test('card-ticket/vue-link#disabled', async ({ page }) => {
    const stage = await openExample(page, 'card-ticket/vue-link', { region: 'disabled' });
    const address = page.url();

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
    await stage.locator('.card-ticket').click({ force: true });
    expect(page.url()).toBe(address);
});

test('card-ticket/vue-button', async ({ page }) => {
    const stage = await openExample(page, 'card-ticket/vue-button');
    const ticket = stage.getByRole('button', { name: /Botanic garden/ });
    const atRest = await lieOf(stage);

    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(stage.locator('output')).toHaveText('true');
    await expect(ticket).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => lieOf(stage)).not.toBe(atRest);

    await page.keyboard.press('Enter');
    await expect(stage.locator('output')).toHaveText('false');
    await expect(ticket).toHaveAttribute('aria-pressed', 'false');
});

test('card-ticket/card-ticket-shapes-default#outlined', async ({ page }) => {
    const stage = await openExample(page, 'card-ticket/card-ticket-shapes-default', {
        region: 'outlined'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'See the map' })).toBeFocused();
});
