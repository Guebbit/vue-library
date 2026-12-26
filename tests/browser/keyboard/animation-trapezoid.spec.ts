/** The shape in a button, moved with the keyboard alone. */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const EXAMPLE = 'animation-trapezoid/animation-trapezoid-buttons-default';

/** Opens a button with its shape, and reads where the shape stands. */
const open = async (
    page: Page,
    region: string
): Promise<{ button: Locator; place: () => Promise<string> }> => {
    const stage = await openExample(page, EXAMPLE, { region });
    const shape = stage.locator('.animation-trapezoid');
    return {
        button: stage.getByRole('button'),
        place: () => shape.evaluate((element) => getComputedStyle(element).transform)
    };
};

test(`${EXAMPLE}#default moves on focus and comes back`, async ({ page }) => {
    const { button, place } = await open(page, 'default');
    const rest = await place();
    await expect(button).toHaveCount(1);
    await expect(button).toHaveAccessibleName('Default');

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect.poll(place).not.toBe(rest);

    await page.keyboard.press('Tab');
    await expect(button).not.toBeFocused();
    await expect.poll(place).toBe(rest);
});

test(`${EXAMPLE}#disabled stays at rest`, async ({ page }) => {
    const { button, place } = await open(page, 'disabled');
    const rest = await place();

    await page.keyboard.press('Tab');
    await expect(button).not.toBeFocused();

    await button.hover({ force: true });
    // Longer than css-ui's 0.3 s.
    await page.waitForTimeout(400);
    expect(await place()).toBe(rest);
});

test.describe('with reduced motion', () => {
    test.use({ contextOptions: { reducedMotion: 'reduce' } });

    test(`${EXAMPLE}#default is at its engaged place at once`, async ({ page }) => {
        const { place } = await open(page, 'default');
        const rest = await place();

        await page.keyboard.press('Tab');
        const engaged = await place();

        expect(engaged).not.toBe(rest);
        await page.waitForTimeout(400);
        expect(await place()).toBe(engaged);
    });
});
