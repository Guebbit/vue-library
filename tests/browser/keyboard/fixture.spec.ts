/** The fixture with the keyboard alone, and with it `openExample` in every engine. */
import { expect, openExample, test } from '../../support/browser/index';

test('fixture/vue-press @engines', async ({ page }) => {
    const stage = await openExample(page, 'fixture/vue-press');
    const presses = stage.locator('output');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Press' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(presses).toHaveText('1');
    await page.keyboard.press('Space');
    await expect(presses).toHaveText('2');

    // The disabled button is passed over, and the loading one answers nothing.
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Disabled' })).not.toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await expect(presses).toHaveText('2');
});

test('fixture/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'fixture/vue-link', { surface: 'dark' });
    const address = stage.locator('output');
    await expect(address).toHaveText('/');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Next page' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(address).toHaveText('/next');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(address).toHaveText('/next');
});

test('fixture/button-sizes-default#lg opens alone, after another', async ({ page }) => {
    await openExample(page, 'fixture/vue-press');
    const stage = await openExample(page, 'fixture/button-sizes-default', { region: 'lg' });

    await expect(stage.getByRole('button')).toHaveText(['LARGE']);
});
