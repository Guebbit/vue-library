/**
 * The strips with the keyboard alone: a choice by the arrows, links and plain strips that open with
 * the focus, and a form. The pointer stays off the gallery: hover wins over the focus.
 */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** The titles of the strips whose caption can be read, when nothing moves any more. */
const openIn = async (gallery: Locator, expected: string[]): Promise<void> => {
    await expect
        .poll(() =>
            gallery.locator('.strips-item').evaluateAll((strips) =>
                strips
                    .filter((strip) => {
                        const caption = strip.querySelector('.strips-caption');
                        return caption && getComputedStyle(caption).visibility === 'visible';
                    })
                    .map((strip) => strip.querySelector('.strips-title')?.textContent)
            )
        )
        .toEqual(expected);
};

for (const reducedMotion of ['no-preference', 'reduce'] as const)
    test(`panel-strips/vue-choice: one stop, and the arrows choose, motion: ${reducedMotion} @engines`, async ({
        page
    }) => {
        await page.emulateMedia({ reducedMotion });
        const stage = await openExample(page, 'panel-strips/vue-choice');
        const gallery = stage.getByRole('radiogroup', { name: 'Your stay' });
        const held = stage.getByLabel('Nights', { exact: true });
        await openIn(gallery, ['Two nights']);

        await page.keyboard.press('Tab');
        await expect(gallery.getByRole('radio', { name: /^Two nights/ })).toBeFocused();

        await page.keyboard.press('ArrowRight');
        await expect(held).toHaveText('3');
        await openIn(gallery, ['Three nights']);

        await page.keyboard.press('ArrowLeft');
        await page.keyboard.press('ArrowLeft');
        await expect(held).toHaveText('1');
        await openIn(gallery, ['One night']);

        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
    });

test('panel-strips/vue-choice: a click on a strip chooses it @engines', async ({ page }) => {
    const stage = await openExample(page, 'panel-strips/vue-choice');

    await stage.getByText('Three nights').click();
    await expect(stage.getByLabel('Nights', { exact: true })).toHaveText('3');
    await openIn(stage.locator('.panel-strips'), ['Three nights']);
});

test('panel-strips/panel-strips-regular-default#links: each link opens with the focus @engines', async ({
    page
}) => {
    const stage = await openExample(page, 'panel-strips/panel-strips-regular-default', {
        region: 'links'
    });
    const gallery = stage.getByRole('navigation', { name: 'The day at the lake' });
    await openIn(gallery, ['Dusk']);

    for (const title of ['First light', 'Midday', 'Golden hour', 'Dusk', 'Night']) {
        await page.keyboard.press('Tab');
        await expect(gallery.getByRole('link', { name: new RegExp(`^${title}`) })).toBeFocused();
        await openIn(gallery, [title]);
    }
});

test('panel-strips/ours-plain#plain: each strip with a caption is a stop and opens @engines', async ({
    page
}) => {
    const stage = await openExample(page, 'panel-strips/ours-plain', { region: 'plain' });
    const gallery = stage.getByRole('group', { name: 'Rooms' });
    await openIn(gallery, []);

    for (const title of ['Lake room', 'Garden room', 'Attic']) {
        await page.keyboard.press('Tab');
        await expect(stage.locator('.strips-item:focus .strips-title')).toHaveText(title);
        await openIn(gallery, [title]);
    }
});

test('panel-strips/ours-plain#disabled: no stop, and a click chooses nothing @engines', async ({
    page
}) => {
    const stage = await openExample(page, 'panel-strips/ours-plain', { region: 'disabled' });

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);

    await stage.getByText('Lake room').click({ force: true });
    await expect(stage.getByRole('radio', { name: /^Attic/ })).toBeChecked();
});

test('panel-strips/vue-form#form: empty is not sent, then sent, then reset @engines', async ({
    page
}) => {
    const stage = await openExample(page, 'panel-strips/vue-form', { region: 'form' });
    const held = stage.getByLabel('Held');
    const sent = stage.getByLabel('Sent');
    const spring = stage.getByRole('radio', { name: /^Spring/ });

    await stage.getByRole('button', { name: 'Book' }).focus();
    await page.keyboard.press('Enter');
    await expect(spring).toBeFocused();
    await expect(sent).toHaveText('nothing yet');

    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowRight');
    await expect(held).toHaveText('summer');
    await page.keyboard.press('Enter');
    await expect(sent).toHaveText('season=summer');

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button', { name: 'Start again' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(held).toHaveText('none');
    await expect(stage.locator('input:checked')).toHaveCount(0);
});

test('panel-strips/vue-form#field: the error goes with the first choice @engines', async ({
    page
}) => {
    const stage = await openExample(page, 'panel-strips/vue-form', { region: 'field' });
    const gallery = stage.getByRole('radiogroup', { name: 'When do you come?' });
    await expect(gallery).toHaveAttribute('aria-invalid', 'true');
    await expect(gallery).toHaveAccessibleDescription(/You can change it until May\./);

    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(gallery).not.toHaveAttribute('aria-invalid');
    await openIn(gallery, ['Spring']);
});
