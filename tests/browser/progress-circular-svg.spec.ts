/** How the ring reaches a new value, with motion and without. */
import type { Page } from '@playwright/test';
import { expect, openExample, test } from '../support/browser/index';

const EXAMPLE = 'progress-circular-svg/vue-value';

/** Presses the button, then reads two frames later how much of the ring is filled: `70px`. */
const filledAfterPress = async (page: Page): Promise<string> => {
    const stage = await openExample(page, EXAMPLE);
    // The ring stands at its first value.
    await expect(stage.locator('path').last()).toHaveCSS('stroke-dasharray', /^40px/);
    await stage.getByRole('button').click();
    const filled = await stage
        .locator('path')
        .last()
        .evaluate(async (path) => {
            for (let frame = 0; frame < 2; frame += 1)
                await new Promise((resolve) => requestAnimationFrame(resolve));
            return getComputedStyle(path).strokeDasharray.replace(/,.*$/, '');
        });
    await expect(stage.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '70');
    return filled;
};

test(`${EXAMPLE} travels to a new value`, async ({ page }) => {
    expect(await filledAfterPress(page)).not.toBe('70px');
});

test.describe('with reduced motion', () => {
    test.use({ contextOptions: { reducedMotion: 'reduce' } });

    test(`${EXAMPLE} shows a new value at once`, async ({ page }) => {
        expect(await filledAfterPress(page)).toBe('70px');
    });
});
