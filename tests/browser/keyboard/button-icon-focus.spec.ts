/** The button with a growing icon, with the keyboard alone. */
import { expect, openExample, test } from '../../support/browser/index';

test('button-icon-focus/button-icon-focus-regular-default#default', async ({ page }) => {
    const stage = await openExample(page, 'button-icon-focus/button-icon-focus-regular-default', {
        region: 'default'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: /^This is a Long Call/ })).toBeFocused();

    await page.keyboard.press('Tab');
    // Found by its name while the label is out of sight: it is still read.
    const button = stage.getByRole('button', { name: 'Call To Action (hover)', exact: true });
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await expect(button.locator('span').first()).toHaveCSS('opacity', '0');
    await expect(button).toBeFocused();
});

test('button-icon-focus/button-icon-focus-regular-default#disabled', async ({ page }) => {
    const stage = await openExample(page, 'button-icon-focus/button-icon-focus-regular-default', {
        region: 'disabled'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Disabled' })).not.toBeFocused();
});

test('button-icon-focus/vue-toggle', async ({ page }) => {
    const stage = await openExample(page, 'button-icon-focus/vue-toggle');
    const toggle = stage.getByRole('button', { name: 'Mute' });

    await page.keyboard.press('Tab');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(stage.locator('output')).toHaveText('true');
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(stage.locator('output')).toHaveText('false');
});
