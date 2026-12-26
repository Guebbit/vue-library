/** The neon button with the keyboard alone, and when its lines run. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Expects the first line to run, or to rest as a part of the frame. */
const expectLines = (button: Locator, state: 'running' | 'resting') =>
    expect(button.locator('span').first()).toHaveCSS(
        'animation-name',
        state === 'running' ? 'button-neon-top' : 'none'
    );

test('button-neon/vue-toggle', async ({ page }) => {
    const stage = await openExample(page, 'button-neon/vue-toggle');
    const toggle = stage.getByRole('button', { name: 'Sign' });

    await page.keyboard.press('Tab');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveCSS('outline-style', 'solid');
    await expectLines(toggle, 'resting');
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(stage.locator('output')).toHaveText('true');
    await expectLines(toggle, 'running');
    await page.keyboard.press('Enter');
    await expect(stage.locator('output')).toHaveText('false');
    await expectLines(toggle, 'resting');
});

test('button-neon/button-neon-calm-default#default', async ({ page }) => {
    const stage = await openExample(page, 'button-neon/button-neon-calm-default', {
        region: 'default'
    });
    const button = stage.getByRole('button');

    await expectLines(button, 'resting');
    await page.keyboard.press('Tab');
    await expectLines(button, 'running');
    await page.keyboard.press('Tab');
    await expectLines(button, 'resting');
    await button.hover();
    await expectLines(button, 'running');
});

test('button-neon/button-neon-regular-default#default', async ({ page }) => {
    const stage = await openExample(page, 'button-neon/button-neon-regular-default', {
        region: 'default'
    });
    // Nothing of the four lines is read.
    const button = stage.getByRole('button', { name: 'Lorem Ipsum', exact: true });

    await expectLines(button, 'running');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expectLines(button, 'resting');
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expectLines(button, 'resting');
});

test('button-neon/button-neon-regular-default#disabled', async ({ page }) => {
    const stage = await openExample(page, 'button-neon/button-neon-regular-default', {
        region: 'disabled'
    });
    const button = stage.getByRole('button');

    await page.keyboard.press('Tab');
    await expect(button).not.toBeFocused();
    await expectLines(button, 'resting');
});

test('button-neon/ours-options#disabled-link', async ({ page }) => {
    const stage = await openExample(page, 'button-neon/ours-options', { region: 'disabled-link' });
    const link = stage.getByRole('link');

    await page.keyboard.press('Tab');
    await expect(link).not.toBeFocused();
    await expectLines(link, 'resting');
});
