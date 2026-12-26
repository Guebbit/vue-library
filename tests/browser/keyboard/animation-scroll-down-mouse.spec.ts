/** The mouse as a link with the keyboard alone, and disabled. */
import { expect, openExample, test } from '../../support/browser/index';

const FOLDER = 'animation-scroll-down-mouse';

test(`${FOLDER}/${FOLDER}-default#default`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/${FOLDER}-default`, { region: 'default' });
    const link = stage.getByRole('link', { name: 'Scroll down' });
    /** The dot is drawn by css-ui in the outline. */
    const motion = () =>
        link
            .locator('span')
            .evaluate((outline) =>
                [undefined, '::before', '::after'].map(
                    (part) => getComputedStyle(outline, part).animationName
                )
            );
    expect(new Set(await motion())).toEqual(new Set(['none']));

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    expect(new Set(await motion()).size).toBeGreaterThan(1);

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#default$/);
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

test(`${FOLDER}/${FOLDER}-default#disabled`, async ({ page }) => {
    const stage = await openExample(page, `${FOLDER}/${FOLDER}-default`, { region: 'disabled' });
    const link = stage.getByRole('link', { name: 'Scroll down' });

    await page.keyboard.press('Tab');

    await expect(link).toBeVisible();
    await expect(link).not.toBeFocused();
});
