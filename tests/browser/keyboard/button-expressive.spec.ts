/** The expressive button with the keyboard alone. */
import { expect, openExample, test } from '../../support/browser/index';

test('button-expressive/button-expressive-showcase-default#solid', async ({ page }) => {
    const stage = await openExample(page, 'button-expressive/button-expressive-showcase-default', {
        region: 'solid'
    });
    const button = stage.getByRole('button', { name: 'Play' });
    const top = () => button.evaluate((root) => root.getBoundingClientRect().top);
    const atRest = await top();

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    // Engaged by the focus: it moves down.
    await expect.poll(top).toBeGreaterThan(atRest + 1);
});

test('button-expressive/vue-toggle', async ({ page }) => {
    const stage = await openExample(page, 'button-expressive/vue-toggle');

    for (const name of ['Follow', 'Lights']) {
        const toggle = stage.getByRole('button', { name });
        const output = stage.getByLabel(name).and(stage.locator('output'));

        await page.keyboard.press('Tab');
        await expect(toggle).toBeFocused();
        await expect(toggle).toHaveAttribute('aria-pressed', 'false');
        await page.keyboard.press('Space');
        await expect(toggle).toHaveAttribute('aria-pressed', 'true');
        await expect(output).toHaveText('true');
        await page.keyboard.press('Enter');
        await expect(output).toHaveText('false');
    }
});
