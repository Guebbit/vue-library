/** The slashed card with the keyboard alone: its actions are the stops, the card is none. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-image-slash/card-image-slash-places-default#right', async ({ page }) => {
    const stage = await openExample(page, 'card-image-slash/card-image-slash-places-default', {
        region: 'right'
    });

    for (const name of ['Like', 'On the map', 'Share']) {
        await page.keyboard.press('Tab');
        const action = stage.getByRole('button', { name });
        await expect(action).toBeFocused();
        await expect(action).toHaveCSS('outline-style', 'solid');
    }

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});
