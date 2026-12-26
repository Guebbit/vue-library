/** The hand of cards with the keyboard alone, and as the row it becomes on touch and in a narrow page. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const REGULAR = 'card-fan/card-fan-regular-default';

/** The place in the hand of the card whose top is the highest. */
const highest = (stage: Locator): Promise<number> =>
    stage.locator('.card-fan-card').evaluateAll((cards) => {
        const tops = cards.map((card) => card.getBoundingClientRect().top);
        return tops.indexOf(Math.min(...tops));
    });

/** How far the first slot stands from the last one. */
const spread = (stage: Locator): Promise<number> =>
    stage.locator('.card-fan-card').evaluateAll((cards) => {
        const lefts = cards.map((card) => card.getBoundingClientRect().left);
        return lefts.at(-1)! - lefts[0];
    });

test(`${REGULAR}#hand`, async ({ page }) => {
    const stage = await openExample(page, REGULAR, { region: 'hand' });
    const links = stage.getByRole('link');

    for (const [index, name] of ['dune', 'peak', 'lake', 'grove', 'coast'].entries()) {
        await page.keyboard.press('Tab');
        const link = links.nth(index);
        await expect(link).toBeFocused();
        await expect(link).toHaveAttribute('href', `#${name}`);
        await expect(link).toHaveCSS('outline-style', 'solid');
        await expect(stage.locator('li').nth(index)).toHaveCSS('z-index', '2');
        await expect.poll(() => highest(stage)).toBe(index);
    }

    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#lake$/);
});

test(`${REGULAR}#hand, with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stage = await openExample(page, REGULAR, { region: 'hand' });

    await page.keyboard.press('Tab');
    // At once, without a poll: nothing travels.
    expect(await highest(stage)).toBe(0);
});

test(`${REGULAR}#hand, in a narrow page`, async ({ page }) => {
    await page.setViewportSize({ width: 500, height: 800 });
    const stage = await openExample(page, REGULAR, { region: 'hand' });
    const list = stage.getByRole('list');
    expect(await list.evaluate((row) => row.scrollWidth - row.clientWidth)).toBeGreaterThan(100);
    expect(await list.evaluate((row) => row.scrollLeft)).toBe(0);

    for (let count = 0; count < 5; count++) await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'North Coast' })).toBeFocused();
    await expect.poll(() => list.evaluate((row) => row.scrollLeft)).toBeGreaterThan(100);
});

test('card-fan/card-fan-closed-default', async ({ page }) => {
    const stage = await openExample(page, 'card-fan/card-fan-closed-default');
    const atRest = await spread(stage);

    await page.keyboard.press('Tab');
    await expect.poll(() => spread(stage)).toBeGreaterThan(atRest + 100);
});

test('card-fan/vue-link#to', async ({ page }) => {
    const stage = await openExample(page, 'card-fan/vue-link', { region: 'to' });
    const slots = stage.locator('li');
    const links = stage.getByRole('link');
    await expect(slots.first()).toHaveClass('active');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

    await expect(slots.nth(1)).toHaveClass('active');
    await expect(links.nth(1)).toHaveAttribute('aria-current', 'page');
    await expect(stage.locator('.active, [aria-current]')).toHaveCount(2);
});

test('card-fan/vue-link#card', async ({ page }) => {
    const stage = await openExample(page, 'card-fan/vue-link', { region: 'card' });
    const links = stage.getByRole('link');
    await expect(links.first()).toHaveAttribute('aria-current', 'page');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(links.nth(1)).toHaveAttribute('aria-current', 'page');
    await expect(stage.locator('[aria-current]')).toHaveCount(1);
});

test('card-fan/ours-states', async ({ page }) => {
    const stage = await openExample(page, 'card-fan/ours-states');
    const address = page.url();
    const card = stage.locator('.card-fan-card').nth(2);
    const atRest = await card.boundingBox();

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);

    await card.click({ force: true, position: { x: 20, y: 20 } });
    expect(page.url()).toBe(address);
    // The pointer is on it: a card that rises would have started to by now.
    await page.waitForTimeout(300);
    expect(await card.boundingBox()).toEqual(atRest);
});

test.describe('card-fan/ on a touch screen', () => {
    test.use({ hasTouch: true, isMobile: true, viewport: { width: 1000, height: 800 } });

    test('is a row, and no card stands higher', async ({ page }) => {
        const stage = await openExample(page, REGULAR, { region: 'active' });
        const tops = await stage
            .locator('.card-fan-card')
            .evaluateAll((cards) => cards.map((card) => card.getBoundingClientRect().top));

        expect(new Set(tops).size).toBe(1);
        await stage.getByRole('link', { name: 'City by Night' }).tap();
        await expect(page).toHaveURL(/#night$/);
    });
});
