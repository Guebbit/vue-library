/** The parallelogram with the keyboard alone, and what its shape does. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** How the shape stands: its slant, and the width of a coloured end. */
const shapeOf = (button: Locator) =>
    button.evaluate((root) => {
        const { transform, borderInlineStartWidth, transitionProperty } = getComputedStyle(
            root,
            '::after'
        );
        return { transform, end: Number.parseFloat(borderInlineStartWidth), transitionProperty };
    });

test('button-parallelogram/vue-toggle', async ({ page }) => {
    const stage = await openExample(page, 'button-parallelogram/vue-toggle');
    const toggle = stage.getByRole('button', { name: 'Turbo' });

    await page.keyboard.press('Tab');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveCSS('outline-style', 'solid');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(stage.locator('output')).toHaveText('true');
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(stage.locator('output')).toHaveText('false');
});

test('button-parallelogram/button-parallelogram-default#focus', async ({ page }) => {
    const stage = await openExample(page, 'button-parallelogram/button-parallelogram-default', {
        region: 'focus'
    });
    const button = stage.getByRole('button', { name: 'Focus', exact: true });
    const atRest = await shapeOf(button);
    expect(atRest.end).toBe(0);
    expect(atRest.transitionProperty).toContain('transform');

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(async () => {
        const engaged = await shapeOf(button);
        expect(engaged.end).toBeGreaterThan(0);
        expect(engaged.transform).not.toBe(atRest.transform);
    }).toPass();

    // Nothing travels for a user who asked for less motion.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const { transitionProperty } = await shapeOf(button);
    expect(transitionProperty).not.toContain('transform');
});

test('button-parallelogram/button-parallelogram-default#disabled', async ({ page }) => {
    const stage = await openExample(page, 'button-parallelogram/button-parallelogram-default', {
        region: 'disabled'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button')).not.toBeFocused();
});

test('button-parallelogram/button-parallelogram-default#link', async ({ page }) => {
    const stage = await openExample(page, 'button-parallelogram/button-parallelogram-default', {
        region: 'link'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Link', exact: true })).toBeFocused();
});
