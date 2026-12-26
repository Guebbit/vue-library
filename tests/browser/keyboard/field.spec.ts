/**
 * The field in a real form, with the keyboard alone: label, checks, and the reset rule, which only
 * a browser can prove (`page/reset-samples.tsx`).
 */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';
import { type SamplesServer, startSamplesServer } from '../../support/browser/samples-server';
import type { ResetSettings } from '../page/reset-samples';

/** The samples as the page's server knows them. */
const MODULE = '/tests/browser/page/reset-samples.tsx';

/** What the module gives. */
type Samples = typeof import('../page/reset-samples');

/** What the app holds at first, and what the form sends then. */
const FIRST_HELD = 'Ada|2|Late|aisle|offers|code';

const FIRST_SENT =
    'name=Ada|guests=2|note=Late|free=kept by itself|seat=aisle|news=offers|outside=code';

/** Renders the samples in Node, as a server does. */
let server: SamplesServer;

test.beforeAll(async () => {
    server = await startSamplesServer();
});

test.afterAll(async () => {
    await server.close();
});

/** A sample form, and where it is drawn first. */
interface FormSettings extends ResetSettings {
    isFromServer: boolean;
}

/** Draws the sample form and gives the ways to use it. */
const openForm = async (page: Page, { isFromServer, ...settings }: FormSettings) => {
    const { resetFormHtml } = (await server.ssrLoadModule(MODULE)) as Samples;
    const html = isFromServer ? await resetFormHtml(settings) : undefined;
    await page.evaluate(
        async ([module, asked, sent]) => {
            const { showResetForm } = (await import(module)) as Samples;
            await showResetForm(asked, sent);
        },
        [MODULE, settings, html] as const
    );
    const box = (name: string): Locator => page.getByLabel(name, { exact: true });
    return {
        box,
        held: page.getByLabel('Held'),
        /** What the form would send. */
        sent: () =>
            page.evaluate(async (module) => {
                const { sentByForm } = (await import(module)) as Samples;
                return sentByForm();
            }, MODULE),
        resetByScript: () =>
            page.evaluate(async (module) => {
                const { resetByScript } = (await import(module)) as Samples;
                return resetByScript();
            }, MODULE),
        /** Changes every value as a user does. */
        fill: async () => {
            await box('Name').fill('Grace');
            await box('Guests').fill('7');
            await box('Note').fill('Early');
            await box('Free').fill('typed');
            await box('window').check();
            await box('offers').uncheck();
            await box('tips').check();
            await box('Outside').fill('other');
        }
    };
};

/** What the app holds, and what the form sends, after `fill`. */
const FILLED_HELD = 'Grace|7|Early|window|tips|other';

for (const isFromServer of [false, true]) {
    const drawn = isFromServer ? 'server-rendered' : 'browser-rendered';

    test(`field/reset by button, ${drawn}, and once more`, async ({ page }) => {
        const form = await openForm(page, { isFromServer });
        expect(await form.sent()).toBe(FIRST_SENT);

        for (let round = 0; round < 2; round += 1) {
            await form.fill();
            await expect(form.held).toHaveText(FILLED_HELD);
            await page.getByRole('button', { name: 'Reset' }).press('Enter');
            await expect(form.held).toHaveText(FIRST_HELD);
            await expect(form.box('Free')).toHaveValue('kept by itself');
            await expect.poll(form.sent).toBe(FIRST_SENT);
        }
    });

    test(`field/reset by script, ${drawn}, is right at once`, async ({ page }) => {
        const form = await openForm(page, { isFromServer });
        await form.fill();
        await expect(form.held).toHaveText(FILLED_HELD);

        expect(await form.resetByScript()).toBe(FIRST_SENT);
        await expect(form.held).toHaveText(FIRST_HELD);
        expect(await form.sent()).toBe(FIRST_SENT);
    });

    test(`field/reset, ${drawn}, after nothing and after a change by code`, async ({ page }) => {
        const form = await openForm(page, { isFromServer });
        const reset = page.getByRole('button', { name: 'Reset' });

        await reset.press('Enter');
        await expect(form.held).toHaveText(FIRST_HELD);
        expect(await form.sent()).toBe(FIRST_SENT);

        await page.getByRole('button', { name: 'Change' }).press('Enter');
        await expect(form.held).toHaveText('by code|null|Late|aisle|tips|code');
        await reset.press('Enter');
        await expect(form.held).toHaveText(FIRST_HELD);
        await expect.poll(form.sent).toBe(FIRST_SENT);
    });

    test(`field/reset, ${drawn}, stopped, prevented and overwritten by the app`, async ({
        page
    }) => {
        for (const listener of ['stop', 'change'] as const) {
            const form = await openForm(page, { isFromServer, listener });
            await form.fill();
            await page.getByRole('button', { name: 'Reset' }).press('Enter');
            await expect(form.held).toHaveText(FIRST_HELD);
            await expect.poll(form.sent).toBe(FIRST_SENT);
            await page.reload();
            await page.waitForFunction(() => 'stage' in globalThis);
        }

        const form = await openForm(page, { isFromServer, listener: 'prevent' });
        await form.fill();
        await page.getByRole('button', { name: 'Reset' }).press('Enter');
        await expect(form.held).toHaveText('by the app|7|Early|window|tips|other');
        await expect(form.box('Name')).toHaveValue('by the app');
        await expect(form.box('Free')).toHaveValue('typed');
    });

    test(`field/reset, ${drawn}, shows the other value an app holds`, async ({ page }) => {
        const form = await openForm(page, { isFromServer, refusesReset: 'Eve' });
        await form.fill();
        await page.getByRole('button', { name: 'Reset' }).press('Enter');

        await expect(form.held).toHaveText('Eve|2|Late|aisle|offers|code');
        await expect(form.box('Name')).toHaveValue('Eve');
    });
}

test('field/field-basics-default', async ({ page }) => {
    const stage = await openExample(page, 'field/field-basics-default');

    await stage.getByText('Email', { exact: true }).click();
    await expect(stage.getByRole('textbox', { name: 'Email' })).toBeFocused();
    for (const name of [
        'Name on the ticket',
        'Card number',
        'Note for the host',
        'A plain native control'
    ]) {
        await page.keyboard.press('Tab');
        await expect(stage.getByRole('textbox', { name })).toBeFocused();
    }
});

test('field/vue-form', async ({ page }) => {
    const stage = await openExample(page, 'field/vue-form');
    const held = stage.getByLabel('Held');
    const sent = stage.getByLabel('Sent');
    const email = stage.getByRole('textbox', { name: 'Email' });

    // An empty required field stops the form and takes the focus.
    await page.keyboard.press('Tab');
    await expect(stage.getByRole('textbox', { name: 'Name on the ticket' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(email).toBeFocused();
    await expect(sent).toHaveText('nothing yet');

    await page.keyboard.type('ada@example.com');
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowUp');
    await expect(held).toHaveText('Inês Duarte · ada@example.com · 3');
    await page.keyboard.press('Enter');
    await expect(sent).toHaveText('name=Inês Duarte, email=ada@example.com, guests=3');

    await stage.getByRole('button', { name: 'Start again' }).press('Space');
    await expect(held).toHaveText('Inês Duarte · · 2');
    await expect(email).toHaveValue('');
});

test('field/vue-browser-check', async ({ page }) => {
    const stage = await openExample(page, 'field/vue-browser-check');
    const email = stage.getByRole('textbox', { name: 'Email' });
    const hint = stage.getByText('We send the tickets to this address.');
    const error = stage.getByText('Write an address with an @.');
    await expect(hint).toBeVisible();
    await expect(error).toBeHidden();

    await page.keyboard.press('Tab');
    await page.keyboard.type('ada');
    await page.keyboard.press('Enter');
    await expect(email).toBeFocused();
    await expect(error).toBeVisible();
    await expect(hint).toBeHidden();

    await stage.getByRole('button', { name: 'Clear' }).press('Enter');
    await expect(hint).toBeVisible();
    await expect(error).toBeHidden();
    await expect(email).toHaveValue('');
});

test('field/vue-error', async ({ page }) => {
    const stage = await openExample(page, 'field/vue-error');
    const note = stage.getByRole('textbox', { name: 'Note for the host' });
    const error = stage.locator('[aria-live]');
    await expect(error).toHaveCount(1);
    await expect(error).toHaveText('');

    await stage.getByRole('button', { name: 'Check' }).press('Enter');
    await expect(error).toHaveText('Write when you arrive.');
    await expect(error).toBeVisible();
    await expect(note).toHaveAccessibleDescription(
        'Arrival time, allergies, a cot. 0 / 140 Write when you arrive.'
    );

    await note.fill('At ten');
    await expect(stage.getByText('6 / 140')).toBeVisible();
    await stage.getByRole('button', { name: 'Check' }).press('Enter');
    await expect(error).toHaveText('');
    await expect(note).not.toHaveAttribute('aria-invalid');
});

/** The samples of the label's click. */
const LABELS = '/tests/browser/page/choice-samples.tsx';

test.describe('field/ a click on the label', () => {
    test('focuses the control, or in a group the toggle, the chosen one or the first', async ({
        page
    }) => {
        await page.evaluate(async (module) => {
            const { showLabels } = (await import(
                module
            )) as typeof import('../page/choice-samples');
            await showLabels();
        }, LABELS);
        /** The tag, class and value of what has the focus after a click on a label. */
        const focusAfter = async (label: string): Promise<string> => {
            await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
            await page.locator('label.field-label').getByText(label, { exact: true }).click();
            return page.evaluate(() => {
                const active = document.activeElement as HTMLInputElement;
                // In an open select of today one of its options has the focus.
                const { localName, className, value } = active.closest('select') ?? active;
                return localName === 'input'
                    ? `input ${value}`.trim()
                    : `${localName} ${className}`.trim();
            });
        };

        expect(await focusAfter('Tags')).toBe('input');
        expect(await focusAfter('List')).toBe('summary input-select-toggle');
        expect(await focusAfter('Lying list')).toBe('button input-select-toggle');
        expect(await focusAfter('Chips')).toBe('input 2');
        expect(await focusAfter('Group')).toBe('input 2');
        expect(await focusAfter('Segmented')).toBe('input 2');
        expect(await focusAfter('Rating')).toBe('input 2');
        expect(await focusAfter('Off')).toBe('body');
        // Last: Chromium opens it, and the open list lies over the other labels.
        expect(await focusAfter('Select')).toBe('select');
    });
});
