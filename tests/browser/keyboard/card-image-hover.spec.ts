/** The card that opens by keyboard, on touch and in a narrow window: its text can always be read. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const GALLERY = 'card-image-hover/card-image-hover-gallery-default';

/** The share of the card its panel covers: 0 closed, 0.6 open. */
const shareOf = (stage: Locator): Promise<number> =>
    stage.locator('.card-image-hover').evaluate((card) => {
        const panel = card.querySelector(':scope > .card-content')!;
        return panel.clientHeight / card.clientHeight;
    });

/**
 * Waits until the panel is up, or away, and nothing moves any more. The height alone says it too
 * early: css-ui lets the panel scroll only when its `--duration` is over, and an arrow key before
 * that moves nothing.
 */
const expectOpen = async (stage: Locator, isOpen: boolean): Promise<void> => {
    await stage
        .locator('.card-image-hover')
        .evaluate((card) =>
            Promise.allSettled(
                card.getAnimations({ subtree: true }).map((animation) => animation.finished)
            )
        );
    await expect.poll(() => shareOf(stage)).toBeCloseTo(isOpen ? 0.6 : 0, 2);
};

test(`${GALLERY}#grove`, async ({ page }) => {
    const stage = await openExample(page, GALLERY, { region: 'grove' });
    const card = stage.locator('.card-image-hover');
    await expectOpen(stage, false);

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await expectOpen(stage, true);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
    await expectOpen(stage, false);
});

test(`${GALLERY}#grove, with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stage = await openExample(page, GALLERY, { region: 'grove' });

    await page.keyboard.press('Tab');
    // At once, without a poll: nothing travels.
    expect(await shareOf(stage)).toBeCloseTo(0.6, 2);
});

test('card-image-hover/vue-scrollable', async ({ page }) => {
    const stage = await openExample(page, 'card-image-hover/vue-scrollable');
    const panel = stage.getByRole('group', { name: 'About the koi' });

    await page.keyboard.press('Tab');
    await expect(panel).toBeFocused();
    await expectOpen(stage, true);

    await page.keyboard.press('ArrowDown');
    await expect.poll(() => panel.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-image-hover/vue-link', async ({ page }) => {
    const stage = await openExample(page, 'card-image-hover/vue-link');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Walk there' })).toBeFocused();
    await expectOpen(stage, true);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

for (const [region, isOpen] of [
    ['disabled', false],
    ['open', true]
] as const)
    test(`card-image-hover/ours-states#${region}`, async ({ page }) => {
        const stage = await openExample(page, 'card-image-hover/ours-states', { region });
        await expectOpen(stage, isOpen);

        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
        await expectOpen(stage, isOpen);
    });

test.describe('card-image-hover/ in a narrow window', () => {
    test.use({ viewport: { width: 500, height: 800 } });

    for (const [example, region] of [
        [GALLERY, 'grove'],
        ['card-image-hover/ours-states', 'disabled']
    ] as const)
        test(`is open from the start: ${region}`, async ({ page }) => {
            const stage = await openExample(page, example, { region });
            await expectOpen(stage, true);
        });
});

test.describe('card-image-hover/ on a touch screen', () => {
    test.use({ hasTouch: true, isMobile: true, viewport: { width: 1000, height: 800 } });

    test('is open from the start', async ({ page }) => {
        const stage = await openExample(page, GALLERY, { region: 'grove' });
        await expectOpen(stage, true);
    });

    test('stays closed when it is disabled', async ({ page }) => {
        const stage = await openExample(page, 'card-image-hover/ours-states', {
            region: 'disabled'
        });
        await expectOpen(stage, false);
    });
});
