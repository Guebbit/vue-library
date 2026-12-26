/**
 * The four input selects as a user has them: which keys open, choose and close, where the focus
 * goes, what a form asks for and sends, and what a choice made before the page's script becomes.
 * The browser does most of it, so only a browser can prove it.
 */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';
import { type SamplesServer, startSamplesServer } from '../../support/browser/samples-server';

/** Presses keys, one after the other. */
const press = async (page: Page, ...keys: string[]): Promise<void> => {
    for (const key of keys) await page.keyboard.press(key);
};

/** Tabs until an element has the focus. Firefox stops at a list that scrolls, the others do not. */
const tabTo = async (page: Page, element: Locator): Promise<void> => {
    for (let stop = 0; stop < 10; stop += 1) {
        await page.keyboard.press('Tab');
        if (await element.evaluate((node) => node === document.activeElement)) return;
    }
    await expect(element).toBeFocused();
};

test.describe('input-select/ a native select', () => {
    test('Tab reaches it, a letter chooses, and the empty entry gives null', async ({ page }) => {
        await openExample(page, 'input-select/vue-values', { region: 'select' });
        const select = page.getByRole('combobox', { name: 'Country' });
        const held = page.getByLabel('Country held');
        await press(page, 'Tab');

        await expect(select).toBeFocused();
        await expect(held).toHaveText('null');

        await press(page, 'n');

        await expect(held).toHaveText('no');

        // By hand no more: at an arrow Firefox chooses, and the others open their own list.
        await select.selectOption('');

        await expect(held).toHaveText('null');
        await expect(select).toHaveValue('');
    });

    test('a number comes back as a number', async ({ page }) => {
        await openExample(page, 'input-select/vue-values', { region: 'numbers' });
        await page.getByRole('combobox').selectOption({ index: 0 });

        await expect(page.getByLabel('Room held')).toHaveText('1, a number');
    });
});

/** Opens the list of one of the two forms with the keyboard. */
const openList = async (page: Page, region: string) => {
    const stage = await openExample(page, 'input-select/vue-list', { region });
    const toggle = stage.locator('.input-select-toggle');
    const filter = page.getByRole('searchbox', { name: 'Filter' });
    await press(page, 'Tab');
    await expect(toggle).toBeFocused();
    await expect(filter).toBeHidden();
    await press(page, 'Enter');
    await expect(filter).toBeVisible();
    return { toggle, filter, held: page.getByLabel('Stops held') };
};

for (const [region, form] of [
    ['filter', 'details'],
    ['popover', 'popover']
] as const)
    test.describe(`input-select/ a list as ${form}`, () => {
        test('Enter opens it, the filter hides rows, Space ticks, one Esc closes', async ({
            page
        }) => {
            const { toggle, filter, held } = await openList(page, region);
            await tabTo(page, filter);
            await page.keyboard.type('zur');

            await expect(page.getByRole('checkbox')).toHaveCount(1);
            await expect(page.getByText('By the sea')).toBeHidden();
            await expect(page.getByText('Inland')).toBeVisible();

            await tabTo(page, page.getByRole('checkbox', { name: 'Zürich' }));
            await press(page, 'Space');

            await expect(held).toHaveText('zurich');

            await press(page, 'Shift+Tab');
            await expect(filter).toBeFocused();
            await press(page, 'Enter');
            await expect(filter).toBeVisible();
            await press(page, 'Escape');

            await expect(filter).toBeHidden();
            await expect(toggle).toBeFocused();
            await expect(toggle).toHaveAccessibleDescription('Zürich');

            // It opens again with all rows.
            await press(page, 'Space');

            await expect(page.getByRole('checkbox')).toHaveCount(5);
        });

        test('Enter on a row closes it, with the focus on the box', async ({ page }) => {
            const { toggle, filter, held } = await openList(page, region);
            await tabTo(page, page.getByRole('checkbox', { name: 'Málaga' }));
            await press(page, 'Space', 'Enter');

            await expect(filter).toBeHidden();
            await expect(toggle).toBeFocused();
            await expect(held).toHaveText('malaga');
        });

        test('Tab out and a press outside close it, and leave the focus alone', async ({
            page
        }) => {
            const { filter } = await openList(page, region);
            await page.evaluate(() => {
                const after = document.createElement('button');
                after.textContent = 'After';
                // Beside the list, which lies over what follows it.
                after.style.cssText = 'position: fixed; inset: 0 0 auto auto';
                document.body.append(after);
            });
            const after = page.getByRole('button', { name: 'After' });
            await tabTo(page, page.getByRole('checkbox', { name: 'Zürich' }));
            await press(page, 'Tab');

            await expect(filter).toBeHidden();
            await expect(after).toBeFocused();

            await page.locator('.input-select-toggle').click();
            await expect(filter).toBeVisible();
            await after.click();

            await expect(filter).toBeHidden();
        });

        test('in a dialog the first Esc closes the list, the second the dialog', async ({
            page
        }) => {
            await openExample(page, 'input-select/vue-list', { region: 'dialog' });
            await page.getByRole('button', { name: 'Plan a trip' }).press('Enter');
            const dialog = page.getByRole('dialog', { name: 'Trip' });
            const toggle = dialog
                .locator('.input-select-toggle')
                .filter({ hasText: form === 'details' ? 'Stops' : 'Way back' });
            await toggle.press('Enter');
            const filter = dialog.getByRole('searchbox');
            await expect(filter).toBeVisible();
            await tabTo(page, filter);
            await page.keyboard.type('por');
            await press(page, 'Escape');

            await expect(filter).toBeHidden();
            await expect(toggle).toBeFocused();
            await expect(dialog).toBeVisible();

            await press(page, 'Escape');

            await expect(dialog).toBeHidden();
        });
    });

test.describe('input-select/ a list', () => {
    test('of one: an arrow chooses and stays, Enter closes, the pointer closes', async ({
        page
    }) => {
        const stage = await openExample(page, 'input-select/vue-values', { region: 'one' });
        const toggle = stage.locator('.input-select-toggle');
        const held = page.getByLabel('Seat held');
        const aisle = page.getByRole('radio', { name: 'Aisle' });
        await press(page, 'Tab', 'Enter');
        await tabTo(page, page.getByRole('radio', { name: 'Window' }));
        await press(page, 'ArrowDown');

        await expect(held).toHaveText('aisle');
        await expect(aisle).toBeVisible();

        await press(page, 'Enter');

        await expect(aisle).toBeHidden();
        await expect(toggle).toBeFocused();

        await toggle.click();
        await page.locator('label').filter({ hasText: 'No wish' }).click();

        await expect(held).toHaveText('any');
        await expect(aisle).toBeHidden();
        await expect(toggle).toBeFocused();
    });

    test('a press on its cross unticks, and the box opens anywhere', async ({ page }) => {
        const stage = await openExample(page, 'input-select/vue-values', { region: 'list' });
        await stage.locator('.input-select-remove:visible').click();

        await expect(page.getByLabel('Countries held')).toHaveText('none');

        const box = stage.locator('.input-select');
        const { height } = (await box.boundingBox()) ?? { height: 0 };
        await box.click({ position: { x: 6, y: height / 2 } });

        await expect(page.getByRole('checkbox', { name: 'Italy' })).toBeVisible();
    });

    test('of 30 shows its tags, counts them, and takes one away', async ({ page }) => {
        const stage = await openExample(page, 'input-select/vue-list', { region: 'long' });
        const tags = stage.locator('.input-select').first().locator('.input-select-tag');

        await expect(tags).toHaveText(['Day 3', 'Day 27']);
        await expect(stage.getByText('2 days chosen')).toBeVisible();

        await tags.last().locator('.input-select-remove').click();

        await expect(tags).toHaveText(['Day 3']);
        await expect(stage.getByText('1 days chosen')).toBeVisible();
    });

    test('opened by code, closed by the user', async ({ page }) => {
        await openExample(page, 'input-select/vue-list', { region: 'open' });
        const isOpen = page.getByLabel('Is open');
        await press(page, 'Tab', 'Enter');

        await expect(isOpen).toHaveText('true');
        await expect(page.getByRole('radio', { name: 'Aisle' })).toBeVisible();

        await press(page, 'Escape');

        await expect(isOpen).toHaveText('false');
        await expect(page.getByRole('radio', { name: 'Aisle' })).toBeHidden();
    });

    test('disabled: no key and no press reaches it', async ({ page }) => {
        const stage = await openExample(page, 'input-select/ours-states', { region: 'disabled' });
        await press(page, 'Tab');

        await expect(stage.locator('.input-select-toggle')).not.toBeFocused();

        await stage.locator('.input-select').click({ force: true });

        await expect(stage.locator('details')).not.toHaveAttribute('open');
    });
});

/** The box, its tag, its toggle, and a box of the list. */
const openChosen = async (page: Page, popover: boolean) => {
    await page.evaluate(
        async ([module, isPopover]) => {
            const { showList } = (await import(module)) as typeof import('../page/choice-samples');
            await showList(isPopover);
        },
        ['/tests/browser/page/choice-samples.tsx', popover] as const
    );
    return {
        tag: page.locator('.input-select-tag:visible').first(),
        toggle: page.locator('.input-select-toggle'),
        row: page.getByRole('checkbox', { name: 'Size 3' }),
        isOpen: page.getByLabel('Is open'),
        held: page.getByLabel('Held')
    };
};

for (const popover of [false, true])
    test.describe(`input-select/ a press on a chosen word, ${popover ? 'popover' : 'details'}`, () => {
        test('opens the list, and the second press closes it', async ({ page }) => {
            const { tag, toggle, row, isOpen } = await openChosen(page, popover);
            for (const [press, isNow] of [
                [1, true],
                [2, false],
                [3, true]
            ] as const) {
                await tag.click({ position: { x: 4, y: 4 } });

                await expect(row, `press ${press}`).toBeVisible({ visible: isNow });
                await expect(isOpen).toHaveText(String(isNow));
                await expect(toggle).toBeFocused();
            }
        });

        test('the cross only takes the word away', async ({ page }) => {
            const { tag, row, held, isOpen } = await openChosen(page, popover);
            await tag.locator('.input-select-remove').click();

            await expect(held).toHaveText('2');
            await expect(isOpen).toHaveText('false');
            expect(await row.isVisible()).toBe(false);
        });

        test.describe('with a finger', () => {
            test.use({ hasTouch: true });

            test('does the same', async ({ page }) => {
                const { tag, toggle, row } = await openChosen(page, popover);
                await tag.tap({ position: { x: 4, y: 4 } });

                await expect(row).toBeVisible();
                await expect(toggle).toBeFocused();

                await tag.tap({ position: { x: 4, y: 4 } });

                await expect(row).toBeHidden();
            });
        });
    });

test.describe('input-select/ tags', () => {
    test('Enter adds, a present text stays, Backspace takes the last, a cross its own', async ({
        page
    }) => {
        await openExample(page, 'input-select/vue-values', { region: 'tags' });
        const text = page.getByRole('textbox', { name: 'Add a guest' });
        const held = page.getByLabel('Guests held');
        await press(page, 'Tab');
        for (const name of ['Ada', ' Kofi ', 'Nora']) {
            await page.keyboard.type(name);
            await press(page, 'Enter');
        }

        await expect(held).toHaveText('Ada, Kofi, Nora');
        await expect(text).toHaveValue('');

        await page.keyboard.type('Ada');
        await press(page, 'Enter');

        await expect(text).toHaveValue('Ada');
        await expect(held).toHaveText('Ada, Kofi, Nora');

        await press(page, 'Backspace', 'Backspace', 'Backspace', 'Backspace');

        await expect(held).toHaveText('Ada, Kofi');

        const cross = (name: string) => page.getByRole('button', { name: `Remove ${name}` });
        await cross('Ada').press('Enter');

        await expect(held).toHaveText('Kofi');
        await expect(cross('Kofi')).toBeFocused();

        await press(page, 'Space');

        await expect(held).toHaveText('none');
        await expect(text).toBeFocused();
    });
});

test.describe('input-select/ chips', () => {
    test('several: each is a stop, Space presses', async ({ page }) => {
        await openExample(page, 'input-select/vue-values', { region: 'chips' });
        await press(page, 'Tab', 'Space', 'Tab', 'Tab', 'Space');

        await expect(page.getByLabel('Topics held')).toHaveText('offers');
    });

    test('one: a single stop, the arrows choose', async ({ page }) => {
        await openExample(page, 'input-select/vue-values', { region: 'chips-one' });
        await press(page, 'Tab', 'ArrowRight');

        await expect(page.getByLabel('Place held')).toHaveText('any');
        await expect(page.getByRole('radio', { name: 'No wish' })).toBeFocused();
    });
});

/** What the form holds at first. */
const FIRST_HELD = '[ "it", null, "bike", "Nora", "breakfast" ]';

/** The held values, without the line breaks. */
const heldIn = async (page: Page): Promise<string> => {
    const text = await page.getByLabel('Held').innerText();
    return text.replaceAll(/\s+/g, ' ');
};

test.describe('input-select/ in a form', () => {
    test('a closed list that needs an answer opens and takes the focus', async ({ page }) => {
        const stage = await openExample(page, 'input-select/vue-form', { region: 'booking' });
        const seat = page.getByRole('radio', { name: 'Window' });

        // Asked by script it opens and closes before anybody sees it.
        const isValid = await stage
            .locator('form')
            .evaluate((form) => (form as HTMLFormElement).checkValidity());

        expect(isValid).toBe(false);
        await expect(seat).toBeHidden();

        await page.getByRole('button', { name: 'Book' }).press('Enter');

        await expect(seat).toBeVisible();
        await expect(seat).toBeFocused();
        await expect(page.getByLabel('Sent')).toHaveText('nothing yet');

        await press(page, 'Space', 'Enter');

        await expect(seat).toBeHidden();

        await page.getByRole('button', { name: 'Book' }).press('Enter');

        await expect(page.getByLabel('Sent')).toHaveText(
            'country=it, seat=window, wish=bike, guest=Nora, topic=breakfast'
        );
    });

    test('tags: an empty required box stops the form, and Enter never sends it', async ({
        page
    }) => {
        await openExample(page, 'input-select/vue-form', { region: 'booking' });
        const text = page.getByRole('textbox', { name: 'Add a guest' });
        const sent = page.getByLabel('Sent');
        await page.locator('.input-select-toggle').first().press('Enter');
        await page.locator('label').filter({ hasText: 'Aisle' }).click();
        await text.press('Backspace');
        await page.getByRole('button', { name: 'Book' }).press('Enter');

        await expect(text).toBeFocused();
        await expect(sent).toHaveText('nothing yet');

        await page.keyboard.type('Kofi');
        await press(page, 'Enter');

        await expect(sent).toHaveText('nothing yet');

        await page.getByRole('button', { name: 'Book' }).press('Enter');

        await expect(sent).toHaveText(
            'country=it, seat=aisle, wish=bike, guest=Kofi, topic=breakfast'
        );
    });

    test('a reset brings values, ticks and tags back', async ({ page }) => {
        const stage = await openExample(page, 'input-select/vue-form', { region: 'booking' });
        const again = page.getByRole('button', { name: 'Start again' });
        for (let round = 0; round < 2; round += 1) {
            await page.getByRole('combobox', { name: 'Country' }).selectOption('pt');
            await stage.locator('.input-select-toggle').first().click();
            await page.locator('label').filter({ hasText: 'Aisle' }).click();
            await stage.locator('.input-select-remove:visible').first().click();
            await page.getByRole('textbox', { name: 'Add a guest' }).press('Backspace');
            await stage.locator('.input-select-chip').filter({ hasText: 'Bicycle' }).click();

            await expect
                .poll(() => heldIn(page))
                .toBe('[ "pt", "aisle", "", "", "breakfast+bike" ]');

            await again.press('Enter');

            await expect.poll(() => heldIn(page)).toBe(FIRST_HELD);
            await expect(page.getByRole('combobox', { name: 'Country' })).toHaveValue('it');
            await expect(
                stage
                    .locator('.input-select-chip input')
                    .evaluateAll((chips) => chips.map((chip) => (chip as HTMLInputElement).checked))
            ).resolves.toEqual([true, false, false]);
        }
    });

    for (const [state, isSent] of [
        ['readonly', true],
        ['loading', true],
        ['disabled', false]
    ] as const)
        test(`nothing changes a ${state} one`, async ({ page }) => {
            await openExample(page, 'input-select/vue-form', { region: 'fixed' });
            const place = page.getByRole('group', { name: state, exact: true });
            const select = place.getByRole('combobox');

            await expect(place.locator('.input-select-remove')).toHaveCount(
                state === 'disabled' ? 1 : 0
            );
            await expect(select.locator('option[disabled]')).toHaveCount(isSent ? 2 : 0);

            if (isSent) {
                await place.locator('.input-select-toggle').first().press('Enter');
                await place.locator('label').filter({ hasText: 'Aisle' }).click();
                await expect(place.getByRole('radio', { name: 'Window' })).toBeChecked();
                await press(page, 'Escape');
                await place.locator('.input-select-toggle').last().press('Enter');
                await place.getByRole('checkbox', { name: 'Bicycle' }).press('Space');
                await expect(place.getByRole('checkbox', { name: 'Bicycle' })).toBeChecked();
                await press(page, 'Escape');
                await place.getByRole('textbox').press('Backspace');
            }
            await page.getByRole('button', { name: 'Send' }).press('Enter');
            const text = await page.getByLabel('Sent').innerText();

            expect(text.split(', ').filter((pair) => pair.startsWith(state))).toEqual(
                isSent
                    ? [
                          `${state}-country=no`,
                          `${state}-seat=window`,
                          `${state}-wish=bike`,
                          `${state}-guest=Nora`
                      ]
                    : []
            );
        });
});

test.describe('input-select/ in a Field', () => {
    test('the box is named by both, and says what is chosen, the hint and the error', async ({
        page
    }) => {
        const stage = await openExample(page, 'input-select/vue-field');
        const toggles = stage.locator('.input-select-toggle');

        await expect(toggles.first()).toHaveAccessibleName('Countries Choose some');
        await expect(toggles.first()).toHaveAccessibleDescription(
            /^Italy\s+Norway\s+Those you have seen\.$/
        );
        await expect(toggles.last()).toHaveAccessibleDescription(
            /We try to keep it\.\s+Choose one of the two\./
        );

        await toggles.last().press('Enter');

        await expect(page.getByRole('radiogroup', { name: 'Seat' })).toHaveAttribute(
            'aria-invalid',
            'true'
        );
        const ids = await page.evaluate(() =>
            [...document.querySelectorAll('[id]')].map(({ id }) => id)
        );
        expect(new Set(ids).size).toBe(ids.length);
    });
});

/** The samples as the page's server knows them. */
const MODULE = '/tests/browser/page/select-samples.tsx';

/** What the module gives. */
type Samples = typeof import('../page/select-samples');

test.describe('input-select/ from a server', () => {
    /** Renders the samples in Node, as a server does. */
    let server: SamplesServer;

    test.beforeAll(async () => {
        server = await startSamplesServer();
    });

    test.afterAll(async () => {
        await server.close();
    });

    /** Puts the html on the page, lets a user act on it, then runs the script. */
    const wake = async (
        page: Page,
        before: () => Promise<void> = async () => {}
    ): Promise<void> => {
        const { selectsHtml } = (await server.ssrLoadModule(MODULE)) as Samples;
        await page.evaluate(
            async ([module, html]) => {
                const { placeSelects } = (await import(module)) as Samples;
                placeSelects(html);
            },
            [MODULE, await selectsHtml()] as const
        );
        await before();
        await page.evaluate(async (module) => {
            const { wakeSelects } = (await import(module)) as Samples;
            await wakeSelects();
        }, MODULE);
    };

    const FIRST = 'lisbon|lisbon|window|Nora|lisbon';

    test('wakes in silence, and shows what is held', async ({ page }) => {
        await wake(page);

        await expect(page.getByLabel('Held')).toHaveText(FIRST);
        await expect(page.getByRole('combobox', { name: 'City' })).toHaveValue('lisbon');
    });

    test('a choice made before the script is kept and sent', async ({ page }) => {
        await wake(page, async () => {
            await page.getByRole('combobox', { name: 'City' }).selectOption('bergen');
            await page.locator('.input-select-chip').filter({ hasText: 'Bergen' }).click();
        });

        await expect(page.getByLabel('Held')).toHaveText('bergen|lisbon|window|Nora|lisbon+bergen');
        await expect(page.getByRole('combobox', { name: 'City' })).toHaveValue('bergen');
    });

    test('a refused choice goes back, and a changed text is shown', async ({ page }) => {
        await wake(page);
        const select = page.getByRole('combobox', { name: 'City' });
        await select.selectOption('closed');

        await expect(select).toHaveValue('lisbon');
        await expect(page.getByLabel('Held')).toHaveText(FIRST);

        await page.getByRole('button', { name: 'Choose by code' }).click();

        await expect(select).toHaveValue('bergen');

        await page.getByRole('button', { name: 'Change the words' }).click();
        const shown = await select.evaluate((element) => {
            const chosen = (element as HTMLSelectElement).selectedOptions[0];
            const copies = element.querySelector('selectedcontent')?.childNodes ?? [];
            // Firefox makes no copy. Chromium copies the chosen entry, WebKit all of them.
            return [chosen, ...copies].map((node) => node.textContent ?? '').join('|');
        });

        expect(shown).toContain('Bergen, changed');
        expect(shown.split('|').filter((text) => /^Bergen (?!, changed)/.test(text))).toEqual([]);
    });
});
