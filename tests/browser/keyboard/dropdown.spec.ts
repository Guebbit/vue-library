/**
 * The dropdown as a user has it, in all three engines: the arrow keys, where the focus goes, what a
 * choice closes, a list inside the list, and what is left when it is taken away while open.
 */
import type { Locator, Page } from '@playwright/test';
import { runAxe } from '../../support/browser/axe';
import { expect, openExample, test } from '../../support/browser/index';

/** Presses each key and says which element has the focus after it. */
const walk = async (page: Page, ...keys: string[]): Promise<string[]> => {
    const visited = [];
    for (const key of keys) {
        await page.keyboard.press(key);
        visited.push(await page.evaluate(() => document.activeElement?.textContent.trim() ?? ''));
    }
    return visited;
};

const named = (page: Page, name: string): Locator =>
    page.getByRole('button', { name, exact: true });

/** What the example prints after a label. */
const told = (page: Page, label: string): Locator => page.getByLabel(label, { exact: true });

/** The place of an open list, once it has arrived. */
const placeOf = async (list: Locator) => {
    await expect(list).toBeVisible();
    await list.evaluate(async (element) => {
        await Promise.all(element.getAnimations().map(({ finished }) => finished));
    });
    return list.boundingBox();
};

test.describe('dropdown/ keys', { tag: '@engines' }, () => {
    test('the arrows go in and stop at the ends; Escape comes back', async ({ page }) => {
        await openExample(page, 'dropdown/vue-open', { region: 'bound' });
        const button = named(page, 'Basket');
        const list = page.locator('.dropdown');
        await button.press('Enter');
        await expect(told(page, 'Open')).toHaveText('true');
        await expect(button).toBeFocused();

        // The two in the middle are disabled.
        expect(
            await walk(page, 'ArrowDown', 'ArrowDown', 'ArrowDown', 'Home', 'ArrowUp', 'End')
        ).toEqual([
            'Add one',
            'Add one and stay',
            'Add one and stay',
            'Add one',
            'Add one',
            'Add one and stay'
        ]);
        expect(await page.evaluate(() => window.scrollY)).toBe(0);

        await page.keyboard.press('Escape');
        await expect(list).toBeHidden();
        await expect(told(page, 'Open')).toHaveText('false');
        await expect(button).toBeFocused();
        expect(await button.evaluate((element) => element.matches(':focus-visible'))).toBe(true);

        // Closed, the arrows are the page's again.
        expect(await walk(page, 'ArrowDown')).toEqual(['Basket']);

        await button.press('Enter');
        await expect(list).toBeVisible();
        expect(await walk(page, 'ArrowUp')).toEqual(['Add one and stay']);
    });

    test('a choice closes, but for `keep-open`; a disabled one does nothing', async ({ page }) => {
        await openExample(page, 'dropdown/vue-open', { region: 'bound' });
        const button = named(page, 'Basket');
        const list = page.locator('.dropdown');
        const count = told(page, 'In the basket');

        await button.press('Enter');
        await named(page, 'Add one').press('Enter');
        await expect(count).toHaveText('1');
        await expect(list).toBeHidden();
        await expect(told(page, 'Open')).toHaveText('false');
        await expect(button).toBeFocused();

        await button.press('Enter');
        await named(page, 'Add one and stay').press('Enter');
        await page.getByText('Add a box').click({ force: true });
        await page.getByText('See the boxes').click({ force: true });
        await expect(count).toHaveText('2');
        await expect(list).toBeVisible();
    });

    test('Tab past the last entry closes it and goes on; back to the button does not', async ({
        page
    }) => {
        await openExample(page, 'dropdown/vue-open', { region: 'bound' });
        const button = named(page, 'Basket');
        const list = page.locator('.dropdown');
        await button.press('Enter');
        await expect(list).toBeVisible();

        expect(await walk(page, 'Tab', 'Shift+Tab')).toEqual(['Add one', 'Basket']);
        await expect(list).toBeVisible();

        expect(await walk(page, 'Tab', 'Tab', 'Tab')).toEqual([
            'Add one',
            'Add one and stay',
            'Open from the code'
        ]);
        await expect(list).toBeHidden();
        await expect(told(page, 'Open')).toHaveText('false');
        await expect(named(page, 'Open from the code')).toBeFocused();
    });

    test('opened by the model it stands where its button puts it', async ({ page }) => {
        await openExample(page, 'dropdown/vue-open', { region: 'bound' });
        const list = page.locator('.dropdown');
        await named(page, 'Basket').press('Enter');
        const byButton = await placeOf(list);
        await page.keyboard.press('Escape');
        await expect(list).toBeHidden();

        const code = named(page, 'Open from the code');
        await expect(code).toHaveAttribute('aria-expanded', 'false');
        await code.press('Enter');
        await expect(code).toHaveAttribute('aria-expanded', 'true');
        expect(await placeOf(list)).toEqual(byButton);
    });

    test('on and off stay open, one of two closes', async ({ page }) => {
        await openExample(page, 'dropdown/vue-open', { region: 'chosen' });
        const list = page.locator('.dropdown');
        await named(page, 'Show').press('Enter');

        await named(page, 'Weekends').press('Space');
        await expect(told(page, 'Shown')).toHaveText('day, weekends');
        await expect(named(page, 'Weekends')).toHaveAttribute('aria-pressed', 'true');
        await expect(list).toBeVisible();

        await named(page, 'One week').press('Space');
        await expect(told(page, 'Shown')).toHaveText('week, weekends');
        await expect(list).toBeHidden();
    });

    test('in a dialog one Escape closes the list, the next the dialog', async ({ page }) => {
        await openExample(page, 'dropdown/vue-open', { region: 'in-dialog' });
        await named(page, 'Your trip').press('Enter');
        await named(page, 'Change it').press('Enter');
        await expect(told(page, 'Open')).toHaveText('true, true');
        expect(await walk(page, 'ArrowDown', 'End', 'Home')).toEqual([
            'An earlier train',
            'Another seat',
            'An earlier train'
        ]);

        await page.keyboard.press('Escape');
        await expect(told(page, 'Open')).toHaveText('true, false');
        await expect(named(page, 'Change it')).toBeFocused();

        await page.keyboard.press('Escape');
        await expect(told(page, 'Open')).toHaveText('false, false');
        await expect(named(page, 'Your trip')).toBeFocused();
    });
});

test('dropdown/ @engines an arrow key right after the opening is not lost', async ({ page }) => {
    await openExample(page, 'dropdown/dropdown-basics-default', { region: 'more' });
    // In one go: the browser's `toggle` event comes later than a quick finger, or a busy page.
    const focused = await named(page, 'File').evaluate((button: HTMLElement) => {
        button.focus();
        button.click();
        button.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })
        );
        return document.activeElement?.textContent.trim();
    });

    expect(focused).toBe('Open');
});

test.describe('dropdown/ a list inside the list', { tag: '@engines' }, () => {
    test('opens by a press; Escape closes it alone; a choice closes both', async ({ page }) => {
        const stage = await openExample(page, 'dropdown/dropdown-basics-default', {
            region: 'more'
        });
        const button = named(page, 'File');
        const [outer, inner] = await page.locator('.dropdown').all();
        await button.press('Enter');
        expect(await walk(page, 'ArrowDown', 'ArrowDown')).toEqual(['Open', 'Send to']);

        await page.keyboard.press('Enter');
        await expect(inner).toBeVisible();
        await expect(named(page, 'Send to')).toBeFocused();
        expect(await walk(page, 'ArrowDown', 'ArrowDown')).toEqual(['Mail', 'Copy a link']);
        await placeOf(inner);
        expect(await runAxe(stage)).toEqual([]);

        await page.keyboard.press('Escape');
        await expect(inner).toBeHidden();
        await expect(outer).toBeVisible();
        await expect(named(page, 'Send to')).toBeFocused();
        expect(await walk(page, 'ArrowDown')).toEqual(['Move']);

        await page.keyboard.press('Escape');
        await expect(outer).toBeHidden();
        await expect(button).toBeFocused();

        await button.press('Enter');
        await named(page, 'Send to').press('Enter');
        await named(page, 'Mail').press('Enter');
        await expect(inner).toBeHidden();
        await expect(outer).toBeHidden();
        await expect(button).toBeFocused();
    });

    test('works by mouse', async ({ page }) => {
        await openExample(page, 'dropdown/dropdown-basics-default', { region: 'more' });
        const [outer, inner] = await page.locator('.dropdown').all();
        await named(page, 'File').click();
        await named(page, 'Send to').click();
        await expect(inner).toBeVisible();

        await named(page, 'Copy a link').click();
        await expect(inner).toBeHidden();
        await expect(outer).toBeHidden();
    });
});

test('dropdown/ the arrows go from group to group', { tag: '@engines' }, async ({ page }) => {
    const stage = await openExample(page, 'dropdown/dropdown-basics-default', {
        region: 'groups'
    });
    await named(page, 'Account').press('Enter');
    await placeOf(page.locator('.dropdown'));

    expect(await walk(page, 'ArrowDown', 'ArrowDown', 'ArrowDown', 'End')).toEqual([
        'Profile',
        'Payments2 new',
        'Weekends',
        'Sign out'
    ]);
    for (const name of ['Nadia Brandt', 'Show me'])
        await expect(page.getByRole('list', { name })).toBeVisible();
    expect(await runAxe(stage)).toEqual([]);
});

test('dropdown/ a link changes the page and closes', { tag: '@engines' }, async ({ page }) => {
    await openExample(page, 'dropdown/vue-link');
    const button = named(page, 'Menu');
    const list = page.getByRole('navigation', { name: 'Main' });
    await button.press('Enter');
    await expect(list).toBeVisible();
    expect(await walk(page, 'ArrowDown', 'ArrowDown')).toEqual(['Home', 'Orders']);
    await page.keyboard.press('Enter');

    await expect(told(page, 'Address')).toHaveText('/orders');
    await expect(list).toBeHidden();
    await button.press('Enter');
    await expect(page.getByRole('link', { name: 'Orders' })).toHaveAttribute(
        'aria-current',
        'page'
    );
});

test('dropdown/ left by keep-alive the focus is back', { tag: '@engines' }, async ({ page }) => {
    await openExample(page, 'dropdown/vue-removed', { region: 'keep-alive' });
    const button = named(page, 'Go to');
    await button.press('Enter');
    await named(page, 'Another view').press('Enter');

    await expect(page.locator('.dropdown')).toHaveCount(0);
    await expect(button).toBeFocused();
    await expect(told(page, 'Open')).toHaveText('false');

    // Its keys went with it, and come again.
    expect(await walk(page, 'ArrowDown')).toEqual(['Go to']);
    await named(page, 'Change the view').press('Enter');
    await expect(page.locator('.dropdown')).toBeHidden();
    await button.press('Enter');
    await expect(page.locator('.dropdown')).toBeVisible();
    expect(await walk(page, 'ArrowDown')).toEqual(['Another view']);
});
