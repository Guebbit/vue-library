/** The text with the keyboard alone: as a link, as a button, and disabled. */
import { expect, openExample, test } from '../../support/browser/index';

test('text/text-states-default#on-hover', async ({ page }) => {
    const stage = await openExample(page, 'text/text-states-default', { region: 'on-hover' });
    const icon = stage.locator('.text-icon');
    const atRest = await icon.evaluate((element) => getComputedStyle(element).transform);

    await page.keyboard.press('Tab');
    const link = stage.getByRole('link', { name: 'Hover or focus me' });
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await expect(icon).not.toHaveCSS('transform', atRest);
});

test('text/vue-link#href', async ({ page }) => {
    const stage = await openExample(page, 'text/vue-link', { region: 'href' });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Settings' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#settings$/);
});

for (const example of ['text/vue-link', 'text/text-states-default'])
    test(`${example}#disabled`, async ({ page }) => {
        const stage = await openExample(page, example, { region: 'disabled' });

        await page.keyboard.press('Tab');
        await expect(stage.getByRole('link')).toBeVisible();
        await expect(stage.getByRole('link')).not.toBeFocused();
    });

test('text/vue-button#press', async ({ page }) => {
    const stage = await openExample(page, 'text/vue-button', { region: 'press' });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Add to favourites' })).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await expect(stage.locator('output')).toHaveText('2');
});

test('text/vue-button#disabled', async ({ page }) => {
    const stage = await openExample(page, 'text/vue-button', { region: 'disabled' });
    const button = stage.getByRole('button', { name: 'Add to favourites' });

    await page.keyboard.press('Tab');
    await expect(button).not.toBeFocused();
    await button.click({ force: true });
    await expect(stage.locator('output')).toHaveText('0');
});
