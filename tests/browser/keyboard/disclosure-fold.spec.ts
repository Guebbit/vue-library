/**
 * The folded sheet as a keyboard user has it, in all three engines: it opens and closes like
 * `UiDisclosure`, and Tab reaches what stands in an unfolded panel only.
 */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Whether a `<details>` is open. */
const isOpen = (sheet: Locator): Promise<boolean> =>
    sheet.evaluate((element) => (element as HTMLDetailsElement).open);

test.describe('disclosure-fold/ keys', { tag: '@engines' }, () => {
    test('Enter unfolds, Space folds, Escape does nothing, the focus stays', async ({ page }) => {
        await openExample(page, 'disclosure-fold/vue-open', { region: 'bound' });
        const title = page.locator('summary');
        const held = page.getByLabel('Open', { exact: true });
        await page.keyboard.press('Tab');

        await expect(title).toBeFocused();
        expect(await title.evaluate((element) => element.matches(':focus-visible'))).toBe(true);

        await page.keyboard.press('Enter');
        await expect(held).toHaveText('true');
        await page.keyboard.press('Escape');
        expect(await isOpen(page.locator('details'))).toBe(true);
        await page.keyboard.press('Space');
        await expect(held).toHaveText('false');
        await expect(title).toBeFocused();

        await page.keyboard.press('Tab');
        await expect(page.getByRole('button', { name: 'Open or close' })).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(held).toHaveText('true');
        expect(await isOpen(page.locator('details'))).toBe(true);
    });

    test('a pile keeps one open', async ({ page }) => {
        await openExample(page, 'disclosure-fold/disclosure-fold-pile-default', {
            region: 'questions'
        });
        const sheets = page.locator('details');
        expect(await isOpen(sheets.first())).toBe(true);

        await page.locator('summary').nth(1).press('Enter');

        await expect.poll(() => isOpen(sheets.first())).toBe(false);
        expect(await isOpen(sheets.nth(1))).toBe(true);
    });

    test('Tab reaches a link in an unfolded panel, and goes past a folded one', async ({
        page
    }) => {
        await openExample(page, 'disclosure-fold/disclosure-fold-basics-default', {
            region: 'two-panels'
        });
        const title = page.locator('summary');
        // Not by its role: a folded link has none.
        const link = page.locator('a', { hasText: 'Stop a week' });

        await title.focus();
        await page.keyboard.press('Tab');
        await expect(title).not.toBeFocused();
        expect(await link.evaluate((element) => element === document.activeElement)).toBe(false);

        await title.press('Enter');
        await expect(link).toBeVisible();
        // A link on paper that still unfolds is no Tab stop yet.
        await page.evaluate(() =>
            Promise.all(document.getAnimations().map(({ finished }) => finished))
        );
        await page.keyboard.press('Tab');
        await expect(link).toBeFocused();
    });

    test('Tab does not stop at a disabled one', async ({ page }) => {
        await openExample(page, 'disclosure-fold/ours-states', { region: 'disabled' });
        await page.keyboard.press('Tab');

        await expect(page.locator('summary')).not.toBeFocused();
    });
});
