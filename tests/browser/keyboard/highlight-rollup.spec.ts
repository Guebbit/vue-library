/** The rollup with the keyboard alone: fill and doors answer to the focus. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** How tall the fill is, as a share of its element. */
const fillShare = (element: Locator): Promise<number> =>
    element.evaluate(
        (root) =>
            Number.parseFloat(getComputedStyle(root, '::after').height) /
            root.getBoundingClientRect().height
    );

test('highlight-rollup/highlight-rollup-directions-default#down-to-up', async ({ page }) => {
    const stage = await openExample(page, 'highlight-rollup/highlight-rollup-directions-default', {
        region: 'down-to-up'
    });
    const link = stage.getByRole('link');
    expect(await fillShare(link)).toBeLessThan(0.1);

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect.poll(() => fillShare(link)).toBeGreaterThan(0.95);
});

test('highlight-rollup/highlight-rollup-invert-default#invert', async ({ page }) => {
    const stage = await openExample(page, 'highlight-rollup/highlight-rollup-invert-default', {
        region: 'invert'
    });
    const button = stage.locator('button');
    await expect(button).toHaveCount(1);

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect.poll(() => fillShare(button)).toBeGreaterThan(0.95);
});

test('highlight-rollup/highlight-rollup-parent-default#doors-open', async ({ page }) => {
    const stage = await openExample(page, 'highlight-rollup/highlight-rollup-parent-default', {
        region: 'doors-open'
    });
    const doors = stage.locator('.highlight-rollup-doors');
    const place = () => doors.evaluate((root) => getComputedStyle(root, '::before').transform);
    const closed = await place();

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link')).toBeFocused();
    await expect.poll(place).not.toBe(closed);
});
