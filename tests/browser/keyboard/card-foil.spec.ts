/** The foil card with the keyboard alone: as one link, with a link inside, off, and chosen. */
import { expect, openExample, test } from '../../support/browser/index';

test('card-foil/card-foil-regular-default#link', async ({ page }) => {
    const stage = await openExample(page, 'card-foil/card-foil-regular-default', {
        region: 'link'
    });
    const card = stage.getByRole('link', { name: 'Two koi circling in a pond II Twin Koi' });
    const pose = () => card.evaluate((element) => getComputedStyle(element).transform);
    const atRest = await pose();

    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await expect.poll(pose).not.toBe(atRest);

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#lunar-moth$/);
});

test('card-foil/card-foil-regular-default#default', async ({ page }) => {
    const stage = await openExample(page, 'card-foil/card-foil-regular-default', {
        region: 'default'
    });

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-foil/ours-states#link-inside', async ({ page }) => {
    const stage = await openExample(page, 'card-foil/ours-states', { region: 'link-inside' });
    const card = stage.locator('.card-foil');
    const pose = () => card.evaluate((element) => getComputedStyle(element).transform);
    const atRest = await pose();

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Read its story' })).toBeFocused();
    await expect.poll(pose).not.toBe(atRest);

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
});

test('card-foil/ours-states#link-disabled', async ({ page }) => {
    const stage = await openExample(page, 'card-foil/ours-states', { region: 'link-disabled' });
    const address = page.url();

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
    await stage.locator('.card-foil').click({ force: true });
    expect(page.url()).toBe(address);
});

test('card-foil/vue-choose', async ({ page }) => {
    const stage = await openExample(page, 'card-foil/vue-choose');
    const cards = stage.locator('.card-foil');
    await expect(cards.first()).toContainClass('active');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');

    await expect(stage.locator('output')).toHaveText('Twin Koi');
    await expect(cards.nth(1)).toContainClass('active');
    await expect(cards.first()).not.toContainClass('active');
});

test('card-foil/card-foil-regular-default#link, with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const stage = await openExample(page, 'card-foil/card-foil-regular-default', {
        region: 'link'
    });
    const card = stage.locator('.card-foil');
    const pose = () => card.evaluate((element) => getComputedStyle(element).transform);
    const atRest = await pose();

    await page.keyboard.press('Tab');
    // At once, without a poll: only colours still take their time.
    expect(await pose()).not.toBe(atRest);
    expect(
        await card.evaluate((element) =>
            element
                .getAnimations({ subtree: true })
                .map((animation) => (animation as CSSTransition).transitionProperty)
                .filter((property) => !property.includes('color'))
        )
    ).toEqual([]);
});
