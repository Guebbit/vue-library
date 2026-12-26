/**
 * A playground in the built Storybook: a control, a slot, the events, the code and the address. That
 * a control does here what it does in the docs, `tests/contract/storybook.spec.ts` asks for all.
 */
import { expect, type FrameLocator, type Locator, type Page, test } from '@playwright/test';
import { openStory } from './preview';

const BUTTON = 'button--playground-button';

/** The row of a control, by the name of its arg. */
const row = (page: Page, argument: string): Locator =>
    page.locator('#storybook-panel-root tr').filter({
        has: page.locator(
            `[id="control-${argument}"], [id^="control-${argument}-"], [name^="control-${argument}"], [name="${argument}"]`
        )
    });

/** One word of a control. */
const word = (page: Page, argument: string, name: string): Locator =>
    row(page, argument)
        .locator('label')
        .filter({ has: page.getByText(name, { exact: true }) });

const tab = (page: Page, name: RegExp): Promise<void> => page.getByRole('tab', { name }).click();

/** The code of the story. */
const code = (page: Page): Locator => page.locator('#storybook-panel-root pre').first();

test('a slot is a template: the component draws it, the code follows', async ({ page }) => {
    const story = await openStory(page, BUTTON);
    await page.locator('#control-slot_default').fill('Save <strong>now</strong>');

    await expect(story.locator('.button strong')).toHaveText('now');

    await tab(page, /^Code/);

    await expect(code(page)).toContainText('Save <strong>now</strong>');
});

test('the code imports what a slot uses, and no more what only the old text did', async ({
    page
}) => {
    await openStory(page, 'card--playground-card');
    await tab(page, /^Code/);

    await expect(code(page)).toContainText("import { UiButton, UiCard } from '@guebbit/vue-ui';");

    await tab(page, /^Controls/);
    await page
        .locator('#control-slot_default')
        .fill('<UiProgressCircularCss :value="3" /> <ui-input /> <UiNope />');
    await page.locator('#control-slot_actions').fill('<UiInput />');
    await tab(page, /^Code/);

    await expect(code(page)).toContainText('<UiInput />');
    const printed = (await code(page).textContent()) ?? '';
    const [, names] = /import \{([^}]*)\} from '@guebbit\/vue-ui'/.exec(printed)!;
    const imported = names.split(',').map((name) => name.trim());
    expect(imported).toEqual(imported.toSorted());
    expect(imported).toEqual(['UiCard', 'UiInput', 'UiProgressCircularCss']);
});

/** The value of css-ui's variable for the main colour of the button. */
const mainColor = (story: FrameLocator): Promise<string> =>
    story
        .locator('.demo-live .button')
        .evaluate((button) =>
            getComputedStyle(button).getPropertyValue('--button-main-color').trim()
        );

test('the colour field writes what the component gets, in each notation', async ({ page }) => {
    const story = await openStory(page, BUTTON);
    const field = page.locator('[id="control-var_main-color"]');
    const notes = story.locator('.story-notes');
    await field.fill('#1e8a3d');

    await expect.poll(() => mainColor(story)).toBe('30 138 61');

    // hex, rgb, hsl and hex again: Storybook's own button beside the field.
    for (let press = 0; press < 3; press += 1) {
        await row(page, 'var_main-color')
            .getByRole('button', { name: /color spaces/ })
            .click();
        // The button writes the field, a moment later the story.
        await page.waitForTimeout(400);
        const color = await mainColor(story);
        const [red, green, blue] = color.split(' ').map(Number);

        expect(Math.abs(red - 30) + Math.abs(green - 138) + Math.abs(blue - 61)).toBeLessThan(6);
    }

    await field.fill('rgba(255, 152, 0, 0.5)');

    await expect.poll(() => mainColor(story)).toBe('255 152 0');
    await expect(notes).toContainText('main-color takes no transparency');

    await field.fill('tael');

    await expect(notes).toContainText('main-color: "tael" is no colour');

    await field.fill('teal');

    await expect.poll(() => mainColor(story)).toBe('0 128 128');
    await expect(notes).toBeEmpty();
});

test('the story says what its address leaves out', async ({ page }) => {
    const story = await openStory(page, BUTTON);
    const notes = story.locator('.story-notes');
    await page.locator('#control-slot_default').fill('Save now');

    await expect(page).toHaveURL(/args=slot_default:Save\+now/);
    await expect(notes).toBeEmpty();

    await page.locator('#control-slot_default').fill('Save now!');

    await expect(notes).toContainText('Not in the address of this page: #default.');
    await expect(page).not.toHaveURL(/slot_default/);
});

test('the groups are those of the docs, then slots and variables', async ({ page }) => {
    await openStory(page, BUTTON);
    const groups = page
        .locator('#storybook-panel-root')
        .getByRole('button', { name: /^Hide .* items$/ });

    await expect(groups.first()).toBeAttached();

    const titles = await groups.evaluateAll((all) =>
        all.map((one) => /^Hide (.*) items$/.exec(one.textContent.trim())?.[1])
    );

    // Storybook writes each title once for each cell of its row.
    expect([...new Set(titles)]).toEqual([
        'Look',
        'State',
        'Content',
        'Tag and behaviour',
        'Slots',
        'Variables'
    ]);
});

test('a setup stands in the address, and comes back with it', async ({ page }) => {
    const story = await openStory(page, BUTTON);
    await word(page, 'variant', 'tonal').click();

    await expect(story.locator('.button')).toHaveClass(/button-tonal/);
    await expect(page).toHaveURL(/args=variant:tonal/);

    await page.reload();

    await expect(story.locator('.button')).toHaveClass(/button-tonal/);

    // The word that is in force says nothing, as in the docs.
    await word(page, 'variant', 'filled (default)').click();
    await tab(page, /^Code/);

    await expect(code(page)).toContainText('<UiButton');
    await expect(code(page)).not.toContainText('variant');
});

test('events are listed, and a model moves its control', async ({ page }) => {
    const story = await openStory(page, 'disclosure--playground-disclosure');
    await story.locator('summary').first().click();

    await expect(row(page, 'open').getByRole('radio', { name: 'true' })).toBeChecked();

    await tab(page, /^Actions/);

    await expect(page.locator('#storybook-panel-root')).toContainText('update:open');
});

test('a press on a component without events of its own is listed too', async ({ page }) => {
    const story = await openStory(page, BUTTON);
    await story.locator('.button').click();
    await tab(page, /^Actions/);

    await expect(page.locator('#storybook-panel-root')).toContainText('click');
});

test('a word brings along what it needs, as in the docs', async ({ page }) => {
    const said: string[] = [];
    page.on('console', (message) => said.push(message.text()));
    const story = await openStory(page, 'panel-strips--playground-panel-strips');
    await word(page, 'mode', 'links').click();

    await expect(story.locator('.demo-live a[href]').first()).toBeVisible();
    await expect(page).toHaveURL(/items:links\+five/);
    // Not even for a moment were there links without an address.
    expect(said.filter((text) => text.includes('[vue-ui]'))).toEqual([]);
});

test('a link of an example leads nowhere', async ({ page }) => {
    const story = await openStory(
        page,
        'panel-strips--playground-panel-strips',
        '&args=mode:links;items:links+five'
    );
    await story.locator('.demo-live a[href]').first().click();

    await expect(story.locator('.demo-live a[href]').first()).toBeVisible();
});

for (const typed of ['12.05', '-0.5', '1.50'])
    test(`a number field takes ${typed} key by key`, async ({ page }) => {
        await openStory(page, 'card-countdown--playground-card-countdown-unit');
        const value = page.locator('#control-value');
        await value.focus();
        await page.keyboard.press('ControlOrMeta+a');
        await page.keyboard.type(typed, { delay: 50 });

        await expect(value).toHaveValue(typed);

        await tab(page, /^Code/);

        await expect(code(page)).toContainText(`:value="${Number(typed)}"`);
    });
