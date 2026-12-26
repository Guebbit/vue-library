/**
 * The dialog as a user has it, in all three engines: what opens and closes it, where the focus goes,
 * what the app is told, and what is left when it is taken away while open. The browser does most of
 * it, so only a browser can prove it.
 */
import type { Locator, Page } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

const press = async (page: Page, ...keys: string[]): Promise<void> => {
    for (const key of keys) await page.keyboard.press(key);
};

const isModal = (dialog: Locator): Promise<boolean> =>
    dialog.evaluate((element) => element.matches(':modal'));

/** Where the focus is: in the dialog, on the page behind, or on neither. */
const placeOfFocus = (dialog: Locator): Promise<string> =>
    dialog.evaluate((element) => {
        const { activeElement } = document;
        if (element.contains(activeElement)) return 'inside';
        return activeElement === document.body || !activeElement ? 'nowhere' : 'behind';
    });

/** Opens the only dialog of a region with the keyboard. */
const openByKey = async (page: Page, region: string, button: string, name: string) => {
    await openExample(page, 'dialog/vue-open', { region });
    const opener = page.getByRole('button', { name: button });
    const dialog = page.getByRole('dialog', { name });
    await opener.press('Enter');
    await expect(dialog).toBeVisible();
    return { opener, dialog };
};

/** A corner of the page that no dialog reaches. */
const OUTSIDE = { x: 5, y: 5 };

/** Presses the mouse in the box or beside it, after the box has arrived, and lets go outside. */
const dragOut = async (page: Page, dialog: Locator, from: 'box' | 'outside'): Promise<void> => {
    await dialog.evaluate(async (element) => {
        await Promise.all(element.getAnimations().map(({ finished }) => finished));
    });
    const box = await dialog.boundingBox();
    const start = from === 'box' ? { x: (box?.x ?? 0) + 60, y: (box?.y ?? 0) + 60 } : OUTSIDE;
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(OUTSIDE.x, OUTSIDE.y + 1);
    await page.mouse.up();
};

test.describe('dialog/ open and close', { tag: '@engines' }, () => {
    test('by Enter and Escape, twice, with the focus in and back', async ({ page }) => {
        const { opener, dialog } = await openByKey(
            page,
            'bound',
            'Open the dialog',
            'Your trip is booked'
        );
        const held = page.getByLabel('Open', { exact: true });
        const cross = page.getByRole('button', { name: 'Close' });

        await expect(held).toHaveText('true');
        expect(await isModal(dialog)).toBe(true);
        await expect(cross).toBeFocused();
        expect(await cross.evaluate((element) => element.matches(':focus-visible'))).toBe(true);

        for (const key of ['Tab', 'Shift+Tab'])
            for (let count = 0; count < 7; count += 1) {
                await press(page, key);
                expect(await placeOfFocus(dialog)).not.toBe('behind');
            }

        await press(page, 'Escape');
        await expect(dialog).toBeHidden();
        await expect(held).toHaveText('false');
        await expect(opener).toBeFocused();

        await press(page, 'Enter');
        await expect(dialog).toBeVisible();
        await press(page, 'Escape');
        await expect(held).toHaveText('false');
        await expect(opener).toBeFocused();
    });

    for (const knows of [true, false])
        test(`by a click outside, not by a press that starts inside; closedby ${knows ? 'as the browser has it' : 'unknown'}`, async ({
            page
        }) => {
            const { dialog } = await openByKey(
                page,
                'bound',
                'Open the dialog',
                'Your trip is booked'
            );
            if (!knows)
                await dialog.evaluate((element) => {
                    Reflect.deleteProperty(HTMLDialogElement.prototype, 'closedBy');
                    element.removeAttribute('closedby');
                });
            const held = page.getByLabel('Open', { exact: true });

            await dragOut(page, dialog, 'box');
            await expect(dialog).toBeVisible();
            await expect(held).toHaveText('true');

            await dragOut(page, dialog, 'outside');
            await expect(dialog).toBeHidden();
            await expect(held).toHaveText('false');
        });

    test('says which button closed it, and never an earlier one', async ({ page }) => {
        const { opener, dialog } = await openByKey(
            page,
            'confirm',
            'Delete 3 photos',
            'Delete 3 photos?'
        );
        const said = page.getByLabel('Closed by');
        await expect(page.getByRole('button', { name: 'Keep them' })).toBeFocused();

        await press(page, 'Tab', 'Enter');
        await expect(said).toHaveText('delete');
        await expect(dialog).toBeHidden();

        await opener.press('Enter');
        await expect(dialog).toBeVisible();
        await press(page, 'Escape');
        await expect(said).toHaveText('no button');
        await expect(opener).toBeFocused();
    });

    test('as a form: Enter saves and never presses the cross', async ({ page }) => {
        const { dialog, opener } = await openByKey(page, 'saving', 'Add an address', 'New address');
        const saved = page.getByLabel('Saved');
        const street = page.getByLabel('Street');
        await expect(street).toBeFocused();
        expect(await runAxe(dialog)).toEqual([]);

        // Empty: the browser asks for it.
        await press(page, 'Enter');
        await expect(dialog).toBeVisible();

        await page.keyboard.type('Long Road 1');
        await page.getByLabel('City').fill('Porto');
        await page.getByLabel('City').press('Enter');
        // Still open while the page saves.
        await expect(page.getByRole('button', { name: 'Save' })).toHaveAttribute(
            'aria-busy',
            'true'
        );
        expect(await isModal(dialog)).toBe(true);
        await expect(dialog).toBeHidden();
        await expect(saved).toHaveText('1');

        await opener.press('Enter');
        await street.fill('');
        await page.getByRole('button', { name: 'Close' }).press('Enter');
        await expect(dialog).toBeHidden();
        await expect(saved).toHaveText('1');
        await expect(opener).toBeFocused();

        // A browser without `command`.
        await opener.press('Enter');
        await page.getByRole('button', { name: 'Close' }).evaluate((cross) => {
            Reflect.deleteProperty(HTMLButtonElement.prototype, 'command');
            cross.removeAttribute('command');
        });
        await page.getByRole('button', { name: 'Close' }).press('Enter');
        await expect(dialog).toBeHidden();
    });

    test('one Escape closes one thing: the list, the second dialog, the first', async ({
        page
    }) => {
        const { opener, dialog } = await openByKey(page, 'nested', 'Plan a trip', 'Your trip');
        const held = page.getByLabel('Open', { exact: true });
        const help = page.getByRole('button', { name: 'Ask for help' });
        const second = page.getByRole('dialog', { name: 'Help' });
        const toggle = dialog.locator('.input-select-toggle');

        await toggle.press('Enter');
        await expect(page.getByRole('checkbox', { name: 'Lisbon' })).toBeVisible();
        // Not cut by the dialog.
        await expect(dialog.locator('.input-select-list')).toBeInViewport({ ratio: 1 });
        await press(page, 'Escape');
        await expect(page.getByRole('checkbox', { name: 'Lisbon' })).toBeHidden();
        await expect(held).toHaveText('true, false');
        await expect(toggle).toBeFocused();

        await help.press('Enter');
        await expect(second).toBeVisible();
        await press(page, 'Escape');
        await expect(held).toHaveText('true, false');
        await expect(help).toBeFocused();

        await press(page, 'Escape');
        await expect(held).toHaveText('false, false');
        await expect(opener).toBeFocused();
    });

    test('without script of ours, by `command`', async ({ page }) => {
        await openExample(page, 'dialog/dialog-places-default', { region: 'start' });
        const opener = page.getByRole('button', { name: 'Menu' });
        const dialog = page.getByRole('dialog', { name: 'Menu' });
        await opener.press('Enter');

        await expect(dialog).toBeVisible();
        expect(await isModal(dialog)).toBe(true);
        await page.getByRole('button', { name: 'Close' }).press('Enter');
        await expect(dialog).toBeHidden();
        await expect(opener).toBeFocused();
    });

    test('a question starts on the harmless button', async ({ page }) => {
        await openExample(page, 'dialog/dialog-basics-default', { region: 'confirm' });
        await page.getByRole('button', { name: 'Delete 3 photos' }).press('Enter');

        await expect(page.getByRole('alertdialog', { name: 'Delete 3 photos?' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Keep them' })).toBeFocused();
    });
});

test.describe('dialog/ taken away while open', { tag: '@engines' }, () => {
    for (const { region, leave, name } of [
        { region: 'v-if', leave: 'Remove', name: 'Taken away' },
        { region: 'keep-alive', leave: 'Go to another view', name: 'Left behind' }
    ])
        test(`by ${region}: the page is free and the focus is back`, async ({ page }) => {
            await openExample(page, 'dialog/vue-removed', { region });
            const opener = page.getByRole('button', { name: 'Open', exact: true });
            const dialog = page.getByRole('dialog', { name });
            await opener.press('Enter');
            await expect(dialog).toBeVisible();

            await page.getByRole('button', { name: leave }).press('Enter');

            await expect(page.locator('dialog')).toHaveCount(0);
            await expect(opener).toBeFocused();
            // A click reaches the page behind: nothing lies over it.
            if (region === 'v-if') await opener.click();
            else {
                const change = page.getByRole('button', { name: 'Change the view' });
                await expect(page.getByLabel('Open', { exact: true })).toHaveText('false');
                await change.click();
                await expect(page.locator('dialog')).toHaveCount(1);
                await expect(dialog).toBeHidden();
                await opener.click();
            }
            await expect(dialog).toBeVisible();
            expect(await isModal(dialog)).toBe(true);
        });

    test('a refused closing opens again, and `close` had the value', async ({ page }) => {
        await openExample(page, 'dialog/vue-removed', { region: 'refused' });
        const opener = page.getByRole('button', { name: 'Open' });
        const dialog = page.getByRole('dialog', { name: 'It stays' });
        const said = page.getByLabel('Closed by');
        await opener.press('Enter');
        await page.getByRole('button', { name: 'Close', exact: true }).last().press('Enter');

        await expect(said).toHaveText('try');
        await expect(dialog).toBeVisible();
        expect(await isModal(dialog)).toBe(true);

        await page.getByRole('button', { name: 'Let it close' }).press('Enter');
        await expect(said).toHaveText('try, last');
        await expect(dialog).toBeHidden();
        await expect(opener).toBeFocused();
    });
});
