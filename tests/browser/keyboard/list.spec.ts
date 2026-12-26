/** The rows of a list with the keyboard alone: links, buttons, and those that are off. */
import { expect, openExample, test } from '../../support/browser/index';

test('list/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'list/vue-link');
    const link = (name: string) => stage.getByRole('link', { name });
    await expect(link('Home')).toHaveAttribute('aria-current', 'page');

    for (const name of ['Home', 'Orders', 'Settings']) {
        await page.keyboard.press('Tab');
        await expect(link(name)).toBeFocused();
        await expect(link(name)).toHaveCSS('outline-style', 'solid');
    }

    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Enter');
    await expect(link('Orders')).toHaveAttribute('aria-current', 'page');
    await expect(stage.locator('[aria-current]')).toHaveCount(1);
});

test('list/vue-actions#buttons', async ({ page }) => {
    const stage = await openExample(page, 'list/vue-actions', { region: 'buttons' });
    const count = stage.locator('output');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Add one' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(count).toHaveText('1');
    await page.keyboard.press('Space');
    await expect(count).toHaveText('2');

    await page.keyboard.press('Tab');
    await expect(stage.locator('button:focus')).toHaveCount(0);
    await stage.getByRole('button', { name: 'Not now' }).click({ force: true });
    await expect(count).toHaveText('2');
});

test('list/vue-actions#links', async ({ page }) => {
    const stage = await openExample(page, 'list/vue-actions', { region: 'links' });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Terms, in a new tab' })).toBeFocused();
    await page.keyboard.press('Tab');
    const off = stage.getByRole('link', { name: 'Archive' });
    await expect(off).not.toBeFocused();
    await off.click({ force: true });
    await expect(stage.locator('output')).toHaveText('0');
});
