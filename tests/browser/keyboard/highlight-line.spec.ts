/** The line with the keyboard alone: on a component, on a link, and around a link. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** How wide the line is, as a share of its element. */
const lineShare = (element: Locator): Promise<number> =>
    element.evaluate(
        (root) =>
            Number.parseFloat(getComputedStyle(root, '::after').width) /
            root.getBoundingClientRect().width
    );

test('highlight-line/vue-host#button', async ({ page }) => {
    const stage = await openExample(page, 'highlight-line/vue-host', { region: 'button' });
    const button = stage.locator('button');
    await expect(button).toHaveCount(1);
    expect(await lineShare(button)).toBe(0);

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect.poll(() => lineShare(button)).toBeGreaterThan(0.9);
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await expect(stage.locator('output')).toHaveText('2');
});

test('highlight-line/vue-host#disabled', async ({ page }) => {
    const stage = await openExample(page, 'highlight-line/vue-host', { region: 'disabled' });
    const button = stage.locator('button');

    await page.keyboard.press('Tab');
    await expect(button).not.toBeFocused();
    await button.click({ force: true });
    await expect(stage.locator('output')).toHaveText('0');
});

test('highlight-line/vue-link#to', async ({ page }) => {
    const stage = await openExample(page, 'highlight-line/vue-link', { region: 'to' });
    const address = stage.locator('output');
    await expect(address).toHaveText('/');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Shop' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(address).toHaveText('/shop');
});

test('highlight-line/vue-link#disabled', async ({ page }) => {
    const stage = await openExample(page, 'highlight-line/vue-link', { region: 'disabled' });
    const link = stage.getByRole('link', { name: 'Visit' });

    await page.keyboard.press('Tab');
    await expect(link).not.toBeFocused();
    await link.click({ force: true });
    await expect(stage.locator('output')).toHaveText('/');
});

test('highlight-line/highlight-line-states-default#inside', async ({ page }) => {
    const stage = await openExample(page, 'highlight-line/highlight-line-states-default', {
        region: 'inside'
    });
    const line = stage.locator('.highlight-line');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link')).toBeFocused();
    await expect.poll(() => lineShare(line)).toBeGreaterThan(0.9);
});

test('highlight-line/highlight-line-states-default#link, with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stage = await openExample(page, 'highlight-line/highlight-line-states-default', {
        region: 'link'
    });
    const link = stage.getByRole('link');

    await page.keyboard.press('Tab');
    // At once, without a poll: nothing travels.
    expect(await lineShare(link)).toBeGreaterThan(0.9);
    expect(
        await link.evaluate((root) => getComputedStyle(root, '::after').transitionProperty)
    ).toBe('none');
});
