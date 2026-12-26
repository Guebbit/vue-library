/** The wall with the keyboard alone: Space holds it, and a link in a card is met once, standing still. */
import type { Locator } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

const NAMES = ['Ada', 'Oda', 'Greta', 'Samir', 'Noor', 'Milan'];

/** What the tracks do: `none` in the still grid. */
const motionOf = (wall: Locator): Promise<string[]> =>
    wall.locator('.panel-wall-track').evaluateAll((tracks) => [
        ...new Set(
            tracks.map((track) => {
                const { animationName, animationPlayState } = getComputedStyle(track);
                return animationName === 'none' ? 'none' : animationPlayState;
            })
        )
    ]);

test.describe('panel-wall/ by keyboard @engines', () => {
    test('Tab reaches the control, Space holds the wall and lets it go', async ({ page }) => {
        const stage = await openExample(page, 'panel-wall/vue-pause');
        const wall = stage.getByRole('region', { name: 'Reviews' });
        const control = wall.getByRole('checkbox', { name: 'Pause animation' });
        const held = stage.getByLabel('Paused', { exact: true });

        await page.keyboard.press('Tab');
        await expect(control).toBeFocused();
        await expect.poll(() => motionOf(wall)).toEqual(['running']);

        await page.keyboard.press('Space');
        await expect(held).toHaveText('true');
        await expect(control).toBeChecked();
        await expect.poll(() => motionOf(wall)).toEqual(['paused']);

        await page.keyboard.press('Space');
        await expect(held).toHaveText('false');
        await expect(control).not.toBeChecked();
        await expect.poll(() => motionOf(wall)).toEqual(['running']);
    });

    test('each link in a card is met once, and the wall stands still for it', async ({ page }) => {
        const stage = await openExample(page, 'panel-wall/vue-pause');
        const wall = stage.getByRole('region', { name: 'Reviews' });
        await page.keyboard.press('Tab');

        for (const name of NAMES) {
            await page.keyboard.press('Tab');
            // By role only the link outside the copy is found.
            await expect(wall.getByRole('link', { name })).toBeFocused();
            await expect.poll(() => motionOf(wall)).toEqual(['none']);
            await expect(wall.locator('.panel-wall-pause')).toBeHidden();
        }

        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
        await expect.poll(() => motionOf(wall)).toEqual(['running']);
    });

    test('with reduced motion: a still grid, no control, no copy', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const stage = await openExample(page, 'panel-wall/vue-pause');
        const wall = stage.getByRole('region', { name: 'Reviews' });

        expect(await motionOf(wall)).toEqual(['none']);
        await expect(wall.locator('.panel-wall-pause')).toBeHidden();
        for (const copy of await wall.locator('.panel-wall-copy').all())
            await expect(copy).toBeHidden();

        await page.keyboard.press('Tab');
        await expect(wall.getByRole('link', { name: 'Ada' })).toBeFocused();
    });
});

/** The middle of every link a user sees now, with what lies there. */
const linksInSight = (wall: Locator) =>
    wall.locator('a').evaluateAll((links) =>
        links.flatMap((link) => {
            const { x, y, width, height } = link.getBoundingClientRect();
            const point = { x: x + width / 2, y: y + height / 2 };
            const view = link.closest('.panel-wall-view')!.getBoundingClientRect();
            const isInside =
                point.x > view.left + 2 &&
                point.x < view.right - 2 &&
                point.y > view.top + 2 &&
                point.y < Math.min(view.bottom, innerHeight) - 2;
            const isCopy = link.closest('.panel-wall-copy') !== null;
            return isInside
                ? [{ isCopy, isHit: link.contains(document.elementFromPoint(point.x, point.y)) }]
                : [];
        })
    );

for (const input of ['mouse', 'touch'] as const)
    test.describe(`panel-wall/ both sets of cards by ${input} @engines`, () => {
        if (input === 'touch') test.use({ hasTouch: true });

        test('every link in sight can be pressed, the second one of a pair too', async ({
            page
        }) => {
            const stage = await openExample(page, 'panel-wall/vue-pause');
            const wall = stage.getByRole('region', { name: 'Reviews' });
            // Held at a moment of the loop at which the second set is in sight.
            await wall.locator('.panel-wall-track').evaluateAll((tracks) => {
                for (const track of tracks)
                    for (const animation of track.getAnimations()) {
                        animation.pause();
                        animation.currentTime =
                            Number(animation.effect!.getComputedTiming().duration) * 0.6;
                    }
            });
            const seen = await linksInSight(wall);

            expect(seen.filter(({ isCopy }) => isCopy).length).toBeGreaterThan(0);
            expect(seen.filter(({ isHit }) => !isHit)).toEqual([]);

            const copies = wall.locator('.panel-wall-copy a');
            const pressed = await copies.evaluateAll((links) => {
                (globalThis as { pressed?: string[] }).pressed = [];
                for (const link of links)
                    link.addEventListener('click', (event) => {
                        event.preventDefault();
                        (globalThis as { pressed?: string[] }).pressed!.push(link.textContent);
                    });
                return links.findIndex((link) => {
                    const { x, y, width, height } = link.getBoundingClientRect();
                    return link.contains(document.elementFromPoint(x + width / 2, y + height / 2));
                });
            });
            const box = (await copies.nth(pressed).boundingBox())!;
            const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
            await (input === 'touch' ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));

            await expect
                .poll(() => page.evaluate(() => (globalThis as { pressed?: string[] }).pressed))
                .toEqual([await copies.nth(pressed).textContent()]);
        });
    });

test('panel-wall/ @engines a screen reader meets each link once, and axe is content', async ({
    page
}) => {
    const stage = await openExample(page, 'panel-wall/vue-pause');
    const wall = stage.getByRole('region', { name: 'Reviews' });

    await expect(wall.getByRole('link')).toHaveCount(NAMES.length);
    await expect(wall.locator('a')).toHaveCount(NAMES.length * 2);
    await expect(wall.locator('.panel-wall-copy a:not([tabindex="-1"])')).toHaveCount(0);
    expect(await runAxe(stage)).toEqual([]);
});
