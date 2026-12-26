/** The buttons of the panel with the keyboard alone; the panel itself is no stop. */
import { expect, openExample, test } from '../../support/browser/index';

test('panel-action/panel-action-side-actions-default#left', async ({ page }) => {
    const stage = await openExample(page, 'panel-action/panel-action-side-actions-default', {
        region: 'left'
    });

    for (const name of ['Lorem', 'Ipsum']) {
        await page.keyboard.press('Tab');
        const button = stage.getByRole('button', { name });
        await expect(button).toBeFocused();
        await expect(button).toHaveCSS('outline-style', 'solid');
    }
});

test('panel-action/panel-action-regular-default', async ({ page }) => {
    const stage = await openExample(page, 'panel-action/panel-action-regular-default');

    for (const name of ['Reserve', 'The route', 'Tickets', 'Opening hours']) {
        await page.keyboard.press('Tab');
        await expect(stage.getByRole('button', { name })).toBeFocused();
    }
});
