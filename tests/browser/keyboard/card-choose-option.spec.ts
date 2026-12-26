/** The card to choose from with the keyboard alone, and with the pointer anywhere on a row. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-choose-option/vue-values#one', async ({ page }) => {
    const stage = await openExample(page, 'card-choose-option/vue-values', { region: 'one' });
    const button = (name: string) => stage.getByRole('button', { name, exact: true });
    const held = stage.getByLabel('Delivery');

    await page.keyboard.press('Tab');
    await expect(button('Choose Standard')).toBeFocused();
    // css-ui draws the ring round the whole row.
    const ring = await button('Choose Standard').evaluate((element) => [
        getComputedStyle(element).outlineStyle,
        getComputedStyle(element, '::after').outlineStyle
    ]);
    expect(ring).toEqual(['none', 'solid']);

    await page.keyboard.press('Enter');
    await expect(held).toHaveText('standard');
    await expect(button('Choose Standard')).toHaveAttribute('aria-pressed', 'true');
    await expect(button('Choose Express')).toHaveAttribute('aria-pressed', 'false');

    await page.keyboard.press('Tab');
    await expect(button('Choose Express')).toBeFocused();

    // The option that cannot be chosen is passed over.
    await page.keyboard.press('Tab');
    await expect(button('Choose Pick up')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(held).toHaveText('pick-up');

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-choose-option/vue-values#one answers anywhere on a row', async ({ page }) => {
    const stage = await openExample(page, 'card-choose-option/vue-values', { region: 'one' });

    // By force: the button lies over the texts, and Playwright would wait for it to go away.
    await stage.getByText('Friday, free').click({ force: true });
    await expect(stage.getByLabel('Delivery')).toHaveText('standard');
    await stage.getByText('Not in your area').click({ force: true });
    await expect(stage.getByLabel('Delivery')).toHaveText('standard');
});

test('card-choose-option/vue-form', async ({ page }) => {
    const stage = await openExample(page, 'card-choose-option/vue-form');
    const sent = stage.getByLabel('Sent');
    const send = async () => {
        await stage.getByRole('button', { name: 'Send' }).press('Enter');
    };

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    // The link stands in the note, before the button of its row, and chooses nothing.
    await expect(stage.getByRole('link', { name: 'Which shops?' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#shops$/);
    await send();
    await expect(sent).toHaveText('delivery=standard');

    await stage.getByRole('button', { name: 'Choose Pick up' }).press('Space');
    await send();
    await expect(sent).toHaveText('delivery=pick-up');

    await stage.getByRole('button', { name: 'Start again' }).press('Enter');
    await expect(stage.getByRole('button', { name: 'Choose Standard' })).toHaveAttribute(
        'aria-pressed',
        'true'
    );
    await send();
    await expect(sent).toHaveText('delivery=standard');
});
