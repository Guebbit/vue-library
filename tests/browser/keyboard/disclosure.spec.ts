/**
 * The disclosure as a keyboard user has it, in all three engines: which keys open and close, where
 * the focus goes, and what a group does with its other rows.
 */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const press = async (page: Page, ...keys: string[]): Promise<void> => {
    for (const key of keys) await page.keyboard.press(key);
};

/** Whether a `<details>` is open. */
const isOpen = (row: Locator): Promise<boolean> =>
    row.evaluate((element) => (element as HTMLDetailsElement).open);

const summaryOf = (page: Page, text: string): Locator =>
    page.locator('summary').filter({ hasText: text });

test.describe('disclosure/ keys', { tag: '@engines' }, () => {
    test('Enter opens, Space closes, Escape does nothing, the focus stays', async ({ page }) => {
        await openExample(page, 'disclosure/vue-open', { region: 'bound' });
        const row = page.locator('details');
        const summary = page.locator('summary');
        const held = page.getByLabel('Open', { exact: true });
        await press(page, 'Tab');

        await expect(summary).toBeFocused();
        expect(await summary.evaluate((element) => element.matches(':focus-visible'))).toBe(true);

        await press(page, 'Enter');
        await expect(held).toHaveText('true');
        await press(page, 'Escape');
        expect(await isOpen(row)).toBe(true);
        await press(page, 'Space');
        await expect(held).toHaveText('false');
        expect(await isOpen(row)).toBe(false);
        await expect(summary).toBeFocused();

        await page.getByRole('button', { name: 'Open or close' }).press('Enter');
        await expect(held).toHaveText('true');
        expect(await isOpen(row)).toBe(true);
    });

    test('a group keeps one open and skips the disabled row', async ({ page }) => {
        await openExample(page, 'disclosure/vue-open', { region: 'group' });
        const held = page.getByLabel('Open days');
        const button = page.getByRole('button', { name: 'Show day 2' });
        await press(page, 'Tab');
        await expect(summaryOf(page, 'Day 1')).toBeFocused();
        await press(page, 'Tab');
        await expect(summaryOf(page, 'Day 2')).toBeFocused();

        await press(page, 'Enter');
        await expect(held).toHaveText('false, true, false');

        await press(page, 'Tab');
        await expect(button).toBeFocused();

        await summaryOf(page, 'Day 3').click({ force: true });
        expect(await isOpen(page.locator('details').last())).toBe(false);
        await expect(held).toHaveText('false, true, false');

        await summaryOf(page, 'Day 1').press('Enter');
        await expect(held).toHaveText('true, false, false');

        await button.press('Enter');
        await expect(held).toHaveText('false, true, false');
        expect(await isOpen(page.locator('details').first())).toBe(false);
    });

    test('with `multiple` two stay open, and Tab goes through the open one', async ({ page }) => {
        await openExample(page, 'disclosure/disclosure-groups-default', { region: 'questions' });
        await summaryOf(page, 'change the dates').press('Enter');

        expect(
            await page
                .locator('details')
                .evaluateAll((rows) => rows.map((row) => (row as HTMLDetailsElement).open))
        ).toEqual([true, true, false]);

        await press(page, 'Tab');
        await expect(summaryOf(page, 'children')).toBeFocused();
    });

    test('Tab goes into an open row and past a closed one', async ({ page }) => {
        await openExample(page, 'disclosure/disclosure-groups-default', { region: 'levels' });
        const boxes = page.getByRole('checkbox');
        await summaryOf(page, 'Price').focus();

        await press(page, 'Tab');
        await expect(boxes.first()).toBeFocused();
        await press(page, 'Tab', 'Tab');
        await expect(summaryOf(page, 'Distance')).toBeFocused();
        await press(page, 'Tab');
        expect(
            await page.evaluate(() => document.activeElement?.closest('.disclosure') ?? null)
        ).toBeNull();
    });
});
