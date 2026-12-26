/**
 * The comic balloon as a user has it, in all three engines: keys and focus while it bursts out,
 * where it stands when only code opens it, and the hint under the pointer. All else about opening is
 * `popover.spec.ts`: the functions are the same.
 */
import type { Locator, Page } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

/** Where a balloon stands, once it has arrived. */
const placeOf = async (balloon: Locator) => {
    await expect(balloon).toBeVisible();
    await balloon.evaluate(async (element) => {
        await Promise.all(element.getAnimations().map(({ finished }) => finished));
    });
    const place = await balloon.boundingBox();
    if (!place) throw new Error('the balloon is not drawn');
    return place;
};

/** The middle of something, moving or not. */
const middleOf = async (element: Locator) => {
    const { x, y, width, height } = (await element.boundingBox())!;
    return { x: x + width / 2, y: y + height / 2 };
};

const balloonOf = (page: Page): Locator => page.locator('.popover-comic');

test.describe('popover-comic/ keys and pointer', { tag: '@engines' }, () => {
    test('Tab goes in while it bursts out, Escape comes back', async ({ page }) => {
        const stage = await openExample(page, 'popover-comic/popover-comic-basics-default', {
            region: 'speech'
        });
        const button = page.getByRole('button', { name: 'Ask the baker' });
        await button.focus();
        await page.keyboard.press('Enter');
        await page.keyboard.press('Tab');

        await expect(page.getByRole('link', { name: 'Keep me a loaf' })).toBeFocused();
        await placeOf(balloonOf(page));
        expect(await runAxe(stage)).toEqual([]);

        await page.keyboard.press('Escape');
        await expect(balloonOf(page)).toBeHidden();
        await expect(button).toBeFocused();
        expect(await button.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
    });

    test('opened by code only, it stands at the button that names it', async ({ page }) => {
        await openExample(page, 'popover-comic/vue-open', { region: 'third' });
        const button = page.getByRole('button', { name: 'Knock three times' });
        const held = page.getByLabel('Knocks');
        await button.press('Enter');
        await button.press('Enter');
        await expect(held).toHaveText('2, closed');
        await expect(button).toHaveAttribute('aria-expanded', 'false');
        await button.press('Enter');
        await expect(held).toHaveText('3, open');
        await expect(button).toHaveAttribute('aria-expanded', 'true');

        const balloon = await placeOf(balloonOf(page));
        const { y, height } = (await button.boundingBox())!;
        const gap = balloon.y > y ? balloon.y - (y + height) : y - (balloon.y + balloon.height);
        expect(Math.round(gap)).toBe(35);

        await page.keyboard.press('Escape');
        await expect(held).toHaveText('3, closed');
        await expect(button).toBeFocused();
    });

    test('a hint stays while the pointer crosses over to it', async ({ page }) => {
        await openExample(page, 'popover-comic/ours-looks', { region: 'hint' });
        const balloon = balloonOf(page);
        const start = await middleOf(page.getByRole('button', { name: 'Copy the link' }));
        await page.mouse.move(start.x, start.y);
        await placeOf(balloon);

        const end = await middleOf(balloon);
        // One step or two fall in the gap. More of them take a busy browser longer than the hint waits.
        await page.mouse.move(end.x, end.y, { steps: 5 });
        // Longer than it waits before it closes.
        await page.waitForTimeout(600);
        await expect(balloon).toBeVisible();

        await page.mouse.move(1200, 700);
        await expect(balloon).toBeHidden();
    });
});
