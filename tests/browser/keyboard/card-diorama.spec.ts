/** The paper theatre with the keyboard alone: it turns with the focus, and its sway can be stopped. */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const REGULAR = 'card-diorama/card-diorama-regular-default';

/** How much of css-ui's turn is left: `1` at rest, `0` when the card faces you. */
const poseOf = (stage: Locator): Promise<number> =>
    stage
        .locator('.card-diorama')
        .evaluate((card) => Number(getComputedStyle(card).getPropertyValue('--card-diorama-pose')));

/** The states of the endless animations on the page: empty, `running` or `paused`. */
const swayOf = (page: Page): Promise<string[]> =>
    page.evaluate(() => [
        ...new Set(
            document
                .getAnimations()
                .filter(
                    (animation) => animation.effect?.getComputedTiming().iterations === Infinity
                )
                .map((animation) => animation.playState)
        )
    ]);

test(`${REGULAR}#hover`, async ({ page }) => {
    const stage = await openExample(page, REGULAR, { region: 'hover' });
    const card = stage.getByRole('link', {
        name: 'Northern lakes · 4 nights Lake Orvelle at dusk'
    });
    expect(Math.abs(await poseOf(stage))).toBe(1);

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await expect.poll(() => poseOf(stage)).toBe(0);

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#lake$/);
});

test(`${REGULAR}#reverse`, async ({ page }) => {
    const stage = await openExample(page, REGULAR, { region: 'reverse' });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Play the first hour' })).toBeFocused();
    await expect.poll(() => poseOf(stage)).toBe(0);
});

for (const [example, region] of [
    [REGULAR, 'disabled'],
    ['card-diorama/ours-states', 'link-disabled']
] as const)
    test(`${example}#${region}`, async ({ page }) => {
        const stage = await openExample(page, example, { region });
        const address = page.url();

        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
        await stage.locator('.card-diorama').click({ force: true });
        expect(page.url()).toBe(address);
        expect(Math.abs(await poseOf(stage))).toBe(1);
    });

test('card-diorama/card-diorama-formats-default#drift', async ({ page }) => {
    const stage = await openExample(page, 'card-diorama/card-diorama-formats-default', {
        region: 'drift'
    });
    await expect.poll(() => swayOf(page)).toEqual(['running']);

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'it holds still' })).toBeFocused();
    await expect.poll(() => swayOf(page)).toEqual(['paused']);

    await page.keyboard.press('Tab');
    await expect.poll(() => swayOf(page)).toEqual(['running']);

    // Not `hover()`, which waits for the card to stand still.
    const box = (await stage.locator('.card-diorama').boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect.poll(() => swayOf(page)).toEqual(['paused']);
});

test('card-diorama/vue-pause', async ({ page }) => {
    const stage = await openExample(page, 'card-diorama/vue-pause');
    const isMoving = stage.locator('output');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Pause' })).toBeFocused();
    await expect.poll(() => swayOf(page)).toEqual(['running']);

    await page.keyboard.press('Space');
    await expect(isMoving).toHaveText('false');
    await expect.poll(() => swayOf(page)).not.toContain('running');

    await page.keyboard.press('Space');
    await expect(isMoving).toHaveText('true');
    await expect.poll(() => swayOf(page)).toEqual(['running']);
});

test('card-diorama/vue-pause, with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stage = await openExample(page, 'card-diorama/vue-pause');
    await expect(stage.locator('.card-diorama')).toBeVisible();

    expect(await swayOf(page)).toEqual([]);
});
