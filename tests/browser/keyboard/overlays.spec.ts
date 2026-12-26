/**
 * What all boxes that open have in common, as an app and its user have it, in the three engines:
 * `open` kept in the address, a closing the app refuses, where the focus goes, and tooltips beside
 * other boxes. One spec for all, so that a new box has one line to add.
 */
import type { Locator, Page } from '@playwright/test';
import { expect, test } from '../../support/browser/index';
import type { OverlayBox, OverlayScene } from '../page/overlay-samples';

/** The samples as the page's server knows them. */
const MODULE = '/tests/browser/page/overlay-samples.tsx';

/** What the module gives. */
type Samples = typeof import('../page/overlay-samples');

const showInAddress = (page: Page, kind: OverlayBox): Promise<void> =>
    page.evaluate(
        async ([module, asked]) => ((await import(module)) as Samples).showInAddress(asked),
        [MODULE, kind] as const
    );

const showRefusing = (page: Page, kind: OverlayBox): Promise<void> =>
    page.evaluate(
        async ([module, asked]) => ((await import(module)) as Samples).showRefusing(asked),
        [MODULE, kind] as const
    );

const showScene = (page: Page, scene: OverlayScene): Promise<void> =>
    page.evaluate(async ([module, asked]) => ((await import(module)) as Samples).showScene(asked), [
        MODULE,
        scene
    ] as const);

const readLog = (page: Page): Promise<string[]> => page.evaluate(() => globalThis.overlayPage.log);

const named = (page: Page, name: string): Locator =>
    page.getByRole('button', { name, exact: true });

/** Longer than a tooltip waits before it opens or closes, and than any answer of the app. */
const waitLong = (page: Page): Promise<void> => page.waitForTimeout(700);

/** Moves the pointer to the middle of something, or to where nothing is. */
const pointAt = async (page: Page, element?: Locator): Promise<void> => {
    const box = await element?.boundingBox();
    if (!box) return page.mouse.move(1200, 700);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 3 });
};

/** Which of these boxes are open. */
const openOnes = (page: Page, ...ids: string[]): Promise<string[]> =>
    page.evaluate(
        (asked) => asked.filter((id) => document.querySelector(`#${id}`)?.matches(':popover-open')),
        ids
    );

const isDialog = (kind: string): boolean => kind.startsWith('dialog');

test.describe('`open` in the address of the page', { tag: '@engines' }, () => {
    for (const kind of [
        'popover',
        'popover-comic',
        'dropdown',
        'dropdown-signs',
        'dialog',
        'dialog-envelope',
        'disclosure',
        'disclosure-fold',
        'list as details',
        'list as popover'
    ] as const)
        test(`${kind}: it opens once and closes once, and the app hears each once`, async ({
            page
        }) => {
            await showInAddress(page, kind);
            const opener = kind.startsWith('list')
                ? page.locator('.input-select-toggle')
                : page.locator('button, summary').filter({ hasText: /^Open$/ });
            await opener.press('Enter');
            await waitLong(page);
            if (isDialog(kind)) await named(page, 'Fine').press('Enter');
            else await opener.press('Enter');
            await waitLong(page);

            const log = await readLog(page);
            expect(log.filter((line) => /^(?:told|close )/.test(line))).toEqual(
                isDialog(kind)
                    ? ['told true', 'told false', 'close ok']
                    : ['told true', 'told false']
            );
            expect(log.filter((line) => /^(?:open|closed)$/.test(line))).toEqual([
                'open',
                'closed'
            ]);
        });
});

test.describe('a closing the app refuses', { tag: '@engines' }, () => {
    for (const kind of [
        'popover',
        'popover-comic',
        'dropdown',
        'dropdown-signs',
        'dialog',
        'dialog-envelope'
    ] as const)
        test(`${kind}: the focus stays where the user was`, async ({ page }) => {
            await showRefusing(page, kind);
            await named(page, 'Open').press('Enter');
            const place = kind.startsWith('dropdown')
                ? page.getByRole('link', { name: 'Two' })
                : page.getByLabel('Name');
            await place.focus();
            if (!kind.startsWith('dropdown')) await page.keyboard.type('Nora');
            await page.keyboard.press('Escape');

            await expect.poll(() => readLog(page)).toContain('told false');
            await waitLong(page);
            await expect(place).toBeVisible();
            await expect(place).toBeFocused();
            if (kind.startsWith('dropdown')) return;
            await page.keyboard.type(' B');
            await expect(place).toHaveValue('Nora B');
        });

    for (const kind of ['dialog', 'popover'] as const)
        test(`${kind}: also after a click beside it`, async ({ page }) => {
            await showRefusing(page, kind);
            await named(page, 'Open').press('Enter');
            const place = page.getByLabel('Name');
            await place.fill('Nora');
            await page.mouse.click(5, 700);

            await expect.poll(() => readLog(page)).toContain('told false');
            await waitLong(page);
            await expect(place).toBeFocused();
        });
});

test.describe('the focus goes back', { tag: '@engines' }, () => {
    for (const { how, leave } of [
        { how: 'closed together', leave: 'Save and close' },
        { how: 'taken away together', leave: 'Leave' }
    ])
        test(`from two dialogs ${how}`, async ({ page }) => {
            await showScene(page, 'two dialogs');
            const opener = named(page, 'Open');
            await opener.press('Enter');
            await named(page, 'Next').press('Enter');
            await named(page, leave).press('Enter');

            await expect(page.locator('dialog[open]')).toHaveCount(0);
            await expect(opener).toBeFocused();
        });

    for (const { opener, action } of [
        { opener: 'More', action: 'Delete' },
        { opener: 'List', action: 'Delete it' }
    ])
        test(`from a dialog to the button of the box it was opened in: ${opener}`, async ({
            page
        }) => {
            await showScene(page, 'dialog of a popover');
            await named(page, opener).press('Enter');
            await named(page, action).press('Enter');
            await expect(page.getByRole('dialog', { name: 'Sure?' })).toBeVisible();
            await page.keyboard.press('Escape');

            await expect(page.locator('dialog')).toBeHidden();
            await expect(named(page, opener)).toBeFocused();
        });

    test('from a dialog, through a popover, to the button of the list', async ({ page }) => {
        await showScene(page, 'popover of an entry');
        await named(page, 'Menu').press('Enter');
        await named(page, 'Share').press('Enter');
        await named(page, 'Delete').press('Enter');
        await expect(page.getByRole('dialog', { name: 'Sure?' })).toBeVisible();
        await page.keyboard.press('Escape');

        await expect(page.locator('dialog')).toBeHidden();
        await expect(named(page, 'Menu')).toBeFocused();
    });
});

test('@engines a popover opened by an entry of a list can be written in', async ({ page }) => {
    await showScene(page, 'popover of an entry');
    await named(page, 'Menu').click();
    await named(page, 'Share').click();
    const field = page.getByLabel('Name');
    await field.click();
    await page.keyboard.type('Nora');

    await expect(field).toHaveValue('Nora');
    await expect(field).toBeFocused();
    expect(await openOnes(page, 'menu', 'share')).toEqual(['menu', 'share']);

    await page.keyboard.press('Escape');
    await expect(named(page, 'Share')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(named(page, 'Menu')).toBeFocused();
    expect(await openOnes(page, 'menu', 'share')).toEqual([]);
});

test('@engines Tab out of the popover an entry has opened closes the list too', async ({
    page
}) => {
    await showScene(page, 'popover of the last entry');
    await named(page, 'Menu').click();
    await named(page, 'Share').click();
    const field = page.getByLabel('Name');
    await field.click();
    await page.keyboard.press('Shift+Tab');
    expect(await openOnes(page, 'menu', 'share')).toEqual(['menu', 'share']);

    await field.click();
    await page.keyboard.press('Tab');
    await expect(named(page, 'After')).toBeFocused();
    expect(await openOnes(page, 'menu', 'share')).toEqual([]);
});

/** Makes the browser one that has never heard of `popover="hint"`. */
const forgetHint = (page: Page): Promise<void> =>
    page.evaluate(() => {
        const own = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'popover')!;
        Object.defineProperty(HTMLElement.prototype, 'popover', {
            ...own,
            get(this: HTMLElement) {
                const kind = own.get!.call(this) as string | null;
                return kind === 'hint' ? 'manual' : kind;
            }
        });
    });

for (const knows of [true, false])
    test.describe(
        `a tooltip, \`hint\` ${knows ? 'as the browser has it' : 'unknown'}`,
        { tag: '@engines' },
        () => {
            test.beforeEach(async ({ page }) => {
                if (!knows) await forgetHint(page);
                await showScene(page, 'menu and hints');
            });

            test('leaves the menu of its own button open; Escape closes one at a time', async ({
                page
            }) => {
                await pointAt(page, named(page, 'Menu'));
                await page.mouse.down();
                await page.mouse.up();
                await waitLong(page);
                expect(await openOnes(page, 'menu', 'hint')).toContain('menu');

                // Away and back: now the tooltip opens beside the menu.
                await pointAt(page);
                await waitLong(page);
                await pointAt(page, named(page, 'Menu'));
                await waitLong(page);
                expect(await openOnes(page, 'menu', 'hint')).toEqual(['menu', 'hint']);

                await page.keyboard.press('Escape');
                await expect.poll(() => openOnes(page, 'menu', 'hint')).toEqual(['menu']);
                await page.keyboard.press('Escape');
                await expect.poll(() => openOnes(page, 'menu', 'hint')).toEqual([]);
            });

            test('leaves a popover open that is being filled in', async ({ page }) => {
                await named(page, 'Form').click();
                await page.getByLabel('Name').fill('Nora');
                await pointAt(page, named(page, 'Other'));
                await waitLong(page);
                expect(await openOnes(page, 'form', 'other')).toEqual(['form', 'other']);

                await pointAt(page);
                await waitLong(page);
                expect(await openOnes(page, 'form', 'other')).toEqual(['form']);
                await expect(page.getByLabel('Name')).toBeFocused();
            });

            test('never stands beside another tooltip, nor in front of a new menu', async ({
                page
            }) => {
                await named(page, 'Other').press('Enter');
                await expect.poll(() => openOnes(page, 'other')).toEqual(['other']);
                await pointAt(page, named(page, 'Menu'));
                await waitLong(page);
                expect(await openOnes(page, 'hint', 'other')).toEqual(['hint']);

                await page.keyboard.press('Escape');
                await named(page, 'Other').press('Enter');
                await expect.poll(() => openOnes(page, 'other')).toEqual(['other']);
                await named(page, 'Form').press('Enter');
                await expect.poll(() => openOnes(page, 'form', 'other')).toEqual(['form']);
            });

            test('goes by a press outside, by its button, and by Escape', async ({ page }) => {
                const button = named(page, 'Other');
                const press = async (at?: Locator) => {
                    await pointAt(page, at);
                    await page.mouse.down();
                    await page.mouse.up();
                };
                await press(button);
                await expect.poll(() => openOnes(page, 'other')).toEqual(['other']);
                await page.locator('#other').evaluate(async (box) => {
                    await Promise.all(box.getAnimations().map(({ finished }) => finished));
                });
                await press(page.locator('#other'));
                expect(await openOnes(page, 'other')).toEqual(['other']);
                await press();
                await expect.poll(() => openOnes(page, 'other')).toEqual([]);

                await press(button);
                // The pointer on it wants it too, a moment later.
                await waitLong(page);
                expect(await openOnes(page, 'other')).toEqual(['other']);
                await press(button);
                await expect.poll(() => openOnes(page, 'other')).toEqual([]);

                await pointAt(page);
                await button.press('Enter');
                await expect.poll(() => openOnes(page, 'other')).toEqual(['other']);
                await page.keyboard.press('Escape');
                await expect.poll(() => openOnes(page, 'other')).toEqual([]);
            });
        }
    );

test.describe('a tooltip whose button', { tag: '@engines' }, () => {
    test('is disabled under the pointer goes when the pointer does', async ({ page }) => {
        await showScene(page, 'hint of a button that goes');
        const button = named(page, 'Save');
        await pointAt(page, button);
        await waitLong(page);
        expect(await openOnes(page, 'hint')).toEqual(['hint']);
        // Not by a press, which would close it.
        await page.evaluate(() => {
            globalThis.overlayPage.state.isOff = true;
        });
        await expect(button).toBeDisabled();
        await pointAt(page);
        await waitLong(page);
        expect(await openOnes(page, 'hint')).toEqual([]);

        await page.evaluate(() => {
            globalThis.overlayPage.state.isOff = false;
        });
        await pointAt(page, button);
        await waitLong(page);
        expect(await openOnes(page, 'hint')).toEqual(['hint']);
    });

    test('is taken away goes too', async ({ page }) => {
        await showScene(page, 'hint of a button that goes');
        await pointAt(page, named(page, 'Save'));
        await waitLong(page);
        expect(await openOnes(page, 'hint')).toEqual(['hint']);
        await page.evaluate(() => {
            globalThis.overlayPage.state.isThere = false;
        });
        await pointAt(page);
        await waitLong(page);
        expect(await openOnes(page, 'hint')).toEqual([]);
    });

    test('is disabled from the start does not open', async ({ page }) => {
        await showScene(page, 'hint of a button that goes');
        await page.evaluate(() => {
            globalThis.overlayPage.state.isOff = true;
        });
        await expect(named(page, 'Save')).toBeDisabled();
        await pointAt(page, named(page, 'Save'));
        await waitLong(page);
        expect(await openOnes(page, 'hint')).toEqual([]);
    });
});

/** What the app holds of one of the two. */
const isOpen = (page: Page, which: 'isOpen' | 'isSecondOpen'): Promise<boolean> =>
    page.evaluate((asked) => globalThis.overlayPage.state[asked], which);

for (const knows of [true, false])
    test.describe(
        `a dialog that is not modal, \`closedby\` ${knows ? 'as the browser has it' : 'unknown'}`,
        { tag: '@engines' },
        () => {
            test.beforeEach(async ({ page }) => {
                if (!knows)
                    await page.evaluate(() => {
                        Reflect.deleteProperty(HTMLDialogElement.prototype, 'closedBy');
                    });
                await showScene(page, 'not modal');
                // The browser itself must not know it either.
                if (!knows)
                    await page.locator('dialog').evaluateAll((dialogs) => {
                        for (const dialog of dialogs) dialog.removeAttribute('closedby');
                    });
            });

            test('`any`: a click outside closes it, a press from inside does not', async ({
                page
            }) => {
                const turn = named(page, 'Turn');
                const dialog = page.getByRole('dialog', { name: 'Any' });
                await turn.click();
                await expect(dialog).toBeVisible();

                await pointAt(page, dialog.getByLabel('Name'));
                await page.mouse.down();
                await page.mouse.move(5, 700);
                await page.mouse.up();
                await waitLong(page);
                expect(await isOpen(page, 'isOpen')).toBe(true);

                await page.mouse.click(5, 700);
                await expect(dialog).toBeHidden();
                expect(await isOpen(page, 'isOpen')).toBe(false);

                // The button that turns it does not open it again.
                await turn.press('Enter');
                await expect(dialog).toBeVisible();
                await turn.click();
                await waitLong(page);
                expect(await isOpen(page, 'isOpen')).toBe(false);
            });

            test('Escape closes one thing: the box inside, then the dialog', async ({ page }) => {
                await named(page, 'Turn').press('Enter');
                await named(page, 'Inner').press('Enter');
                await expect.poll(() => openOnes(page, 'in')).toEqual(['in']);
                await page.keyboard.press('Escape');
                await expect.poll(() => openOnes(page, 'in')).toEqual([]);
                await waitLong(page);
                expect(await isOpen(page, 'isOpen')).toBe(true);
                await page.keyboard.press('Escape');
                await expect.poll(() => isOpen(page, 'isOpen')).toBe(false);
            });

            test('Escape closes the last one opened, wherever the focus is', async ({ page }) => {
                await named(page, 'Turn').press('Enter');
                await page.evaluate(() => {
                    globalThis.overlayPage.state.isSecondOpen = true;
                });
                await expect(page.getByRole('dialog', { name: 'Escape' })).toBeVisible();
                await page.evaluate(() => (document.activeElement as HTMLElement).blur());
                await page.keyboard.press('Escape');
                await expect.poll(() => isOpen(page, 'isSecondOpen')).toBe(false);
                expect(await isOpen(page, 'isOpen')).toBe(true);
                await page.keyboard.press('Escape');
                await expect.poll(() => isOpen(page, 'isOpen')).toBe(false);
            });
        }
    );

for (const isPopover of [false, true])
    test(`@engines a list in a dialog, ${isPopover ? 'as a popover is seen whole' : 'cut by it, says what to do'}`, async ({
        page
    }) => {
        await page.evaluate(() => {
            // Expected here; any other warning fails the test.
            const { warn } = console;
            Object.assign(console, {
                warn: (text: string) => {
                    if (text.includes('UiInputSelectList')) globalThis.overlayPage.log.push(text);
                    else warn(text);
                }
            });
        });
        await showScene(page, 'list in a dialog');
        await page.evaluate((asked) => {
            globalThis.overlayPage.state.isSecondOpen = asked;
            globalThis.overlayPage.state.isOpen = true;
        }, isPopover);
        await page.locator('.input-select-toggle').press('Enter');
        await waitLong(page);

        expect(await readLog(page)).toEqual(
            isPopover
                ? []
                : [
                      '[vue-ui] UiInputSelectList: the dialog around it cuts the open list: set `popover`.'
                  ]
        );
        // What a part around it cuts does not count as seen.
        const list = page.locator('.input-select-list');
        if (isPopover) await expect(list).toBeInViewport({ ratio: 1 });
        else await expect(list).not.toBeInViewport({ ratio: 1 });
    });
