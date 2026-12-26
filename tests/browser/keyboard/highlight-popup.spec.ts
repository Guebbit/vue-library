/** The fill with the keyboard alone: it arrives with the focus. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** How much of the fill is seen, 0 to 1. */
const fillOpacity = (element: Locator): Promise<number> =>
    element.evaluate((root) => Number(getComputedStyle(root, '::before').opacity));

test('highlight-popup/highlight-popup-states-default#link', async ({ page }) => {
    const stage = await openExample(page, 'highlight-popup/highlight-popup-states-default', {
        region: 'link'
    });
    const link = stage.getByRole('link');
    expect(await fillOpacity(link)).toBe(0);

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect.poll(() => fillOpacity(link)).toBe(1);
});

test('highlight-popup/vue-card', async ({ page }) => {
    const stage = await openExample(page, 'highlight-popup/vue-card');
    const card = stage.locator('a.card.highlight-popup');
    await expect(stage.locator('a')).toHaveCount(1);
    await expect(card.getByRole('heading', { name: 'The coast' })).toBeVisible();
    expect(await fillOpacity(card)).toBe(0);

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect.poll(() => fillOpacity(card)).toBe(1);
});

test('highlight-popup/highlight-popup-states-default#disabled', async ({ page }) => {
    const stage = await openExample(page, 'highlight-popup/highlight-popup-states-default', {
        region: 'disabled'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button')).not.toBeFocused();
});
