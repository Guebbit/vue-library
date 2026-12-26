/** The lines with the keyboard alone: they answer to the focus, on the element or inside it. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** How long each line is, as a share of its edge, in the order drawn. */
const lineShares = (box: Locator): Promise<number[]> =>
    box.evaluate((root) =>
        [...root.querySelectorAll(':scope > span')].map((line) => {
            const length = line.getBoundingClientRect();
            const edge = root.getBoundingClientRect();
            return /-(?:top|bottom)\b/.test(line.className)
                ? length.width / edge.width
                : length.height / edge.height;
        })
    );

/** The shortest of the lines. */
const shortest = async (box: Locator): Promise<number> => Math.min(...(await lineShares(box)));

test('highlight-border/highlight-border-states-default#link', async ({ page }) => {
    const stage = await openExample(page, 'highlight-border/highlight-border-states-default', {
        region: 'link'
    });
    const link = stage.getByRole('link');
    expect(await lineShares(link)).toEqual([0, 0]);

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect.poll(() => shortest(link)).toBeGreaterThan(0.95);
});

test('highlight-border/highlight-border-states-default#inside', async ({ page }) => {
    const stage = await openExample(page, 'highlight-border/highlight-border-states-default', {
        region: 'inside'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link')).toBeFocused();
    await expect.poll(() => shortest(stage.locator('.highlight-border'))).toBeGreaterThan(0.95);
});

test('highlight-border/highlight-border-states-default#disabled', async ({ page }) => {
    const stage = await openExample(page, 'highlight-border/highlight-border-states-default', {
        region: 'disabled'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button')).not.toBeFocused();
});

test('highlight-border/highlight-border-invert-default#corners', async ({ page }) => {
    const stage = await openExample(page, 'highlight-border/highlight-border-invert-default', {
        region: 'corners'
    });
    const button = stage.locator('button');

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    expect(await lineShares(button)).toHaveLength(4);
    await expect.poll(() => shortest(button)).toBeGreaterThan(0.95);
});

test('highlight-border/highlight-border-effects-default#corners, with reduced motion', async ({
    page
}) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stage = await openExample(page, 'highlight-border/highlight-border-effects-default', {
        region: 'corners'
    });
    const box = stage.locator('.highlight-border');

    await box.hover();
    // At once, without a poll: nothing travels.
    expect(await shortest(box)).toBeGreaterThan(0.95);
});
