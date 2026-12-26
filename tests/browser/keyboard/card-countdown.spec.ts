/** The countdown by keyboard: only the button of the app is a stop, and the end is told once. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-countdown/vue-finish', async ({ page }) => {
    await page.clock.install();
    const stage = await openExample(page, 'card-countdown/vue-finish');
    const status = stage.getByRole('status');
    const seconds = stage.locator('.timer').last();

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(seconds).toHaveText('10');

    await page.clock.runFor(4000);
    await expect(seconds).toHaveText('06');
    await expect(status).toHaveText('');

    await page.clock.runFor(6000);
    await expect(seconds).toHaveText('00');
    await expect(status).not.toHaveText('');

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});
