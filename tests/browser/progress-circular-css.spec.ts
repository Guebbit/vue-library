/** The ring in motion and without motion, and a value the user changes with the keyboard. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../support/browser/index';

const FOLDER = 'progress-circular-css';

/** The number the ring is drawn from at this moment. */
const drawn = (ring: Locator): Promise<number> =>
    ring.evaluate((root) =>
        Number(getComputedStyle(root).getPropertyValue('--progress-circular-css-percentage'))
    );

test.describe('with reduced motion', () => {
    test.use({ contextOptions: { reducedMotion: 'reduce' } });

    test(`${FOLDER}/${FOLDER}-regular-default#default stands at its value at once`, async ({
        page
    }) => {
        const stage = await openExample(page, `${FOLDER}/${FOLDER}-regular-default`, {
            region: 'default'
        });

        expect(await drawn(stage.getByRole('progressbar'))).toBe(50);
        expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    });

    test(`${FOLDER}/${FOLDER}-regular-default#indeterminate stands still`, async ({ page }) => {
        const stage = await openExample(page, `${FOLDER}/${FOLDER}-regular-default`, {
            region: 'indeterminate'
        });

        expect(await drawn(stage.getByRole('progressbar'))).toBe(25);
        expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    });
});

test(`${FOLDER}/vue-value moves to a new value, and turns when nobody knows it`, async ({
    page
}) => {
    const stage = await openExample(page, `${FOLDER}/vue-value`);
    const ring = stage.getByRole('progressbar', { name: 'Upload' });
    await expect(ring).toHaveAttribute('aria-valuenow', '40');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(ring).toHaveAttribute('aria-valuenow', '70');
    await expect.poll(() => drawn(ring)).toBe(70);

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(ring).not.toHaveAttribute('aria-valuenow');
    const turn = ring.evaluate((root) => getComputedStyle(root, '::before').animationName);
    expect(await turn).toBe('progress-circular-css-turn');
});
