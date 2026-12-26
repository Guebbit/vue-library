/**
 * The recipes that are a small app, used with the keyboard alone in all three engines: several
 * components at once, their values, the form around them and what the app is given at the end. axe on
 * them stands with that of all examples, in `axe.spec.ts`; here it reads the open dialogs.
 */
import type { Locator, Page } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

/** Opens a dialog with its button. */
const openDialog = async (page: Page, button: string, name: string): Promise<Locator> => {
    await page.getByRole('button', { name: button }).press('Enter');
    const dialog = page.getByRole('dialog', { name });
    await expect(dialog).toBeVisible();
    return dialog;
};

test.describe('trip-form/', { tag: '@engines' }, () => {
    test('is filled and sent from the dialog', async ({ page }) => {
        await openExample(page, 'trip-form/vue-trip-form');
        const dialog = await openDialog(page, 'Plan a trip', 'Your trip');
        const name = dialog.getByRole('textbox', { name: 'Name' });

        await expect(name).toBeFocused();
        expect(await runAxe(dialog)).toEqual([]);

        // Empty, the browser asks for it and nothing is sent.
        await name.press('Enter');

        await expect(dialog).toBeVisible();

        await name.fill('Ines');
        await name.press('Enter');

        await expect(dialog).toBeHidden();
        await expect(page.getByLabel('Sent', { exact: true })).toHaveText('Ines: porto');
        await expect(page.getByRole('button', { name: 'Plan a trip' })).toBeFocused();
    });
});

test.describe('account-settings/', { tag: '@engines' }, () => {
    test('one part is open at a time, and all of them are saved', async ({ page }) => {
        await openExample(page, 'account-settings/vue-account-settings');
        const saved = page.getByLabel('Saved', { exact: true });
        const name = page.getByRole('textbox', { name: 'Name' });
        const news = page.getByRole('switch', { name: 'News' });
        await name.fill('Tomas Lindqvist');
        await page.getByRole('combobox', { name: 'Language' }).selectOption('it');
        await page.locator('summary', { hasText: 'Messages' }).press('Enter');

        await expect(news).toBeVisible();
        await expect(name).toBeHidden();
        await expect(news).toBeChecked();

        await news.press('Space');

        await expect(news).not.toBeChecked();

        await page.getByRole('button', { name: 'Save' }).press('Enter');

        await expect(saved).toHaveText('Tomas Lindqvist, it');
    });

    test('"Save" opens the part with the empty field, points at it and says why', async ({
        page
    }) => {
        await openExample(page, 'account-settings/vue-account-settings');
        const name = page.getByRole('textbox', { name: 'Name' });
        await name.fill('');
        await page.locator('summary', { hasText: 'Messages' }).press('Enter');

        await expect(name).toBeHidden();

        await page.getByRole('button', { name: 'Save' }).press('Enter');

        await expect(name).toBeFocused();
        await expect(page.getByText('Write a name.')).toBeVisible();
        await expect(page.getByLabel('Saved', { exact: true })).toHaveText('nothing yet');

        await name.fill('Tomas');
        await name.press('Enter');

        await expect(page.getByLabel('Saved', { exact: true })).toHaveText('Tomas, en');
    });

    test('"Undo" brings back what was saved', async ({ page }) => {
        await openExample(page, 'account-settings/vue-account-settings');
        const name = page.getByRole('textbox', { name: 'Name' });
        await name.fill('Somebody else');
        await page.getByRole('button', { name: 'Undo' }).press('Enter');

        await expect(name).toHaveValue('Ines Carvalho');
        await expect(page.getByLabel('Saved', { exact: true })).toHaveText('nothing yet');
    });
});

test.describe('ticket-shop/', { tag: '@engines' }, () => {
    test('a pass is chosen, counted and ordered', async ({ page }) => {
        await openExample(page, 'ticket-shop/vue-ticket-shop');
        const dialog = await openDialog(page, 'Choose Weekend', 'Your tickets');
        const count = dialog.getByRole('spinbutton', { name: 'How many' });

        await expect(dialog).toContainText('7 to 9 June 2030');
        await expect(dialog).toContainText('€64.00');
        expect(await runAxe(dialog)).toEqual([]);

        await count.fill('3');

        await expect(dialog).toContainText('€192.00');

        await count.press('Enter');

        await expect(dialog).toBeHidden();
        await expect(page.getByLabel('Ordered', { exact: true })).toHaveText(
            '3 × Weekend, €192.00'
        );
        await expect(page.getByRole('button', { name: 'Choose Weekend' })).toBeFocused();
    });

    for (const wrong of ['9', '-3', '1.5', '0', ''])
        test(`"${wrong}" tickets get an answer in words, and no order`, async ({ page }) => {
            await openExample(page, 'ticket-shop/vue-ticket-shop');
            const dialog = await openDialog(page, 'Choose Saturday', 'Your tickets');
            const count = dialog.getByRole('spinbutton', { name: 'How many' });
            await count.fill('2');

            await expect(dialog).toContainText('€64.00');

            await count.fill(wrong);
            await count.press('Enter');

            await expect(dialog.getByText('Write a number from 1 to 8.')).toBeVisible();
            await expect(count).toHaveAccessibleErrorMessage('Write a number from 1 to 8.');
            // The ticket keeps the last right sum.
            await expect(dialog).toContainText('€64.00');
            await expect(dialog).toBeVisible();
            await expect(page.getByLabel('Ordered', { exact: true })).toHaveText('nothing yet');

            await count.fill('8');

            await expect(dialog.getByText('Write a number from 1 to 8.')).toBeHidden();
            await expect(dialog).toContainText('€256.00');
        });

    test('"Cancel" orders nothing', async ({ page }) => {
        await openExample(page, 'ticket-shop/vue-ticket-shop');
        const dialog = await openDialog(page, 'Choose Friday', 'Your tickets');
        await dialog.getByRole('button', { name: 'Cancel' }).press('Enter');

        await expect(dialog).toBeHidden();
        await expect(page.getByLabel('Ordered', { exact: true })).toHaveText('nothing yet');
    });
});
