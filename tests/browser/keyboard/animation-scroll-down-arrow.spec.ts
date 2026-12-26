/** The chevrons as a link with the keyboard alone, and disabled. */
import { expect, openExample, test } from '../../support/browser/index';

const FOLDER = 'animation-scroll-down-arrow';

test(`${FOLDER}/${FOLDER}-default#hover`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/${FOLDER}-default`, { region: 'hover' });
    const link = stage.getByRole('link', { name: 'Scroll down' });
    const chevron = link.locator('div').first();
    await expect(chevron).toHaveCSS('animation-name', 'none');

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await expect(chevron).not.toHaveCSS('animation-name', 'none');

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#next-section$/);
});

test(`${FOLDER}/${FOLDER}-hero-default`, async ({ page }) => {
    await openExample(page, `${FOLDER}/${FOLDER}-hero-default`);
    await page.evaluate(() => {
        document.body.insertAdjacentHTML(
            'beforeend',
            '<div style="height: 3000px"></div><section id="next-section">Next</section>'
        );
    });
    const next = page.locator('#next-section');
    await expect(next).not.toBeInViewport();

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

    await expect(next).toBeInViewport();
});

test(`${FOLDER}/${FOLDER}-disabled-default`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/${FOLDER}-disabled-default`);
    const link = stage.getByRole('link', { name: 'Scroll down' });

    await page.keyboard.press('Tab');

    await expect(link).toBeVisible();
    await expect(link).not.toBeFocused();
});

test(`${FOLDER}/vue-link`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/vue-link`);
    const address = stage.getByLabel('Address');
    const off = stage.getByRole('link', { name: 'Not yet' });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'The story' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(address).toHaveText('/story#next');

    await page.keyboard.press('Tab');
    await expect(off).not.toBeFocused();
    await off.click({ force: true });
    await expect(address).toHaveText('/story#next');
});
