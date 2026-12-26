/** The slab in a link, moved with the keyboard alone. */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const EXAMPLE = 'reveal-slash-container/reveal-slash-container-regular-default';

/** Opens the link with its slab, and reads the slant of the slab: a positive number leans right. */
const open = async (page: Page): Promise<{ link: Locator; slant: () => Promise<number> }> => {
    const stage = await openExample(page, EXAMPLE, { region: 'content' });
    const slab = stage.locator('.reveal-slash-container');
    return {
        link: stage.getByRole('link', { name: 'Read the story', exact: true }),
        slant: () =>
            slab.evaluate((element) => new DOMMatrix(getComputedStyle(element).transform).c)
    };
};

test(`${EXAMPLE}#content leans the other way on focus and comes back`, async ({ page }) => {
    const { link, slant } = await open(page);
    expect(await slant()).toBeCloseTo(0.364, 3);

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect.poll(slant).toBeCloseTo(-0.364, 3);

    await page.keyboard.press('Tab');
    await expect(link).not.toBeFocused();
    await expect.poll(slant).toBeCloseTo(0.364, 3);
});

test.describe('with reduced motion', () => {
    test.use({ contextOptions: { reducedMotion: 'reduce' } });

    test(`${EXAMPLE}#content is at its engaged place at once`, async ({ page }) => {
        const { slant } = await open(page);

        await page.keyboard.press('Tab');

        expect(await slant()).toBeCloseTo(-0.364, 3);
    });
});
