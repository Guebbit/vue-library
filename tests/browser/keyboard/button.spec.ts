/** The button and its group with the keyboard alone. */
import { expect, openExample, test } from '../../support/browser/index';

test('button/vue-click', async ({ page }) => {
    const stage = await openExample(page, 'button/vue-click');
    const presses = stage.locator('output');

    await page.keyboard.press('Tab');
    const press = stage.getByRole('button', { name: 'Press' });
    await expect(press).toBeFocused();
    await expect(press).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(presses).toHaveText('1');
    await page.keyboard.press('Space');
    await expect(presses).toHaveText('2');

    // Neither the loading nor the disabled one takes the focus.
    await page.keyboard.press('Tab');
    await expect(stage.locator('button:focus')).toHaveCount(0);
    await page.keyboard.press('Enter');
    await expect(presses).toHaveText('2');
});

test('button/vue-toggle', async ({ page }) => {
    const stage = await openExample(page, 'button/vue-toggle', { region: 'tonal' });
    const toggle = stage.getByRole('button', { name: 'Bold' });

    await page.keyboard.press('Tab');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Space');
    await expect(stage.locator('output')).toHaveText('false');
});

test('button/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'button/vue-link');
    const address = stage.locator('output');
    await expect(address).toHaveText('/');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'A place on this page' })).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(address).toHaveText('/next');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'You are here' })).toBeFocused();
    // The disabled link is passed over, and a click on it does nothing either.
    await page.keyboard.press('Tab');
    const off = stage.getByRole('link', { name: 'Not yet' });
    await expect(off).not.toBeFocused();
    await off.click({ force: true });
    await expect(address).toHaveText('/next');
});

test('button/vue-group', async ({ page }) => {
    const stage = await openExample(page, 'button/vue-group', { region: 'one' });
    const chosen = stage.locator('output');
    const button = (name: string) => stage.getByRole('button', { name });

    await page.keyboard.press('Tab');
    await expect(button('Day')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(chosen).toHaveText('day');
    await expect(button('Day')).toHaveAttribute('aria-pressed', 'true');
    await expect(button('Week')).toHaveAttribute('aria-pressed', 'false');

    // Pressing it again changes nothing, and arrows are not used.
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowRight');
    await expect(button('Day')).toBeFocused();
    await expect(chosen).toHaveText('day');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(button('Month')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(chosen).toHaveText('month');
});

test('button/vue-group#action', async ({ page }) => {
    const stage = await openExample(page, 'button/vue-group', { region: 'action' });

    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(stage.locator('output')).toHaveText('50');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(stage.locator('output')).toHaveText('100');
});

test('button/vue-group-multiple', async ({ page }) => {
    const stage = await openExample(page, 'button/vue-group-multiple');
    const chosen = stage.locator('output');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(chosen).toHaveText('bold, italic');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Space');
    await expect(chosen).toHaveText('italic');
});
