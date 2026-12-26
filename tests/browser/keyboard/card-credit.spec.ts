/** The credit card with the keyboard alone: as a picture, a button, a link, and beside a form. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Whether the back shows: css-ui turns the inner part half round. */
const isTurned = (card: Locator): Promise<boolean> =>
    card
        .locator('.credit-card-true')
        .evaluate((element) => getComputedStyle(element).transform.startsWith('matrix3d(-1'));

test('card-credit/card-credit-regular-default#hover', async ({ page }) => {
    const stage = await openExample(page, 'card-credit/card-credit-regular-default', {
        region: 'hover'
    });
    const card = stage.getByRole('img', { name: 'Credit card, turns over' });
    expect(await isTurned(card)).toBe(false);

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await expect.poll(() => isTurned(card)).toBe(true);
});

for (const region of ['front', 'disabled'])
    test(`card-credit/card-credit-regular-default#${region}`, async ({ page }) => {
        const stage = await openExample(page, 'card-credit/card-credit-regular-default', {
            region
        });

        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
    });

test('card-credit/vue-turn', async ({ page }) => {
    const stage = await openExample(page, 'card-credit/vue-turn');
    const card = stage.getByRole('button', { name: 'Credit card ending in 8210' });

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveAttribute('aria-pressed', 'false');

    await page.keyboard.press('Enter');
    await expect(stage.getByLabel('Back', { exact: true })).toHaveText('true');
    await expect(card).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => isTurned(card)).toBe(true);

    await page.keyboard.press('Space');
    await expect(stage.getByLabel('Back', { exact: true })).toHaveText('false');
    await expect.poll(() => isTurned(card)).toBe(false);
});

test('card-credit/vue-saved', async ({ page }) => {
    const stage = await openExample(page, 'card-credit/vue-saved');
    const link = stage.getByRole('link', { name: 'Credit card ending in 8210' });

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#card$/);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-credit/vue-form', async ({ page }) => {
    const stage = await openExample(page, 'card-credit/vue-form');
    const card = stage.getByRole('img');

    await page.keyboard.press('Tab');
    await expect(stage.getByLabel('Name on the card')).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.type('4111');
    await expect(card.locator('.svg-label-identification')).toHaveText('4111');
    expect(await isTurned(card)).toBe(false);

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(stage.getByLabel('Security code')).toBeFocused();
    await expect.poll(() => isTurned(card)).toBe(true);
    await page.keyboard.type('987');
    expect(await card.textContent()).not.toContain('987');

    await page.keyboard.press('Tab');
    await expect.poll(() => isTurned(card)).toBe(false);
});
