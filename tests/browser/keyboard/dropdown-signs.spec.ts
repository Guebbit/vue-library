/**
 * The sign boards as a user has them, in all three engines: the keys while the boards still fall,
 * the board that lands out of sight, and a list inside the list. All else is `dropdown.spec.ts`: the
 * functions are the same.
 */
import type { Locator, Page } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

const named = (page: Page, name: string): Locator =>
    page.getByRole('button', { name, exact: true });

/** Waits until every board hangs still. */
const settle = (page: Page): Promise<unknown> =>
    page.evaluate(() =>
        Promise.allSettled(document.getAnimations().map(({ finished }) => finished))
    );

/** How far a board reaches over the upper and the lower edge of the list, in pixels. */
const overEdges = (board: Locator): Promise<{ above: number; below: number }> =>
    board.evaluate((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        const list = element.closest('.dropdown-signs')!.getBoundingClientRect();
        return { above: list.top - top, below: bottom - list.bottom };
    });

test.describe('dropdown-signs/ keys', { tag: '@engines' }, () => {
    test('the arrows work while the boards fall', async ({ page }) => {
        await openExample(page, 'dropdown-signs/vue-open', { region: 'bound' });
        const button = named(page, 'Trails');
        const held = page.getByLabel('Your trail');
        await button.press('Enter');
        // The browser tells a moment later that it is open; the boards still fall.
        await expect(held).toHaveText('Old railway, open');
        for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter'])
            await page.keyboard.press(key);

        await expect(held).toHaveText('Three lakes, closed');
        await expect(button).toBeFocused();
        expect(await button.evaluate((element) => element.matches(':focus-visible'))).toBe(true);

        await page.keyboard.press('Enter');
        await expect(held).toHaveText('Three lakes, open');
        await page.keyboard.press('Escape');
        await expect(held).toHaveText('Three lakes, closed');
        await expect(button).toBeFocused();
    });

    test('Up never leaves the focus on a board nobody sees', async ({ page }) => {
        await openExample(page, 'dropdown-signs/vue-open', { region: 'long' });
        const button = named(page, 'Month');
        await button.press('Enter');
        await expect(page.locator('.dropdown-signs:popover-open')).toHaveCount(1);
        await page.keyboard.press('ArrowUp');

        await expect(named(page, 'December')).toBeFocused();
        await settle(page);
        const last = await overEdges(named(page, 'December'));
        expect(last.below).toBeLessThanOrEqual(1);
        expect(last.above).toBeLessThan(0);

        await page.keyboard.press('Home');
        await expect(named(page, 'January')).toBeFocused();
        const first = await overEdges(named(page, 'January'));
        expect(first.above).toBeLessThan(0);
        expect(first.below).toBeLessThan(0);
    });

    test('boards inside the boards: Escape closes one at a time', async ({ page }) => {
        const stage = await openExample(page, 'dropdown-signs/dropdown-signs-basics-default', {
            region: 'more'
        });
        const [outer, inner] = await page.locator('.dropdown-signs').all();
        await named(page, 'File').press('Enter');
        await named(page, 'Send to').press('Enter');
        await expect(inner).toBeVisible();
        await page.keyboard.press('ArrowDown');
        await expect(named(page, 'Mail')).toBeFocused();
        await settle(page);
        expect(await runAxe(stage)).toEqual([]);

        await page.keyboard.press('Escape');
        await expect(inner).toBeHidden();
        await expect(outer).toBeVisible();
        await expect(named(page, 'Send to')).toBeFocused();

        await page.keyboard.press('Escape');
        await expect(outer).toBeHidden();
        await expect(named(page, 'File')).toBeFocused();
    });

    test('`animate="once"` falls again with a new key', async ({ page }) => {
        await openExample(page, 'dropdown-signs/ours-looks', { region: 'once' });
        const running = (): Promise<number> =>
            page.evaluate(
                () =>
                    document
                        .getAnimations()
                        .filter(
                            (motion) =>
                                motion instanceof CSSAnimation &&
                                motion.animationName.endsWith('fall') &&
                                motion.playState === 'running'
                        ).length
            );
        await settle(page);
        expect(await running()).toBe(0);

        await named(page, 'Once more').press('Enter');
        expect(await running()).toBeGreaterThan(0);
    });
});
