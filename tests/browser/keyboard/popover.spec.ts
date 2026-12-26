/**
 * The popover as a user has it, in all three engines: what opens and closes it, where it stands and
 * where the focus goes, the tooltip by pointer and focus, and what is left when it is taken away
 * while open.
 */
import type { Locator, Page } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

const press = async (page: Page, ...keys: string[]): Promise<void> => {
    for (const key of keys) await page.keyboard.press(key);
};

/** The place of an open box, once it has arrived. */
const placeOf = async (box: Locator) => {
    await expect(box).toBeVisible();
    await box.evaluate(async (element) => {
        await Promise.all(element.getAnimations().map(({ finished }) => finished));
    });
    return box.boundingBox();
};

/** Moves the pointer to the middle of something. The box may still move, so this does not wait. */
const pointAt = async (page: Page, element: Locator): Promise<void> => {
    const box = await element.boundingBox();
    await page.mouse.move(
        (box?.x ?? 0) + (box?.width ?? 0) / 2,
        (box?.y ?? 0) + (box?.height ?? 0) / 2
    );
};

const heldBy = (page: Page): Locator => page.getByLabel('Open', { exact: true });

test.describe('popover/ open and close', { tag: '@engines' }, () => {
    test('by its button: Enter and Space, Tab goes in, Escape comes back', async ({ page }) => {
        await openExample(page, 'popover/vue-open', { region: 'bound' });
        const button = page.getByRole('button', { name: 'Your parcel' });
        const box = page.locator('.popover');
        const done = page.getByRole('button', { name: 'Done' });

        for (const key of ['Enter', 'Space']) {
            await button.press(key);
            await expect(heldBy(page)).toHaveText('true');
            await expect(box).toBeVisible();
            await expect(button).toBeFocused();

            await press(page, 'Tab');
            await expect(done).toBeFocused();
            await press(page, 'Escape');
            await expect(box).toBeHidden();
            await expect(heldBy(page)).toHaveText('false');
            await expect(button).toBeFocused();
            expect(await button.evaluate((element) => element.matches(':focus-visible'))).toBe(
                true
            );
        }

        await button.press('Enter');
        await done.press('Enter');
        await expect(box).toBeHidden();
        await expect(heldBy(page)).toHaveText('false');

        await button.press('Enter');
        await expect(box).toBeVisible();
        await page.mouse.click(5, 700);
        await expect(box).toBeHidden();
        await expect(heldBy(page)).toHaveText('false');
    });

    test('by the model it stands where its button puts it, and turns over', async ({ page }) => {
        const stage = await openExample(page, 'popover/vue-open', { region: 'bound' });
        const button = page.getByRole('button', { name: 'Your parcel' });
        const other = page.getByRole('button', { name: 'Show it from here' });
        const box = page.locator('.popover');
        const places = async () => {
            const found = [];
            for (const opener of [button, other]) {
                await opener.press('Enter');
                found.push(await placeOf(box));
                await press(page, 'Escape');
                await expect(box).toBeHidden();
            }
            return found;
        };

        const [byButton, byModel] = await places();
        const anchor = await button.boundingBox();
        expect(byModel).toEqual(byButton);
        expect(byButton?.y).toBeGreaterThan((anchor?.y ?? 0) + (anchor?.height ?? 0));

        await stage.evaluate((element) => {
            element.style.cssText += 'position: fixed; bottom: 0; left: 200px';
        });
        const [turnedByButton, turnedByModel] = await places();
        expect(turnedByModel).toEqual(turnedByButton);
        const lowAnchor = await button.boundingBox();
        expect(turnedByButton?.y).toBeLessThan(lowAnchor?.y ?? 0);
    });

    test('`manual`: only its button closes it', async ({ page }) => {
        await openExample(page, 'popover/vue-open', { region: 'manual' });
        const button = page.getByRole('button', { name: 'Help' });
        await button.press('Enter');
        await expect(heldBy(page)).toHaveText('true');

        await press(page, 'Escape');
        await page.mouse.click(5, 700);
        await expect(page.locator('.popover')).toBeVisible();

        await button.press('Enter');
        await expect(heldBy(page)).toHaveText('false');
    });

    test('in a dialog one Escape closes the box, the next the dialog', async ({ page }) => {
        await openExample(page, 'popover/vue-open', { region: 'in-dialog' });
        const opener = page.getByRole('button', { name: 'Your trip' });
        const button = page.getByRole('button', { name: 'Which train?' });
        await opener.press('Enter');
        await button.press('Enter');
        await expect(heldBy(page)).toHaveText('true, true');

        await press(page, 'Escape');
        await expect(heldBy(page)).toHaveText('true, false');
        await expect(button).toBeFocused();

        await press(page, 'Escape');
        await expect(heldBy(page)).toHaveText('false, false');
        await expect(opener).toBeFocused();
    });

    test('a tooltip in a dialog: the first Escape closes it alone', async ({ page }) => {
        await openExample(page, 'popover/vue-open', { region: 'hint-in-dialog' });
        const opener = page.getByRole('button', { name: 'Your seat' });
        const button = page.getByRole('button', { name: 'Take the window' });
        await opener.press('Enter');
        // The dialog gives its first control the focus, which is the cross.
        await press(page, 'Tab');
        await expect(button).toBeFocused();
        await expect(heldBy(page)).toHaveText('true, true');

        await press(page, 'Escape');
        await expect(heldBy(page)).toHaveText('true, false');
        await expect(button).toBeFocused();
        // It does not come back by itself.
        await page.waitForTimeout(600);
        await expect(heldBy(page)).toHaveText('true, false');

        await press(page, 'Escape');
        await expect(heldBy(page)).toHaveText('false, false');
        await expect(opener).toBeFocused();
    });

    test('open it passes axe', async ({ page }) => {
        const stage = await openExample(page, 'popover/popover-basics-default', { region: 'box' });
        await page.getByRole('button', { name: 'Your parcel' }).press('Enter');
        await placeOf(page.locator('.popover'));

        expect(await runAxe(stage)).toEqual([]);
    });
});

/** Draws the tooltip and its button. */
const openTooltip = async (page: Page) => {
    await openExample(page, 'popover/popover-variants-default', { region: 'tooltip' });
    return {
        button: page.getByRole('button', { name: 'Copy the link' }),
        box: page.locator('.popover')
    };
};

test.describe('popover/ a tooltip', { tag: '@engines' }, () => {
    /** Neither the button nor the box is there. */
    const away = { x: 900, y: 600 };

    test('opens under the pointer, which may go onto it', async ({ page }) => {
        const { button, box } = await openTooltip(page);
        await pointAt(page, button);
        await placeOf(box);

        await pointAt(page, box);
        // Longer than it waits before it closes.
        await page.waitForTimeout(600);
        await expect(box).toBeVisible();

        await page.mouse.move(away.x, away.y);
        await expect(box).toBeHidden();
    });

    test('opens by focus; Escape closes it, and it does not come back', async ({ page }) => {
        const { button, box } = await openTooltip(page);
        await press(page, 'Tab');
        await expect(button).toBeFocused();
        await expect(box).toBeVisible();
        await expect(button).toHaveAccessibleDescription('It works for seven days');

        await press(page, 'Escape');
        await expect(box).toBeHidden();
        await expect(button).toBeFocused();

        await page.mouse.move(away.x, away.y);
        await page.mouse.move(away.x + 20, away.y);
        await page.waitForTimeout(600);
        expect(await box.isVisible()).toBe(false);
    });

    test('a press opens it at once and keeps it, the next closes it', async ({ page }) => {
        const { button, box } = await openTooltip(page);
        await pointAt(page, button);
        await page.mouse.down();
        await page.mouse.up();
        await expect(box).toBeVisible();
        await page.waitForTimeout(600);
        await expect(box).toBeVisible();

        await page.mouse.down();
        await page.mouse.up();
        await expect(box).toBeHidden();
        await page.waitForTimeout(600);
        expect(await box.isVisible()).toBe(false);
    });
});

test.describe('popover/ taken away while open', { tag: '@engines' }, () => {
    test('by v-if: the focus is back', async ({ page }) => {
        await openExample(page, 'popover/vue-removed', { region: 'v-if' });
        const opener = page.getByRole('button', { name: 'Open' });
        await opener.press('Enter');
        await page.getByRole('button', { name: 'Remove' }).press('Enter');

        await expect(page.locator('.popover')).toHaveCount(0);
        await expect(opener).toBeFocused();
    });

    test('by keep-alive: the focus is back, and it returns closed', async ({ page }) => {
        await openExample(page, 'popover/vue-removed', { region: 'keep-alive' });
        const opener = page.getByRole('button', { name: 'Open' });
        const box = page.locator('.popover');
        await opener.press('Enter');
        await page.getByRole('button', { name: 'Go to another view' }).press('Enter');

        await expect(box).toHaveCount(0);
        await expect(opener).toBeFocused();
        await expect(heldBy(page)).toHaveText('false');

        await page.getByRole('button', { name: 'Change the view' }).press('Enter');
        await expect(box).toHaveCount(1);
        await expect(box).toBeHidden();
        await opener.press('Enter');
        await expect(box).toBeVisible();
    });

    test('a refused closing opens again', async ({ page }) => {
        await openExample(page, 'popover/vue-removed', { region: 'refused' });
        const box = page.locator('.popover');
        await page.getByRole('button', { name: 'Open' }).press('Enter');
        await expect(heldBy(page)).toHaveText('true');
        await press(page, 'Escape');

        await expect(box).toBeVisible();
        await expect(heldBy(page)).toHaveText('true');
        await page.getByRole('button', { name: 'Let it close' }).press('Enter');
        await expect(box).toBeHidden();
    });
});
