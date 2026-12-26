/**
 * The components of `docs/guide/your-own.md` at work: what an app's own component hands on arrives.
 * Their types and their build are in `tests/package/entries.spec.ts`.
 */
import { runAxe } from '../support/browser/axe';
import { expect, test } from '../support/browser/index';
import { rootOf } from '../support/browser/stage';

/** The sample as the page's server knows it. */
const MODULE = '/tests/browser/page/own-samples.tsx';

type Samples = typeof import('./page/own-samples');

test('components of an app around ours @engines', async ({ page }) => {
    await page.evaluate(async (module) => ((await import(module)) as Samples).showApp(), MODULE);
    const save = page.getByRole('button', { name: 'Save' }).first();
    const name = page.getByRole('textbox', { name: 'Name' });

    // The app's look, the slot, and a yes/no nobody gave.
    await expect(save).toHaveClass(/button-tonal/);
    await expect(save.locator('svg')).toBeVisible();
    await expect(save).not.toHaveAttribute('aria-pressed');
    await expect(save).not.toHaveAttribute('aria-current');
    await expect(page.getByText('Dr', { exact: true })).toBeVisible();
    await expect(name).toHaveAccessibleDescription('As on your card');

    // The event arrives, the error reaches the field, and `$el` takes the focus.
    await save.click();
    await expect(name).toHaveAccessibleDescription(/Write a name/);
    await expect(page.getByRole('button', { name: 'Again' })).toBeFocused();

    // `v-model` through two components.
    await name.fill('Nora');
    await save.click();
    await expect(name).toHaveAccessibleDescription('As on your card');
    await page.getByRole('combobox', { name: 'Size' }).selectOption('Medium');
    await expect(page.getByRole('combobox', { name: 'Size' })).toHaveValue('m');

    // Out of a render function.
    await expect(page.getByRole('button', { name: 'Save', pressed: true })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Photos' }).getByRole('listitem')).toHaveCount(2);

    expect(await runAxe(rootOf(page))).toEqual([]);
});
