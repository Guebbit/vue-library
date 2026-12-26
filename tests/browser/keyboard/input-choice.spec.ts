/**
 * The input choices as a user has them, by keyboard and pointer: which keys reach and change them,
 * what a read-only and a disabled one refuse, and what a form sends and takes back. The browser
 * does all of this, so only a browser can prove it.
 */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Every id in the page that stands there twice. */
const doubleIds = (page: Page): Promise<string[]> =>
    page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(({ id }) => id);
        return ids.filter((id, index) => ids.indexOf(id) !== index);
    });

/** The ticks of all controls in a place, as `010`. */
const ticksIn = (place: Locator): Promise<string> =>
    place
        .locator('input')
        .evaluateAll((inputs) =>
            inputs.map((input) => ((input as HTMLInputElement).checked ? '1' : '0')).join('')
        );

test.describe('input-choice/ by keyboard', () => {
    test('a checkbox: Space ticks and unticks', async ({ page }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'boolean' });
        const box = page.getByRole('checkbox', { name: 'I accept the conditions' });
        await page.keyboard.press('Tab');

        await expect(box).toBeFocused();

        await page.keyboard.press('Space');

        await expect(page.getByLabel('Accepted')).toHaveText('true');

        await page.keyboard.press('Space');

        await expect(page.getByLabel('Accepted')).toHaveText('false');
        await expect(box).not.toBeChecked();
    });

    test('checkboxes with a list: each is a stop, the order is the order of ticking', async ({
        page
    }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'list' });
        for (const key of ['Tab', 'Space', 'Tab', 'Space', 'Shift+Tab', 'Space'])
            await page.keyboard.press(key);

        await expect(page.getByLabel('News')).toHaveText('tips, offers');
    });

    test('a switch is a switch', async ({ page }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'switch' });
        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect(page.getByRole('switch', { name: 'Quiet coach' })).not.toBeChecked();
        await expect(page.getByLabel('Quiet', { exact: true })).toHaveText('false');
    });

    test('lone radios: nothing held, Space takes the first, an arrow the next', async ({
        page
    }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'radio' });
        const held = page.getByLabel('Payment held');

        await expect(held).toHaveText('null');

        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect(held).toHaveText('now');

        await page.keyboard.press('ArrowDown');

        await expect(held).toHaveText('later');
        await expect(page.getByRole('radio', { name: 'Pay later' })).toBeFocused();
    });

    test('a radio group is one stop, and the arrows choose', async ({ page }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'group' });
        const group = page.getByRole('radiogroup', { name: 'Seat' });
        const held = page.getByLabel('Seat held');
        await page.keyboard.press('Tab');

        await expect(group.getByRole('radio', { name: 'Window' })).toBeFocused();

        // Not past the last one: there WebKit stops, and the others start again.
        for (const [key, expected] of [
            ['ArrowDown', 'aisle'],
            ['ArrowDown', 'any'],
            ['ArrowUp', 'aisle']
        ]) {
            await page.keyboard.press(key);

            await expect(held).toHaveText(expected);
        }
    });

    test('cards with a list', async ({ page }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'card' });
        for (const key of ['Tab', 'Space', 'Tab', 'Space']) await page.keyboard.press(key);

        await expect(page.getByLabel('Extras held')).toHaveText('breakfast, late');
    });

    test('a segmented control: one stop, and the value keeps its type', async ({ page }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'segmented' });
        await page.keyboard.press('Tab');

        await expect(page.getByRole('radio', { name: 'Two' })).toBeFocused();

        await page.keyboard.press('ArrowRight');

        await expect(page.getByLabel('Guests held')).toHaveText('3, a number');
    });

    test('a segmented control with several: each is a stop', async ({ page }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'several' });
        for (const key of [
            'Tab',
            'Tab',
            'Space',
            'Tab',
            'Space',
            'Shift+Tab',
            'Shift+Tab',
            'Space'
        ])
            await page.keyboard.press(key);

        await expect(page.getByLabel('Shown', { exact: true })).toHaveText('buses, ferries');
    });

    test('a rating: the arrows add and take stars', async ({ page }) => {
        await openExample(page, 'input-choice/vue-values', { region: 'rating' });
        const stars = page.getByLabel('Stars', { exact: true });

        await expect(stars).toHaveText('null');

        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect(stars).toHaveText('1');

        await page.keyboard.press('ArrowRight');
        await page.keyboard.press('ArrowRight');

        await expect(stars).toHaveText('3');
        await expect(page.getByRole('radio', { name: '3 stars' })).toBeFocused();
    });

    test('one box over two is mixed until both are the same', async ({ page }) => {
        await openExample(page, 'input-choice/vue-mixed');
        const all = page.getByRole('checkbox', { name: 'All luggage' });
        const isMixed = () => all.evaluate((box) => (box as HTMLInputElement).indeterminate);

        expect(await isMixed()).toBe(true);

        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect(page.getByLabel('Bags')).toHaveText('cabin, hold');
        expect(await isMixed()).toBe(false);
        await expect(all).toBeChecked();

        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect(page.getByLabel('Bags')).toHaveText('hold');
        expect(await isMixed()).toBe(true);
        await expect(all).not.toBeChecked();
    });
});

test.describe('input-choice/ in a Field', () => {
    test('the group has its name, hint and error, and no id stands twice', async ({ page }) => {
        await openExample(page, 'input-choice/vue-field');
        const right = page.getByRole('radiogroup', { name: 'Meal', exact: true });
        const wrong = page.getByRole('radiogroup', { name: 'Meal on the way back' });

        await expect(right).toHaveAccessibleDescription('Served after take-off.');
        await expect(right).not.toHaveAttribute('aria-invalid');
        await expect(wrong).toHaveAccessibleDescription(
            /Served after take-off\.\s+Choose one of the three\./
        );
        await expect(wrong).toHaveAttribute('aria-invalid', 'true');
        expect(await doubleIds(page)).toEqual([]);
    });

    test('a choice by keyboard takes the error away', async ({ page }) => {
        await openExample(page, 'input-choice/vue-field', { region: 'error' });
        const group = page.getByRole('radiogroup');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect(group.getByRole('radio', { name: 'Vegetarian' })).toBeChecked();
        await expect(group).not.toHaveAttribute('aria-invalid');

        await page.keyboard.press('ArrowDown');

        await expect(group.getByRole('radio', { name: 'Fish' })).toBeChecked();
    });

    test('a box is named by its own words and the field’s label ticks it', async ({ page }) => {
        await openExample(page, 'input-choice/vue-field', { region: 'checkbox' });
        const box = page.getByRole('checkbox');
        await page.getByText('Conditions').click();

        await expect(box).toBeChecked();
        await expect(box).toHaveAttribute('required');
        await expect(box).toHaveAccessibleDescription('You can read them at the counter.');
    });
});

/** What the form holds and sends at first. */
const FIRST = {
    held: '[ "offers", "now", "window", false, "", "second", 3 ]',
    sent: 'news=offers, pay=now, seat=window, class=second, stars=3'
};

/** Books, and reads what was sent. */
const book = async (page: Page): Promise<string> => {
    await page.getByRole('button', { name: 'Book' }).click();
    return page.getByLabel('Sent').innerText();
};

/** The held values, without the line breaks. */
const heldIn = async (page: Page): Promise<string> => {
    const text = await page.getByLabel('Held').innerText();
    return text.replaceAll(/\s+/g, ' ');
};

test.describe('input-choice/ in a form', () => {
    test('sends each value, and a reset brings value and tick back', async ({ page }) => {
        const stage = await openExample(page, 'input-choice/vue-form', { region: 'booking' });
        const ticks = await ticksIn(stage);

        expect(await heldIn(page)).toBe(FIRST.held);
        expect(await book(page)).toBe(FIRST.sent);

        for (const name of ['Offers', 'Travel tips', 'Pay later', 'Aisle', 'Quiet coach'])
            await page.getByText(name, { exact: true }).click();
        await page.getByText('Breakfast', { exact: true }).click();
        await page.getByText('First', { exact: true }).click();
        await page.getByRole('radio', { name: '5 stars' }).focus();
        await page.keyboard.press('Space');

        expect(await book(page)).toBe(
            'news=tips, pay=later, seat=aisle, quiet=on, extra=breakfast, class=first, stars=5'
        );

        await page.getByRole('button', { name: 'Start again' }).click();

        await expect.poll(() => heldIn(page)).toBe(FIRST.held);
        expect(await ticksIn(stage)).toBe(ticks);
        expect(await book(page)).toBe(FIRST.sent);
    });

    test('a reset without a change changes nothing', async ({ page }) => {
        const stage = await openExample(page, 'input-choice/vue-form', { region: 'booking' });
        const ticks = await ticksIn(stage);
        await page.getByRole('button', { name: 'Start again' }).click();

        expect(await book(page)).toBe(FIRST.sent);
        expect(await heldIn(page)).toBe(FIRST.held);
        expect(await ticksIn(stage)).toBe(ticks);
    });

    for (const [state, sent] of [
        ['readonly', true],
        ['disabled', false]
    ] as const)
        test(`nothing changes a ${state} one: pointer, label, Space, arrows`, async ({ page }) => {
            await openExample(page, 'input-choice/vue-form', { region: 'fixed' });
            const place = page.getByRole('group', { name: state, exact: true });
            const ticks = await ticksIn(place);
            const inputs = await place.locator('input').all();

            expect(inputs).toHaveLength(13);

            for (const input of inputs) {
                const label = input.locator('xpath=ancestor::label');
                const { width, height } = (await label.boundingBox()) ?? { width: 0, height: 0 };
                // On the mark, and on the last letter.
                for (const x of [6, width - 4])
                    await label.click({ position: { x, y: height / 2 }, force: true });
                await input.focus();
                for (const key of ['Space', 'ArrowRight', 'ArrowDown', 'ArrowLeft'])
                    await page.keyboard.press(key);

                expect(await ticksIn(place)).toBe(ticks);
            }

            await page.getByRole('button', { name: 'Send' }).click();
            const text = await page.getByLabel('Sent').innerText();

            expect(text.split(', ').filter((pair) => pair.startsWith(state))).toEqual(
                sent
                    ? [
                          'readonly-seat=on',
                          'readonly-pay=now',
                          'readonly-side=window',
                          'readonly-quiet=on',
                          'readonly-extra=on',
                          'readonly-class=second',
                          'readonly-stars=3'
                      ]
                    : []
            );
        });

    test('Tab stops at a read-only one, and passes a disabled one', async ({ page }) => {
        await openExample(page, 'input-choice/vue-form', { region: 'fixed' });
        const stops: string[] = [];
        for (let stop = 0; stop < 8; stop += 1) {
            await page.keyboard.press('Tab');
            stops.push(
                await page.evaluate(() => {
                    const element = document.activeElement as HTMLInputElement | null;
                    return element?.name ?? '';
                })
            );
        }

        expect(stops).toEqual([
            'readonly-seat',
            'readonly-pay',
            'readonly-side',
            'readonly-quiet',
            'readonly-extra',
            'readonly-class',
            'readonly-stars',
            ''
        ]);
    });
});

/** The samples as the page's server knows them. */
const SAMPLES = '/tests/browser/page/choice-samples.tsx';

/** What the module gives. */
type ChoiceSamples = typeof import('../page/choice-samples');

test.describe('input-choice/ rows named by their place', () => {
    const KINDS = [
        'radio',
        'group',
        'segmented',
        'rating',
        'chips',
        'list',
        'strips'
    ] satisfies import('../page/choice-samples').RowKind[];

    const CHANGES = [
        'the first goes',
        'two swap',
        'all turn round',
        'one comes in front'
    ] satisfies import('../page/choice-samples').RowChange[];

    for (const kind of KINDS)
        test(`keep their choice when rows go, move or come: ${kind}`, async ({ page }) => {
            const wrong: string[] = [];
            for (const change of CHANGES) {
                const { sent, held } = await page.evaluate(
                    async ([module, ...asked]) => {
                        const { changeRows } = (await import(module)) as ChoiceSamples;
                        return changeRows(...asked);
                    },
                    [SAMPLES, kind, change] as const
                );
                if (sent !== held) wrong.push(`${change}: sent ${sent}, held ${held}`);
            }

            expect(wrong).toEqual([]);
        });
});
