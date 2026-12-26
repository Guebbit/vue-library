/** The input and its textarea with the keyboard alone. */
import { expect, openExample, test } from '../../support/browser/index';

test('input/vue-types', async ({ page }) => {
    const stage = await openExample(page, 'input/vue-types');
    const box = (name: string) => stage.getByLabel(name, { exact: true });

    await page.keyboard.press('Tab');
    await expect(box('Destination')).toBeFocused();
    await page.keyboard.press('End');
    await page.keyboard.type(' 2');
    await expect(box('Held destination')).toHaveText('Azores 2');

    await page.keyboard.press('Tab');
    await expect(box('Guests')).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await expect(box('Held guests')).toHaveText('6');
    await box('Guests').fill('');
    await expect(box('Held guests')).toHaveText('null');

    // A date has several stops of its own, and not the same ones in each browser.
    await box('Arrival').fill('2027-04-01');
    await expect(box('Held arrival')).toHaveText('2027-04-01');

    await box('Without spaces').focus();
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.type(' Faro ');
    await expect(box('Held without spaces')).toHaveText('"Faro"');
    await expect(box('Without spaces')).toHaveValue(' Faro ');

    await page.keyboard.press('Tab');
    await expect(box('On leaving the box')).toBeFocused();
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.type('Porto');
    await expect(box('Held on leaving')).toHaveText('Faro');
    await page.keyboard.press('Tab');
    await expect(box('Held on leaving')).toHaveText('Porto');

    await expect(box('Note')).toBeFocused();
    await page.keyboard.type('Two');
    await page.keyboard.press('Enter');
    await page.keyboard.type('lines');
    await expect(box('Length of the note')).toHaveText('9');
});

test('input/vue-types#number keeps what is typed', async ({ page }) => {
    const stage = await openExample(page, 'input/vue-types', { region: 'number' });
    const box = stage.getByLabel('Guests', { exact: true });

    await box.fill('');
    await page.keyboard.type('1.50');
    await expect(box).toHaveValue('1.50');
    await expect(stage.locator('output')).toHaveText('1.5');
});

test('input/vue-types#number half a number is `null`, and stays in the box', async ({ page }) => {
    const stage = await openExample(page, 'input/vue-types', { region: 'number' });
    const box = stage.getByLabel('Guests', { exact: true });
    const held = stage.locator('output');

    await box.fill('');
    await page.keyboard.type('1');
    await expect(held).toHaveText('1');
    await page.keyboard.type('e');
    await expect(held).toHaveText('null');
    // The browser hides the text, but says that it is there.
    expect(await box.evaluate((input: HTMLInputElement) => input.validity.badInput)).toBe(true);

    await page.keyboard.type('1');
    await expect(held).toHaveText('10');
});

test('input/vue-buttons#password', async ({ page }) => {
    const stage = await openExample(page, 'input/vue-buttons', { region: 'password' });
    const box = stage.getByLabel('Password');

    await page.keyboard.press('Tab');
    await expect(box).toBeFocused();
    await expect(box).toHaveAttribute('type', 'password');
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Show' })).toBeFocused();
    await page.keyboard.press('Space');
    await expect(box).toHaveAttribute('type', 'text');
    await expect(box).toHaveValue('correct horse');
    await expect(stage.getByRole('button', { name: 'Hide' })).toBeFocused();
});

test('input/vue-buttons#clear', async ({ page }) => {
    const stage = await openExample(page, 'input/vue-buttons', { region: 'clear' });
    const box = stage.getByLabel('Search the trips');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Clear' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(box).toHaveValue('');
    await expect(box).toBeFocused();
    await expect(stage.getByRole('button')).toHaveCount(0);

    // The button comes back beside the box, which keeps the focus.
    await page.keyboard.type('Faro');
    await expect(stage.getByRole('button', { name: 'Clear' })).toBeVisible();
    await expect(box).toBeFocused();
    await expect(box).toHaveValue('Faro');
});

test('input/vue-buttons#stepper', async ({ page }) => {
    const stage = await openExample(page, 'input/vue-buttons', { region: 'stepper' });
    const box = stage.getByLabel('Tickets');
    const more = stage.getByRole('button', { name: 'One more' });

    await more.focus();
    for (let count = 3; count <= 9; count += 1) {
        await page.keyboard.press('Space');
        await expect(box).toHaveValue(String(count));
    }
    await expect(more).toBeDisabled();

    await stage.getByRole('button', { name: 'One less' }).press('Enter');
    await expect(box).toHaveValue('8');
    await expect(more).toBeEnabled();
});

test('input/input-states-default', async ({ page }) => {
    const stage = await openExample(page, 'input/input-states-default');
    const box = (name: string) => stage.getByRole('textbox', { name });

    await box('Workspace name').focus();
    await page.keyboard.press('End');
    await page.keyboard.type('-2');
    await expect(box('Workspace name')).toHaveValue('harbour-studio-2');

    await page.keyboard.press('Tab');
    await expect(box('Booking code')).toBeFocused();
    await page.keyboard.type('x');
    await expect(box('Booking code')).toHaveValue('LIS-48213');

    await page.keyboard.press('Tab');
    await expect(box('Plan')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(box('Invoice number')).not.toBeFocused();
    await expect(box('Invoice number')).toBeDisabled();
});
