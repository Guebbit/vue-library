/**
 * The envelope as a user has it, in all three engines: it opens, holds the focus, gives it back, and
 * leaves the page while its letter is out. Then with other overlays in the letter.
 */
import type { Locator, Page } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

const openerOf = (page: Page): Locator => page.locator('.dialog-envelope-opener');

/** Waits until letter, folds and flight are at rest. */
const settle = (page: Page): Promise<unknown> =>
    page.evaluate(() =>
        Promise.allSettled(document.getAnimations().map(({ finished }) => finished))
    );

/** Whether the focus is in the dialog. */
const isFocusInside = (page: Page): Promise<boolean> =>
    page.evaluate(() => document.activeElement?.closest('dialog') !== null);

test.describe('dialog-envelope/ keys and mouse', { tag: '@engines' }, () => {
    test('Enter opens it, Tab stays in, Escape goes back', async ({ page }) => {
        await openExample(page, 'dialog-envelope/vue-open', { region: 'bound' });
        const opener = openerOf(page);
        const dialog = page.locator('dialog');
        const held = page.getByLabel('Letter');
        await page.keyboard.press('Tab');
        await expect(opener).toBeFocused();
        expect(await opener.evaluate((element) => element.matches(':focus-visible'))).toBe(true);

        await page.keyboard.press('Enter');
        await expect(held).toHaveText('open');
        expect(await dialog.evaluate((element) => element.matches(':modal'))).toBe(true);
        expect(await isFocusInside(page)).toBe(true);
        await expect(opener).toHaveCSS('opacity', '0');

        for (const name of ['Not this time', 'I will be there']) {
            await page.keyboard.press('Tab');
            await expect(page.getByRole('button', { name })).toBeFocused();
        }

        await page.keyboard.press('Escape');
        await expect(held).toHaveText('closed');
        await expect(opener).toBeFocused();
        await expect(opener).toHaveCSS('opacity', '1');

        await opener.press('Enter');
        await page.getByRole('button', { name: 'I will be there' }).press('Enter');
        await expect(held).toHaveText('closed, yes');
        await expect(opener).toBeFocused();
    });

    test('a click on the envelope keeps it, one above it closes it', async ({ page }) => {
        await openExample(page, 'dialog-envelope/vue-open', { region: 'bound' });
        const dialog = page.locator('dialog');
        await openerOf(page).click();
        await expect(dialog).toBeVisible();
        await settle(page);
        const { x, y, width, height } = (await dialog.boundingBox())!;

        await page.mouse.click(x + width / 2, y + height - 8);
        await page.mouse.click(x + 3, y + height - 40);
        await expect(dialog).toBeVisible();

        await page.mouse.click(x + width / 2, y / 2);
        await expect(dialog).toBeHidden();
    });

    test('opened by another button the focus goes back there', async ({ page }) => {
        await openExample(page, 'dialog-envelope/vue-open', { region: 'again' });
        const button = page.getByRole('button', { name: 'Read it again' });
        await button.press('Enter');
        await expect(page.getByLabel('Letter')).toHaveText('open');
        await expect(openerOf(page)).toHaveCSS('opacity', '0');

        await page.keyboard.press('Escape');
        await expect(page.getByLabel('Letter')).toHaveText('closed');
        await expect(button).toBeFocused();
    });

    test('Enter in a field sends the letter, and never presses the cross', async ({ page }) => {
        const stage = await openExample(page, 'dialog-envelope/dialog-envelope-basics-default', {
            region: 'newsletter'
        });
        const dialog = page.locator('dialog');
        const field = page.getByRole('textbox', { name: 'Email' });
        await openerOf(page).press('Enter');
        await expect(field).toBeFocused();
        await settle(page);
        expect(await runAxe(stage)).toEqual([]);

        await page.keyboard.press('Enter');
        await expect(dialog).toBeVisible();
        await field.fill('ada@example.com');
        await field.press('Enter');
        await expect(dialog).toBeHidden();

        // Closed, it has no role: found by its tag.
        await page.locator('input').evaluate((element) => {
            (element as HTMLInputElement).value = '';
        });
        await openerOf(page).press('Enter');
        await expect(dialog).toBeVisible();
        await page.getByRole('button', { name: 'Close' }).press('Enter');
        await expect(dialog).toBeHidden();
    });

    test('a disabled one is no Tab stop and opens nothing', async ({ page }) => {
        await openExample(page, 'dialog-envelope/ours-openers', { region: 'disabled' });
        await page.keyboard.press('Tab');
        await expect(openerOf(page)).not.toBeFocused();
        await expect(openerOf(page)).toBeDisabled();
    });
});

test(
    'dialog-envelope/ four at once: Escape closes from the inside out',
    { tag: '@engines' },
    async ({ page }) => {
        const stage = await openExample(page, 'dialog-envelope/vue-together');
        const held = page.getByLabel('What is open');
        const trails = page.getByRole('button', { name: 'Choose a trail' });
        await openerOf(page).press('Enter');
        await expect(held).toHaveText('open, closed, closed, closed');
        await page.locator('summary').press('Enter');
        await expect(held).toHaveText('open, open, closed, closed');
        await trails.press('Enter');
        await expect(held).toHaveText('open, open, open, closed');
        await page.keyboard.press('ArrowUp');
        const entry = page.getByRole('button', { name: 'Three lakes' });
        await expect(entry).toBeFocused();
        await expect(held).toHaveText('open, open, open, open');
        await expect(entry).toHaveAccessibleDescription('Bring a towel');

        await settle(page);
        expect(await runAxe(stage)).toEqual([]);

        await page.keyboard.press('Escape');
        await expect(held).toHaveText('open, open, open, closed');
        await expect(entry).toBeFocused();

        await page.keyboard.press('Escape');
        await expect(held).toHaveText('open, open, closed, closed');
        await expect(trails).toBeFocused();

        // The sheet is no overlay: it stays as it was.
        await page.keyboard.press('Escape');
        await expect(held).toHaveText('closed, open, closed, closed');
        await expect(openerOf(page)).toBeFocused();
    }
);
