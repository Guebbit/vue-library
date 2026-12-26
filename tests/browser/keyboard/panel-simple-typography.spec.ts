/** The panel with the keyboard alone: one stop as a link, none as a block. */
import { expect, openExample, test } from '../../support/browser/index';

test('panel-simple-typography/vue-link#to', async ({ page }) => {
    const stage = await openExample(page, 'panel-simple-typography/vue-link', { region: 'to' });

    await page.keyboard.press('Tab');
    const link = stage.getByRole('link', { name: /A quiet week/ });
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await expect(link.getByRole('heading')).toHaveCSS('text-decoration-line', 'underline');

    await page.keyboard.press('Enter');
    await expect(stage.locator('output')).toHaveText('1');
});

test('panel-simple-typography/panel-simple-typography-article-default', async ({ page }) => {
    const stage = await openExample(
        page,
        'panel-simple-typography/panel-simple-typography-article-default'
    );

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});
