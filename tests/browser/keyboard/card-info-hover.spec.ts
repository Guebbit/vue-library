/** The card that opens by keyboard: one stop for each, and none where nothing would open. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Waits until the text is seen, or gone: it takes css-ui's `--duration`. */
const expectOpen = async (stage: Locator, isOpen: boolean): Promise<void> => {
    await expect(stage.locator('.card-content')).toHaveCSS('opacity', isOpen ? '1' : '0');
};

test('card-info-hover/card-info-hover-basics-default#default', async ({ page }) => {
    const stage = await openExample(page, 'card-info-hover/card-info-hover-basics-default', {
        region: 'default'
    });
    const card = stage.locator('.card-info-hover');
    await expectOpen(stage, false);

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await expectOpen(stage, true);

    await page.keyboard.press('Tab');
    await expect(card).not.toBeFocused();
    await expectOpen(stage, false);
});

test('card-info-hover/card-info-hover-basics-default#link', async ({ page }) => {
    const stage = await openExample(page, 'card-info-hover/card-info-hover-basics-default', {
        region: 'link'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link')).toBeFocused();
    await expectOpen(stage, true);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-info-hover/card-info-hover-basics-default#long-text', async ({ page }) => {
    const stage = await openExample(page, 'card-info-hover/card-info-hover-basics-default', {
        region: 'long-text'
    });

    await page.keyboard.press('Tab');
    await expect(stage.locator('.card-content')).toBeFocused();
    await expectOpen(stage, true);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

for (const [region, isOpen] of [
    ['disabled', false],
    ['always-open', true]
] as const)
    test(`card-info-hover/card-info-hover-modes-default#${region}`, async ({ page }) => {
        const stage = await openExample(page, 'card-info-hover/card-info-hover-modes-default', {
            region
        });

        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
        await expectOpen(stage, isOpen);
    });

test('card-info-hover/vue-named#text', async ({ page }) => {
    const stage = await openExample(page, 'card-info-hover/vue-named', { region: 'text' });
    const text = stage.getByRole('group', { name: 'About climbing' });

    await page.keyboard.press('Tab');
    await expect(text).toBeFocused();
    await expectOpen(stage, true);

    await page.keyboard.press('ArrowDown');
    await expect.poll(() => text.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test.describe('card-info-hover/ on a touch screen', () => {
    test.use({ hasTouch: true, isMobile: true });

    test('is open from the start', async ({ page }) => {
        const stage = await openExample(page, 'card-info-hover/card-info-hover-basics-default', {
            region: 'default'
        });
        await expectOpen(stage, true);
    });

    test('stays closed when it is disabled', async ({ page }) => {
        const stage = await openExample(page, 'card-info-hover/card-info-hover-modes-default', {
            region: 'disabled'
        });
        await expectOpen(stage, false);
    });
});
