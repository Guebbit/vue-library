/** The boxed deck with the keyboard alone: the box scrolls, and a covered slab comes back with its link. */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Opens the boxed deck of css-ui. */
const openBox = async (page: Page): Promise<Locator> => {
    const stage = await openExample(page, 'panel-stack/panel-stack-box-default', {
        region: 'boxed'
    });
    return stage.getByRole('group', { name: 'What we do' });
};

const scrollOf = (box: Locator): Promise<number> => box.evaluate(({ scrollTop }) => scrollTop);

/** Whether nothing lies over an element, asked at its corner. */
const isOnTop = (element: Locator): Promise<boolean> =>
    element.evaluate((target) => {
        const { left, top } = target.getBoundingClientRect();
        return target.contains(document.elementFromPoint(left + 2, top + 2));
    });

test.describe('panel-stack/ by keyboard', () => {
    test('the box takes the focus, and the keys scroll it', async ({ page }) => {
        const box = await openBox(page);

        await page.keyboard.press('Tab');
        await expect(box).toBeFocused();
        await expect(box).not.toHaveCSS('outline-style', 'none');

        await page.keyboard.press('ArrowDown');
        await expect.poll(() => scrollOf(box)).toBeGreaterThan(0);

        await page.keyboard.press('End');
        // The three stop under each other: only an edge of the first is left in sight.
        const slabs = box.locator('.panel-stack-slab');
        await expect
            .poll(() =>
                slabs.evaluateAll((all) => {
                    const [first = 0, second = 0, third = 0] = all.map(
                        (slab) => slab.getBoundingClientRect().top
                    );
                    return first < second && second < third && third - first < 80;
                })
            )
            .toBe(true);
        expect(await isOnTop(box.getByText('Care after the launch'))).toBe(true);
        expect(await isOnTop(box.getByText('How a shop is built'))).toBe(false);
    });

    test('a link in a covered slab brings its slab back', async ({ page }) => {
        const box = await openBox(page);
        await page.keyboard.press('Tab');

        for (const [key, name] of [
            ['Tab', 'How a shop is built'],
            ['Tab', 'See three brands'],
            ['Tab', 'Read the care plan'],
            ['Shift+Tab', 'See three brands'],
            ['Shift+Tab', 'How a shop is built']
        ] as const) {
            await page.keyboard.press(key);
            const link = box.getByRole('link', { name });
            await expect(link).toBeFocused();
            await expect.poll(() => isOnTop(link)).toBe(true);
        }
    });

    test('with reduced motion nothing piles up, and the box still scrolls', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const box = await openBox(page);
        for (const slab of await box.locator('.panel-stack-slab').all())
            await expect(slab).toHaveCSS('position', 'relative');

        await page.keyboard.press('Tab');
        await page.keyboard.press('End');
        await expect.poll(() => scrollOf(box)).toBeGreaterThan(0);
        // Each slab has left before the next one stands: none lies over another.
        const [first, second] = await box
            .locator('.panel-stack-slab')
            .evaluateAll((slabs) => slabs.map((slab) => slab.getBoundingClientRect()));
        expect(second?.top).toBeGreaterThanOrEqual(first?.bottom ?? Infinity);
    });
});
