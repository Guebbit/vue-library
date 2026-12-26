/** The moon set off with the keyboard alone: as a link, beside a link, and in a button. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const FOLDER = 'reveal-advancing-moon';

/** In its place, in its own size. */
const ARRIVED = 'matrix(1, 0, 0, 1, 0, 0)';

/** What the browser draws of the moon at this moment. */
const poseOf = (moon: Locator) =>
    moon.evaluate((element) => {
        const { transform, filter, opacity } = getComputedStyle(element);
        return { transform, filter, opacity };
    });

test(`${FOLDER}/vue-link#to comes on focus and is a router link`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/vue-link`, { region: 'to' });
    const moon = stage.getByRole('link', { name: 'Two koi in a pond' });
    expect(await poseOf(moon)).not.toMatchObject({ transform: ARRIVED });

    await page.keyboard.press('Tab');
    await expect(moon).toBeFocused();
    await expect(moon).toHaveCSS('transform', ARRIVED);
    await expect(moon).toHaveCSS('opacity', '1');

    await page.keyboard.press('Enter');
    await expect(stage.getByLabel('Address')).toHaveText('/shop');
});

test(`${FOLDER}/vue-link#disabled takes no focus and leads nowhere`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/vue-link`);
    const address = stage.getByLabel('Address');
    const before = await address.textContent();
    const moon = stage.getByRole('link', { name: 'A green fern' });

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'More about the lake' })).toBeFocused();

    await moon.click({ force: true });
    await expect(address).toHaveText(before ?? '');
});

test(`${FOLDER}/vue-link#in-a-container comes for the link beside it`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/vue-link`, { region: 'in-a-container' });
    const moon = stage.getByRole('img');
    expect(await poseOf(moon)).toMatchObject({ filter: 'blur(10px)', opacity: '0.5' });

    await page.keyboard.press('Tab');

    await expect
        .poll(() => poseOf(moon))
        .toEqual({ transform: ARRIVED, filter: 'blur(0px)', opacity: '1' });
});

test(`${FOLDER}/ours-triggers#in-a-button leaves one button with one name`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/ours-triggers`, { region: 'in-a-button' });
    const button = stage.getByRole('button');
    await expect(button).toHaveCount(1);
    await expect(button).toHaveAccessibleName('A lake at noon');
    const moon = button.locator(`.${FOLDER}`);

    await page.keyboard.press('Tab');

    await expect(button).toBeFocused();
    await expect(moon).toHaveCSS('transform', ARRIVED);
});

test.describe('with reduced motion', () => {
    test.use({ contextOptions: { reducedMotion: 'reduce' } });

    test(`${FOLDER}/vue-link#in-a-container waits in its place and only sharpens`, async ({
        page
    }) => {
        const stage = await openExample(page, `${FOLDER}/vue-link`, { region: 'in-a-container' });
        const moon = stage.getByRole('img');
        const waiting = await poseOf(moon);
        expect(waiting).toMatchObject({ transform: ARRIVED, filter: 'blur(10px)' });

        await page.keyboard.press('Tab');

        const engaged = await poseOf(moon);
        expect(engaged.transform).toBe(ARRIVED);
        await expect(moon).toHaveCSS('filter', 'blur(0px)');
        const arrived = await poseOf(moon);
        expect(arrived.transform).toBe(ARRIVED);
    });
});
