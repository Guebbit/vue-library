/**
 * The playgrounds of the built docs site: what a control does to the component and to its code, how
 * the panel folds and scrolls, and that no theme and no rule of css-ui changes it.
 *
 * `npm run docs:build`, then `npm run test:visual -- --grep "docs/playground"`.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { ROOT } from '../../scripts/docs/repo-references';
import { runAxe } from '../support/browser/axe';
import {
    code,
    FIXTURE,
    live,
    openLive,
    pagesWhere,
    playground,
    serveSite
} from '../support/browser/docs-site';

/** The control of one prop: a "?" beside it speaks of the same prop. */
const control = (box: Locator, prop: string): Locator =>
    box.locator('.demo-control').filter({
        has: box.page().locator('.demo-control-name', {
            hasText: new RegExp(String.raw`^\s*${prop}\s*$`)
        })
    });

/** The native field of one prop; for words side by side the group of them. */
const field = (box: Locator, prop: string): Locator =>
    control(box, prop)
        .locator('select, input:not([type=radio])')
        .or(box.getByRole('radiogroup', { name: prop, exact: true }));

/** One word of a prop. */
const word = (box: Locator, prop: string, name: string): Locator =>
    box
        .getByRole('radiogroup', { name: prop, exact: true })
        .getByRole('radio', { name, exact: true });

/** Opens every group of a panel. */
const openGroups = (box: Locator): Promise<void> =>
    box.locator('.demo-panel details').evaluateAll((groups) => {
        for (const group of groups) (group as HTMLDetailsElement).open = true;
    });

/** Brings the last control of a panel to the middle: a picture that is not held is out of sight. */
const scrollToEnd = async (box: Locator): Promise<void> => {
    await openGroups(box);
    await box
        .locator('.demo-control')
        .last()
        .evaluate((last) => {
            last.scrollIntoView({ block: 'center', behavior: 'instant' });
        });
};

serveSite();

test.describe('the playground', () => {
    test('docs/playground: a choice changes the component and its code @engines', async ({
        page
    }) => {
        await openLive(page, FIXTURE);
        const box = playground(page);
        await word(box, 'variant', 'outlined').check();
        await word(box, 'size', 'lg').check();

        await expect(live(page)).toHaveClass('button button-outlined button-lg');
        await expect(code(page)).toContainText('<UiFixture variant="outlined" size="lg">');

        await word(box, 'variant', 'filled (default)').check();

        await expect(live(page)).toHaveClass('button button-lg');
        await expect(code(page)).toContainText('<UiFixture size="lg">');

        await box.getByRole('button', { name: 'Reset' }).click();

        await expect(code(page)).toContainText('<UiFixture>Send message');
    });

    test('docs/playground: a yes/no with a default is a switch, one without has three states @engines', async ({
        page
    }) => {
        await openLive(page, FIXTURE);
        const box = playground(page);
        await openGroups(box);
        await box.getByRole('switch', { name: 'disabled' }).check();

        await expect(live(page)).toBeDisabled();
        await expect(code(page)).toContainText('<UiFixture disabled>');

        await box.getByRole('switch', { name: 'disabled' }).uncheck();

        await expect(code(page)).toContainText('<UiFixture>');
        await expect(field(box, 'current').getByRole('radio')).toHaveCount(3);
        await expect(word(box, 'current', 'unset')).toBeChecked();

        await word(box, 'current', 'false').check();

        await expect(code(page)).toContainText('<UiFixture :current="false">');
    });

    test('docs/playground: "?" tells what a prop does, by keyboard too @engines', async ({
        page
    }) => {
        await openLive(page, FIXTURE);
        const help = playground(page).getByRole('button', { name: 'What size does' });
        await help.focus();
        // Safari moves the page to it only with the next frame, and a page that moves closes the text.
        await expect(help).toBeInViewport();
        await page.keyboard.press('Enter');
        const text = playground(page).locator('.demo-help-text:popover-open');

        await expect(text).toHaveCount(1);
        await expect(text).toBeInViewport({ ratio: 1 });
        await expect(field(playground(page), 'size')).toHaveAccessibleName('size');
        await expect(field(playground(page), 'size')).toHaveAccessibleDescription(
            (await text.textContent())!.trim()
        );

        await page.keyboard.press('Escape');

        await expect(text).toHaveCount(0);
        await expect(help).toBeFocused();
    });

    test('docs/playground: a "?" explains a variable too, and the word "engaged"', async ({
        page
    }) => {
        await openLive(page, '/components/button-neon.html');
        const box = page.getByRole('group', { name: 'Playground of UiButtonNeon' });
        await openGroups(box);
        const press = async (name: string): Promise<void> => {
            await box.getByRole('button', { name: `What ${name} does`, exact: true }).click();
        };
        await press('padding');

        await expect(box.locator('.demo-help-text:popover-open')).not.toBeEmpty();
        await expect(box.getByRole('slider', { name: 'padding' })).toHaveAccessibleDescription(
            /\w+/
        );

        await page.keyboard.press('Escape');
        await press('glow');

        await expect(box.locator('.demo-help-text:popover-open')).toContainText(
            /engaged \(hovered, focused or active\)/i
        );
    });

    test('docs/playground: a missing prop or word leads to where it is shown', async ({ page }) => {
        await openLive(page, '/components/button-neon.html');
        await openGroups(page.locator('body'));
        const link = page.locator('.demo-missing').getByRole('link', { name: 'Link' }).first();

        await expect(link).toHaveAttribute('href', '/components/button.html#link');

        await openLive(page, '/components/input.html');

        await expect(page.locator('.demo-missing', { hasText: 'type="number"' })).toContainText(
            'its value is a number'
        );
    });

    test('docs/playground: the component stands first, and stays while the controls scroll @engines', async ({
        page
    }) => {
        await page.setViewportSize({ width: 1360, height: 600 });
        await openLive(page, '/components/button.html');
        const box = playground(page, 'UiButton');
        const stage = box.locator('.demo-stage');
        const [above, below] = await Promise.all([
            stage.boundingBox(),
            box.locator('.demo-panel').boundingBox()
        ]);

        expect(above!.y).toBeLessThan(below!.y);

        await scrollToEnd(box);

        await expect(stage).toBeInViewport({ ratio: 1 });
    });

    test('docs/playground: a low picture stays in view on a phone too, a high one leaves room @engines', async ({
        page
    }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await openLive(page, '/components/button.html');
        const button = playground(page, 'UiButton');
        await scrollToEnd(button);

        await expect(button.locator('.demo-stage')).toBeInViewport({ ratio: 1 });

        const { height } = (await button.locator('.demo-stage').boundingBox())!;

        expect(height).toBeLessThanOrEqual(844 * 0.3 + 1);

        await openLive(page, '/components/card.html');

        await expect(playground(page, 'UiCard').locator('.demo-stage')).toHaveCSS(
            'position',
            'static'
        );
    });

    for (const [width, isUnder] of [
        [390, '.VPLocalNav'],
        [1100, '.VPLocalNav'],
        [1360, '.VPNav']
    ] as const)
        test(`docs/playground: the held picture stands under the bars of the site, ${width} wide`, async ({
            page
        }) => {
            await page.setViewportSize({ width, height: 844 });
            await openLive(page, '/components/button.html');
            const box = playground(page, 'UiButton');
            await scrollToEnd(box);
            const [bar, stage] = await Promise.all([
                page.locator(isUnder).boundingBox(),
                box.locator('.demo-stage').boundingBox()
            ]);

            expect(Math.abs(stage!.y - (bar!.y + bar!.height))).toBeLessThanOrEqual(2);
        });

    for (const [component, width, height] of [
        ['card-pricing', 1360, 900],
        ['card-pricing', 1280, 720],
        ['card-ticket', 1360, 900],
        ['card-ticket', 1280, 720],
        ['button', 390, 844]
    ] as const)
        test(`docs/playground: going back, no control of ${component} hides behind the example, ${width} by ${height}`, async ({
            page
        }) => {
            await page.setViewportSize({ width, height });
            await openLive(page, `/components/${component}.html`);
            const box = page.getByRole('group', { name: /^Playground/ }).first();
            await openGroups(box);
            await box
                .locator('.demo-panel :is(input, select, button, summary):visible')
                .last()
                .focus();
            const hidden: string[] = [];
            let stops = 0;
            for (;;) {
                const stop = await box.evaluate((frame) => {
                    const control = document.activeElement!;
                    if (!control.closest('.demo-panel') || !frame.contains(control))
                        return undefined;
                    const { top } = control.getBoundingClientRect();
                    const stage = frame.querySelector('.demo-stage')!.getBoundingClientRect();
                    return { name: control.id, isHidden: top < stage.bottom };
                });
                if (!stop) break;
                stops += 1;
                if (stop.isHidden) hidden.push(stop.name);
                await page.keyboard.press('Shift+Tab');
            }

            expect(stops).toBeGreaterThan(20);
            expect(hidden).toEqual([]);
        });

    test('docs/playground: a date field shows the hour of the card', async ({ page }) => {
        await openLive(page, '/components/card-event-lite.html');
        const box = page.getByRole('group', { name: 'Playground of UiCardEventLite' });
        await openGroups(box);
        const date = box.locator('input[type="datetime-local"]').first();

        await expect(date).toHaveValue('2030-08-14T19:00');

        await date.fill('2030-08-15T20:30');

        await expect(box.locator('.demo-code code')).toContainText('date="2030-08-15T20:30"');
        await expect(date).toHaveValue('2030-08-15T20:30');
    });

    test('docs/playground: the parts of a choice start chosen, so that their look shows', async ({
        page
    }) => {
        await openLive(page, '/components/input-choice.html');
        for (const name of ['Checkbox', 'Radio', 'RadioGroup', 'Card', 'Segmented', 'Rating'])
            await expect(
                page
                    .getByRole('group', { name: `Playground of UiInputChoice${name}`, exact: true })
                    .locator('.demo-live input:checked')
            ).toHaveCount(1);
    });

    test('docs/playground: names what the types refuse together @engines', async ({ page }) => {
        await openLive(page, '/components/button-expressive.html');
        const box = page.getByRole('group', { name: 'Playground of UiButtonExpressive' });
        const clash = box.getByText('the types refuse it');

        await expect(clash).toHaveCount(0);

        await word(box, 'size', 'xs').check();

        // Beside both of them.
        await expect(clash).toHaveCount(2);
        await expect(clash.first()).toContainText('Not with effect');

        await box.getByRole('button', { name: 'Reset' }).click();

        await expect(clash).toHaveCount(0);
    });

    test('docs/playground: a group that takes several values holds a list', async ({ page }) => {
        await openLive(page, '/components/button.html');
        const box = page.getByRole('group', { name: 'Playground of UiButtonGroup' });
        const printed = box.locator('.demo-code code');

        await expect(printed).toContainText("ref<string | null>('left')");

        await openGroups(box);
        await word(box, 'multiple', 'yes').check();
        await box.locator('.demo-live').getByRole('button').last().click();

        await expect(printed).toContainText(/ref<string\[\]>\(\['left', '\w+'\]\)/);
        await expect(box.locator('.demo-live [aria-pressed=true]')).toHaveCount(2);
    });

    test('docs/playground: `multiple` brings no value where the component has none', async ({
        page
    }) => {
        await openLive(page, '/components/disclosure.html');
        const box = page.getByRole('group', { name: 'Playground of UiDisclosureGroup' });
        const printed = box.locator('.demo-code code');
        await openGroups(box);
        await field(box, 'multiple').check();

        await expect(printed).toContainText('multiple');
        await expect(printed).not.toContainText('model-value');
    });

    test('docs/playground: an emptied text is unset @engines', async ({ page }) => {
        await openLive(page, FIXTURE);
        await openGroups(playground(page));
        const label = field(playground(page), 'label');
        await label.fill('Say "hi"');

        await expect(live(page)).toHaveAttribute('aria-label', 'Say "hi"');
        await expect(code(page)).toContainText('label="Say &quot;hi&quot;"');

        await label.fill('');

        await expect(live(page)).not.toHaveAttribute('aria-label');
        await expect(code(page)).not.toContainText('label');
    });

    for (const typed of ['12.05', '-0.5', '0.05', '1.50'])
        test(`docs/playground: a number field takes ${typed} key by key @engines`, async ({
            page
        }) => {
            await openLive(page, '/components/card-countdown.html');
            const box = playground(page, 'UiCardCountdownUnit');
            await openGroups(box);
            const value = field(box, 'value');
            await value.focus();
            await page.keyboard.press('ControlOrMeta+a');
            // A pause after each key, as a reader makes it: the page draws again in between.
            await page.keyboard.type(typed, { delay: 50 });

            await expect(value).toHaveValue(typed);
            await expect(box.locator('.demo-code code')).toContainText(`:value="${Number(typed)}"`);

            await value.blur();

            // Done, it is the number as the component has it.
            await expect(value).toHaveValue(String(Number(typed)));
        });

    test('docs/playground: half a number says nothing, and is gone with the focus @engines', async ({
        page
    }) => {
        await openLive(page, '/components/card-countdown.html');
        const box = playground(page, 'UiCardCountdownUnit');
        await openGroups(box);
        const value = field(box, 'value');
        const before = await value.inputValue();
        const code = await box.locator('.demo-code code').textContent();
        await value.focus();
        await page.keyboard.press('ControlOrMeta+a');
        await page.keyboard.press('-');

        await expect(box.locator('.demo-code code')).toHaveText(code!);

        await value.blur();

        await expect(value).toHaveValue(before);
        expect(await value.evaluate((input: HTMLInputElement) => input.validity.badInput)).toBe(
            false
        );
    });

    test('docs/playground: a text the component needs can be emptied and typed anew @engines', async ({
        page
    }) => {
        await openLive(page, '/components/button.html');
        const box = playground(page, 'UiButtonGroup');
        await openGroups(box);
        const label = field(box, 'label');
        const before = await label.inputValue();
        await label.focus();
        await page.keyboard.press('ControlOrMeta+a');
        await page.keyboard.press('Backspace');

        // The component has its first value again, and the empty field says so.
        await expect(label).toHaveValue('');
        await expect(label).toHaveAttribute('placeholder', before);

        await page.keyboard.type('New');

        await expect(label).toHaveValue('New');
        await expect(box.locator('.demo-code code')).toContainText('label="New"');

        await page.keyboard.press('ControlOrMeta+a');
        await page.keyboard.press('Backspace');
        await label.blur();

        await expect(label).toHaveValue(before);
    });

    test('docs/playground: an empty field says what unset means, on every page', async ({
        page
    }) => {
        test.setTimeout(120_000);
        const silent: string[] = [];
        let empty = 0;
        for (const address of pagesWhere((text) => text.includes('<Playground '))) {
            await openLive(page, address);
            const fields = await page
                .locator('.demo-field:is([type=text], [type=number])')
                .evaluateAll((all) =>
                    (all as HTMLInputElement[])
                        .filter(({ value }) => value === '')
                        .map((one) => ({
                            says: one.placeholder,
                            name: `${one.closest('.demo')!.getAttribute('aria-label')} ${one.closest('.demo-control')!.querySelector('.demo-control-name')!.textContent}`
                        }))
                );
            empty += fields.length;
            silent.push(
                ...fields.filter(({ says }) => !says.startsWith('unset')).map(({ name }) => name)
            );
        }

        expect(empty).toBeGreaterThan(50);
        expect(silent).toEqual([]);
    });

    test('docs/playground: a slider starts where the component is @engines', async ({ page }) => {
        await openLive(page, FIXTURE);
        const box = playground(page);
        await openGroups(box);
        const padding = field(box, 'padding');

        await expect(padding).toHaveValue('8');
        await expect(padding).toHaveAttribute('aria-valuetext', 'unset: 8px');
        await expect(code(page)).not.toContainText('vars');

        await padding.fill('16');
        await field(box, 'main-color').fill('#ff0000');

        await expect(live(page)).toHaveCSS('--button-padding', '16px');
        await expect(code(page)).toContainText(
            `:vars="{ padding: '16px', 'main-color': '255 0 0' }"`
        );

        await box.getByRole('button', { name: 'Unset padding' }).click();

        await expect(padding).toBeFocused();
        await expect(padding).toHaveValue('8');
        await expect(code(page)).toContainText(`:vars="{ 'main-color': '255 0 0' }"`);

        await box.getByRole('button', { name: 'Unset main-color' }).click();

        await expect(code(page)).toContainText('<UiFixture>');
    });

    test('docs/playground: from a control to the copied code by keyboard', async ({
        page,
        context
    }) => {
        await context.grantPermissions(['clipboard-read', 'clipboard-write']);
        await openLive(page, FIXTURE);
        await word(playground(page), 'size', 'md (default)').focus();
        await page.keyboard.press('ArrowRight');

        await expect(code(page)).toContainText('size="lg"');

        const copy = playground(page).getByRole('button', { name: 'Copy Code' });
        for (let press = 0; press < 80; press += 1) {
            await page.keyboard.press('Tab');
            if (await copy.evaluate((button) => button === document.activeElement)) break;
            // Whatever has the focus on the way shows it.
            const { outline, shadow } = await page.evaluate(() => {
                const style = getComputedStyle(document.activeElement!);
                return { outline: style.outlineStyle, shadow: style.boxShadow };
            });
            expect(`${outline} ${shadow}`).not.toBe('none none');
        }

        await expect(copy).toBeFocused();

        await page.keyboard.press('Enter');

        await expect
            .poll(() => page.evaluate(() => navigator.clipboard.readText()))
            .toBe(await code(page).textContent());
    });

    test('docs/playground: a group says what is in it and how much is set @engines', async ({
        page
    }) => {
        await openLive(page, '/components/button.html');
        const box = playground(page, 'UiButton');
        const group = (title: string): Locator =>
            box.locator('details').filter({ has: page.getByText(title, { exact: true }) });

        // The first one is open, the others name what they hold.
        await expect(group('Look')).toHaveAttribute('open');
        await expect(group('State')).not.toHaveAttribute('open');
        await expect(group('State').locator('.demo-group-names')).toHaveText(
            /^active, pressed, current/
        );
        await expect(group('Look').locator('summary')).toContainText('1 set');

        await word(box, 'size', 'lg').check();

        await expect(group('Look').locator('summary')).toContainText('2 set');

        await word(box, 'size', 'md (default)').check();

        await expect(group('Look').locator('summary')).toContainText('1 set');

        await group('State').locator('summary').click();

        await expect(field(box, 'pressed')).toBeVisible();
        await expect(group('State').locator('.demo-group-set')).toHaveCount(0);

        await box.getByRole('switch', { name: 'disabled' }).check();

        await expect(group('State').locator('summary')).toContainText('1 set');
    });

    test('docs/playground: a small panel is open, but for what is rarely asked', async ({
        page
    }) => {
        await openLive(page, '/components/progression-gear.html');
        const groups = page
            .getByRole('group', { name: /^Playground/ })
            .first()
            .locator('details');
        const states = await groups.evaluateAll((all) =>
            all.map((group) => ({
                title: group.querySelector('.demo-group-name')!.textContent,
                isOpen: (group as HTMLDetailsElement).open
            }))
        );

        expect(states.length).toBeGreaterThan(2);
        for (const { title, isOpen } of states)
            expect(isOpen, title).toBe(!['Variables', 'Not here'].includes(title));
    });

    test('docs/playground: the word in force has an outline, the chosen one is filled @engines', async ({
        page
    }) => {
        await openLive(page, FIXTURE);
        const box = playground(page);
        const look = (name: string): Promise<{ border: string; ground: string }> =>
            word(box, 'size', name)
                .locator('..')
                .evaluate((drawn) => {
                    const { borderTopColor, backgroundColor } = getComputedStyle(drawn);
                    return { border: borderTopColor, ground: backgroundColor };
                });
        const other = await look('xs');
        const inForce = await look('md (default)');

        expect(inForce.border).not.toBe(other.border);
        expect(inForce.ground).toBe(other.ground);

        await word(box, 'size', 'lg').check();
        const chosen = await look('lg');

        expect(chosen.ground).not.toBe(other.ground);
        expect(await look('md (default)')).toEqual(other);
        await expect(control(box, 'size').locator('.demo-control-name')).toHaveCSS(
            'font-weight',
            '600'
        );
    });

    test('docs/playground: a field and a variable say what happens without them', async ({
        page
    }) => {
        await openLive(page, '/components/card-event-lite.html');
        const box = playground(page, 'UiCardEventLite');
        await openGroups(box);

        await expect(field(box, 'timeZone')).toHaveAttribute('placeholder', 'unset: UTC');
    });

    test('docs/playground: the whole panel by keyboard @engines', async ({ page }) => {
        await openLive(page, FIXTURE);
        const box = playground(page);
        await word(box, 'variant', 'filled (default)').focus();
        await page.keyboard.press('ArrowRight');

        await expect(code(page)).toContainText('variant="');

        await page.keyboard.press('ArrowLeft');

        await expect(code(page)).not.toContainText('variant="');

        // The word shows the focus of its unseen radio.
        await expect(word(box, 'variant', 'filled (default)').locator('..')).toHaveCSS(
            'outline-style',
            'solid'
        );

        const state = box.locator('summary', { hasText: 'State' });
        await state.focus();
        await page.keyboard.press('Enter');

        await expect(box.getByRole('switch', { name: 'disabled' })).toBeVisible();

        await box.getByRole('switch', { name: 'disabled' }).focus();
        await page.keyboard.press('Space');

        await expect(code(page)).toContainText('disabled');
    });
});

/** The panel as it is drawn: every property of every part, but the colour a round shows. */
const drawnPanel = (page: Page): Promise<string[]> =>
    page
        .locator('.demo-panel')
        .first()
        .evaluate((panel) => {
            const parts = [panel, ...panel.querySelectorAll('*')];
            return parts.flatMap((part) =>
                [null, '::before'].map((pseudo) => {
                    const style = getComputedStyle(part, pseudo);
                    const own = part.matches('.demo-round')
                        ? new Set(['background-color'])
                        : new Set();
                    return [...style]
                        .filter((name) => !name.startsWith('--') && !own.has(name))
                        .map(
                            (name) =>
                                `${part.getAttribute('class')} ${name}: ${style.getPropertyValue(name)}`
                        )
                        .join('\n');
                })
            );
        });

test.describe('the panel is not drawn by what it shows', () => {
    test.beforeEach(async ({ page }) => {
        await openLive(page, '/components/card.html');
        await openGroups(playground(page, 'UiCard'));
        // The start of the sliders is measured then; the picture is replaced below, and says no more.
        await playground(page, 'UiCard')
            .locator('.demo-live')
            .evaluate((stage) => stage.replaceChildren());
        // The empty stage is measured anew, and with it the room above a control with the focus.
        await expect
            .poll(() =>
                playground(page, 'UiCard').evaluate((box) => {
                    const stage = box.querySelector<HTMLElement>('.demo-stage')!;
                    return box.style.getPropertyValue('--held') === `${stage.offsetHeight}px`;
                })
            )
            .toBe(true);
    });

    for (const [name, css] of [
        [
            'a loud theme on `:root`',
            ':root { --primary: 255 0 0; --secondary: 0 255 0; --surface: 255 0 255; --on-surface: 255 255 0; --button-padding: 40px; --input-padding: 40px; --card-padding: 40px }'
        ],
        ['a rule for our own button', '.button { display: none; padding: 40px }']
    ])
        test(`docs/playground: ${name} changes nothing in it @engines`, async ({ page }) => {
            const before = await drawnPanel(page);
            await page.addStyleTag({ content: css });

            expect(before.length).toBeGreaterThan(400);
            expect(await drawnPanel(page)).toEqual(before);
        });

    test('docs/playground: nor does taking css-ui away', async ({ page }) => {
        const before = await drawnPanel(page);
        const text = ['css-ui.css', 'roles.css']
            .map((file) =>
                readFileSync(path.join(ROOT, 'node_modules/@guebbit/css-ui/dist', file), 'utf8')
            )
            .join('\n');
        const taken = await page.evaluate((cssUi) => {
            const sheet = new CSSStyleSheet();
            sheet.replaceSync(cssUi);
            // The build writes a value in a shorter way, never a selector. `:root` is VitePress's too.
            // eslint-disable-next-line unicorn/consistent-function-scoping -- the page knows only what is in here
            const keyOf = (rule: CSSRule): string =>
                rule instanceof CSSStyleRule && !/:root|\.dark/.test(rule.selectorText)
                    ? rule.selectorText
                    : rule.cssText;
            const theirs = new Set([...sheet.cssRules].map((rule) => keyOf(rule)));
            const found = new Set<string>();
            for (const one of document.styleSheets)
                for (let index = one.cssRules.length - 1; index >= 0; index -= 1) {
                    const key = keyOf(one.cssRules[index]);
                    if (!theirs.has(key)) continue;
                    found.add(key);
                    one.deleteRule(index);
                }
            return found.size / theirs.size;
        }, text);

        expect(taken).toBeGreaterThan(0.9);
        expect(await drawnPanel(page)).toEqual(before);
    });
});

test.describe('in the colours of the system', () => {
    test('docs/playground: a word says whether it is in force, chosen or neither @engines', async ({
        page,
        browserName
    }) => {
        test.skip(browserName === 'webkit', 'Safari has no forced colours');
        await page.emulateMedia({ forcedColors: 'active' });
        await openLive(page, FIXTURE);
        const box = playground(page);
        await word(box, 'size', 'lg').check();
        const look = (prop: string, name: string): Promise<string> =>
            word(box, prop, name)
                .locator('..')
                .evaluate((drawn) => {
                    const { borderTopWidth, borderTopColor, backgroundColor } =
                        getComputedStyle(drawn);
                    return [borderTopWidth, borderTopColor, backgroundColor].join(' ');
                });
        const looks = await Promise.all([
            look('size', 'xs'),
            look('size', 'lg'),
            look('variant', 'filled (default)')
        ]);

        expect(new Set(looks).size).toBe(3);

        await openGroups(box);

        await expect(box.getByRole('switch', { name: 'disabled' })).toHaveCSS('appearance', 'auto');
    });
});

test('docs/playground: nothing slides for who asked for less motion @engines', async ({ page }) => {
    await openLive(page, FIXTURE);
    const knob = (): Promise<string> =>
        playground(page)
            .locator('.demo-boolean input')
            .first()
            .evaluate((input) => getComputedStyle(input, '::before').transitionDuration);

    expect(await knob()).toBe('0.12s');

    await page.emulateMedia({ reducedMotion: 'reduce' });

    await expect.poll(knob).toBe('0s');
});

/** The pages with a playground. */
const PAGES = pagesWhere((text) => /^<Playground /m.test(text));

test('docs/playground: every page is asked', () => {
    expect(PAGES.length).toBeGreaterThan(70);
});

/** What sticks out of a panel, or is too small for a finger. */
const problemsOf = (page: Page): Promise<string[]> =>
    page.locator('.demo-panel').evaluateAll((panels) => {
        const found: string[] = [];
        const { scrollWidth, clientWidth } = document.documentElement;
        if (scrollWidth > clientWidth) found.push('the page scrolls sideways');
        for (const panel of panels) {
            const { right } = panel.getBoundingClientRect();
            for (const part of panel.querySelectorAll('.demo-control, .demo-word, .demo-field'))
                if (part.getBoundingClientRect().right > right + 0.5)
                    found.push(`${part.textContent.trim()} sticks out`);
            for (const target of panel.querySelectorAll(
                '.demo-word, .demo-boolean > label, .demo-field, button, summary, .demo-variable input'
            )) {
                const { width: across, height } = target.getBoundingClientRect();
                if (across < 24 || height < 24)
                    found.push(`${target.textContent.trim()} is ${across} by ${height}`);
            }
        }
        return found;
    });

// A test for each width: together they ran out of time on a busy computer.
for (const address of PAGES)
    for (const [width, colorScheme] of [
        [1360, 'light'],
        [390, 'dark']
    ] as const)
        test(`docs/playground: every panel open, ${width} wide, ${address}`, async ({ page }) => {
            await page.setViewportSize({ width, height: 844 });
            // The panels are judged, not the components. This browser draws as often as it can: a wall
            // that moves took two processors for itself, 1,900 pictures a second, and ran out of time.
            await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
            await openLive(page, address);
            await openGroups(page.locator('body'));

            expect(await problemsOf(page)).toEqual([]);

            for (const panel of await page.locator('.demo-panel').all())
                expect(await runAxe(panel)).toEqual([]);
        });
