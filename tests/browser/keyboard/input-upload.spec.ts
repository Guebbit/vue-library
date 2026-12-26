/**
 * The file controls as a user has them: files by the browser's window, by drop and by paste, what
 * the app and the form then hold, what a stopped control refuses, and where the focus goes in the
 * list. jsdom has no `DataTransfer`, so only a browser can prove it.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Locator, Page } from '@playwright/test';
import type { UploadAction } from '../page/upload-samples';
import { expect, openExample, test } from '../../support/browser/index';
import { type SamplesServer, startSamplesServer } from '../../support/browser/samples-server';

/** A file for the browser's own window. */
const fileOf = (name: string, bytes = 3) => ({
    name,
    mimeType: name.endsWith('.png') ? 'image/png' : 'application/pdf',
    buffer: Buffer.alloc(bytes, 'x')
});

/** One pixel, a picture every browser draws. */
const PICTURE = {
    name: 'me.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        'base64'
    )
};

/** Fires drag events on an input, with files or with a text. Gives which were taken over. */
const drag = (
    input: Locator,
    names: readonly string[],
    types: readonly string[] = ['dragenter', 'dragover', 'drop']
): Promise<string[]> =>
    input.evaluate(
        (element, [files, events]) => {
            const data = new DataTransfer();
            for (const name of files)
                if (name === 'text') data.setData('text/plain', 'a text');
                else data.items.add(new File(['xxx'], name));
            return events.filter((type) => {
                const event = new DragEvent(type, {
                    bubbles: true,
                    cancelable: true,
                    dataTransfer: data
                });
                element.dispatchEvent(event);
                return event.defaultPrevented;
            });
        },
        [names, types] as const
    );

/** The names of the files in a native input. */
const nativeNames = (input: Locator): Promise<string[]> =>
    input.evaluate((element) =>
        [...((element as HTMLInputElement).files ?? [])].map(({ name }) => name)
    );

/** Counts how often the browser's window for files would open. */
const countWindows = (page: Page): { count: number } => {
    const seen = { count: 0 };
    page.on('filechooser', () => {
        seen.count += 1;
    });
    return seen;
};

test.describe('input-upload/ the examples', () => {
    test('one and several files reach the model', async ({ page }) => {
        await openExample(page, 'input-upload/vue-values');
        await page.getByLabel('Contract', { exact: true }).setInputFiles(fileOf('a.pdf'));
        await page
            .getByLabel('Photos', { exact: true })
            .setInputFiles([fileOf('b.png'), fileOf('c.png')]);

        await expect(page.getByLabel('Contract held')).toHaveText('a.pdf');
        await expect(page.getByLabel('Photos held')).toHaveText('b.png, c.png');
    });

    test('a click, Space and Enter open the window for files', async ({ page }) => {
        const stage = await openExample(page, 'input-upload/vue-zone');
        const windows = countWindows(page);
        await stage.getByText('Drop the posters here').click({ force: true });

        await expect.poll(() => windows.count).toBe(1);

        const input = page.getByLabel('Posters', { exact: true });
        await page.keyboard.press('Shift+Tab');
        await page.keyboard.press('Tab');
        await expect(input).toBeFocused();
        await page.keyboard.press('Space');

        await expect.poll(() => windows.count).toBe(2);

        await page.keyboard.press('Enter');

        await expect.poll(() => windows.count).toBe(3);
    });

    test('two dropped files are held, and the text knows of them before', async ({ page }) => {
        const stage = await openExample(page, 'input-upload/vue-zone');
        const input = page.getByLabel('Posters', { exact: true });
        await drag(input, ['a.png', 'b.png'], ['dragenter', 'dragover']);

        await expect(stage.getByText('Let go to add the files')).toBeVisible();

        await drag(input, ['a.png', 'b.png'], ['drop']);

        await expect(stage.getByText('Drop the posters here')).toBeVisible();
        await expect(page.getByLabel('Posters held')).toHaveText('a.png, b.png');
        expect(await nativeNames(input)).toEqual(['a.png', 'b.png']);
    });

    test('a refused file is told in the field, and a good one empties the line', async ({
        page
    }) => {
        const stage = await openExample(page, 'input-upload/vue-refused');
        const input = page.getByLabel('Passport scan');
        const held = page.getByLabel('Scan held');
        const error = stage.locator('.field-error');
        await input.setInputFiles(fileOf('good.pdf'));
        await drag(input, ['a.txt']);

        await expect(error).toHaveText('a.txt is not a PDF.');
        await expect(held).toHaveText('good.pdf');
        expect(await nativeNames(input)).toEqual(['good.pdf']);

        await drag(input, ['a.pdf', 'b.pdf']);

        await expect(error).toContainText('b.pdf is one of several');

        await input.setInputFiles(fileOf('big.pdf', 5_000_001));

        await expect(error).toHaveText('big.pdf is over 5 MB.');
        await expect(input).toHaveAttribute('aria-invalid', 'true');

        await input.setInputFiles(fileOf('small.pdf'));

        await expect(held).toHaveText('small.pdf');
        await expect(input).not.toHaveAttribute('aria-invalid');
    });

    test('an app that adds keeps the old files, in the input too', async ({ page }) => {
        await openExample(page, 'input-upload/vue-add');
        const input = page.getByLabel('Documents', { exact: true });
        await input.setInputFiles(fileOf('a.pdf'));
        await expect(page.getByLabel('Documents held')).toHaveText('a.pdf');
        await input.setInputFiles(fileOf('b.pdf'));

        await expect(page.getByLabel('Documents held')).toHaveText('a.pdf, b.pdf');
        await expect.poll(() => nativeNames(input)).toEqual(['a.pdf', 'b.pdf']);
    });

    test('a plain form asks for a file, sends what is held and nothing by itself', async ({
        page
    }) => {
        await openExample(page, 'input-upload/vue-form');
        const requests: string[] = [];
        page.on('request', (request) => requests.push(request.url()));
        const sent = page.getByLabel('Sent');
        await page.getByRole('button', { name: 'Apply' }).click();

        await expect(sent).toHaveText('nothing yet');

        await page.getByLabel('Letter').setInputFiles(fileOf('a.pdf'));
        await drag(page.getByLabel('Samples of your work'), ['b.pdf', 'c.pdf']);
        await page.getByRole('button', { name: 'Apply' }).click();

        await expect(sent).toHaveText('letter=a.pdf, sample=b.pdf, sample=c.pdf');

        await page.getByRole('button', { name: 'Start again' }).click();

        await expect(page.getByLabel('Held')).toHaveText('null');
        expect(await nativeNames(page.getByLabel('Letter'))).toEqual([]);
        expect(requests).toEqual([]);
    });

    test('a chosen picture shows at once, and no address is left', async ({ page }) => {
        await page.evaluate(() => {
            const alive = new Set<string>();
            const { createObjectURL, revokeObjectURL } = URL;
            URL.createObjectURL = (file) => {
                const address = createObjectURL.call(URL, file);
                alive.add(address);
                return address;
            };
            URL.revokeObjectURL = (address) => {
                alive.delete(address);
                revokeObjectURL.call(URL, address);
            };
            Object.assign(globalThis, { countAlive: () => alive.size });
        });
        const countAlive = (): Promise<number> => page.evaluate('countAlive()');
        const stage = await openExample(page, 'input-upload/vue-avatar');
        const input = page.getByLabel('Change your picture');
        const picture = stage.locator('img');
        await input.setInputFiles(PICTURE);

        await expect(picture).toHaveAttribute('src', /^blob:/);
        await expect(page.getByLabel('Picture held')).toHaveText('me.png');
        expect(await countAlive()).toBe(1);

        await input.setInputFiles({ ...PICTURE, name: 'other.png' });
        await expect(page.getByLabel('Picture held')).toHaveText('other.png');

        expect(await countAlive()).toBe(1);

        // A file that only says it is a picture: the old one is shown again.
        await input.setInputFiles(fileOf('no-picture.png'));

        await expect(picture).toHaveAttribute('src', '/art/input-upload-portrait.svg');

        await page.evaluate(() => globalThis.stage.clear());

        expect(await countAlive()).toBe(0);
    });

    test('the focus stays in the list: Retry, Stop, Remove, and the last one', async ({ page }) => {
        const stage = await openExample(page, 'input-upload/vue-list');
        await page.getByRole('button', { name: 'Retry walk-through' }).focus();
        await page.keyboard.press('Enter');

        await expect(page.getByRole('button', { name: 'Stop walk-through' })).toBeFocused();

        await page.keyboard.press('Space');

        await expect(page.getByRole('button', { name: 'Remove floor-plan.pdf' })).toBeFocused();

        await page.keyboard.press('Enter');

        const list = stage.getByRole('list');
        await expect(list).toBeFocused();
        await expect(list).toHaveAttribute('tabindex', '-1');

        await page.getByLabel('Add files').focus();

        await expect(list).not.toHaveAttribute('tabindex');
    });

    test('a file dropped on the zone becomes a row that is sent', async ({ page }) => {
        const stage = await openExample(page, 'input-upload/vue-list');
        const input = page.getByLabel('Add files');
        await drag(input, ['new.pdf']);
        const row = stage.getByRole('listitem').filter({ hasText: 'new.pdf' });

        await expect(row.getByRole('progressbar', { name: 'new.pdf' })).toBeVisible();
        await expect(row).toContainText('3 bytes · sent');
        await expect(page.getByRole('status')).toHaveText('2 of 3 sent');
        // The zone holds nothing, so the same file may come again.
        expect(await nativeNames(input)).toEqual([]);
    });
});

const MODULE = '/tests/browser/page/upload-samples.tsx';

type Samples = typeof import('../page/upload-samples');

/** The box around an input: css-ui makes the input of a zone far higher than what is seen of it. */
const boxOf = (input: Locator): Locator => input.locator('..');

const act = (page: Page, action: UploadAction): Promise<void> =>
    page.evaluate(
        async ([module, name]) => {
            const { actOnUploads } = (await import(module)) as Samples;
            await actOnUploads(name);
        },
        [MODULE, action] as const
    );

/** What the app holds, the native input holds, and the form sends. All three must be the same. */
const expectHeld = async (
    page: Page,
    name: 'one' | 'many' | 'kept' | 'picture',
    names: readonly string[]
): Promise<void> => {
    await expect
        .poll(() =>
            page.evaluate(
                async ([module, key]) => {
                    const { heldNames } = (await import(module)) as Samples;
                    const form = document.querySelector('form')!;
                    const input = form.elements.namedItem(key) as HTMLInputElement;
                    return {
                        app: heldNames(key),
                        native: [...(input.files ?? [])].map((file) => file.name),
                        // An empty file input sends one file without a name.
                        sent: new FormData(form)
                            .getAll(key)
                            .map((file) => (file as File).name)
                            .filter(Boolean)
                    };
                },
                [MODULE, name] as const
            )
        )
        .toEqual({ app: names, native: names, sent: names });
};

const refused = (page: Page): Promise<string[]> =>
    page.evaluate(async (module) => {
        const { refusedNames } = (await import(module)) as Samples;
        return refusedNames();
    }, MODULE);

const named = (page: Page, name: string): Locator => page.locator(`input[name="${name}"]`);

/** Pastes a file, or a text, by script. Gives whether it was taken over. */
const paste = (page: Page, name: string): Promise<boolean> =>
    page.evaluate((file) => {
        const data = new DataTransfer();
        if (file === 'text') data.setData('text/plain', 'a text');
        else data.items.add(new File(['xxx'], file));
        const event = new ClipboardEvent('paste', {
            bubbles: true,
            cancelable: true,
            clipboardData: data
        });
        document.body.dispatchEvent(event);
        return event.defaultPrevented;
    }, name);

test('input-upload/ a value of the wrong shape: what fits is held', async ({ page }) => {
    const said = await page.evaluate(async (module) => {
        const { showWrongShapes } = (await import(module)) as Samples;
        return showWrongShapes();
    }, MODULE);

    // Once for each component.
    expect(said).toHaveLength(2);
    for (const text of said) expect(text).toContain('`v-model` holds a list with `multiple`');

    for (const [name, files] of [
        ['A list', ['a.txt']],
        ['A list in a zone', ['a.txt']],
        ['One', ['b.txt']],
        ['Holes', ['a.txt']]
    ] as const)
        expect(await nativeNames(page.getByLabel(name, { exact: true })), name).toEqual(files);
});

test.describe('input-upload/ an app from a server', () => {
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
        const { uploadsHtml } = (await server.ssrLoadModule(MODULE)) as Samples;
        await page.evaluate(
            async ([module, html]) => {
                const { placeUploads } = (await import(module)) as Samples;
                placeUploads(html);
            },
            [MODULE, await uploadsHtml()] as const
        );
        await before();
        await page.evaluate(async (module) => {
            const { wakeUploads } = (await import(module)) as Samples;
            await wakeUploads();
        }, MODULE);
    };

    test('files chosen before the script are checked, kept and sent', async ({ page }) => {
        await wake(page, async () => {
            await named(page, 'one').setInputFiles(fileOf('early.pdf'));
            await named(page, 'many').setInputFiles([fileOf('a.pdf'), fileOf('b.png')]);
        });

        await expectHeld(page, 'one', ['early.pdf']);
        await expectHeld(page, 'many', ['a.pdf']);
        expect(await refused(page)).toEqual(['b.png type']);
    });

    test('a file the app sets, empties or takes out of its own list', async ({ page }) => {
        await wake(page);
        await act(page, 'setOne');
        await expectHeld(page, 'one', ['code.txt']);
        await act(page, 'emptyOne');
        await expectHeld(page, 'one', []);

        await named(page, 'many').setInputFiles([fileOf('a.pdf'), fileOf('b.pdf')]);
        await act(page, 'takeFirst');

        await expectHeld(page, 'many', ['b.pdf']);
    });

    test('a choice the app ignores leaves the input again', async ({ page }) => {
        await wake(page);
        const input = named(page, 'ignored');
        await input.setInputFiles(fileOf('a.pdf'));

        await expect.poll(() => nativeNames(input)).toEqual([]);
    });

    test('a reset empties, and brings a first file back', async ({ page }) => {
        await wake(page);
        await expectHeld(page, 'kept', ['first.txt']);
        await named(page, 'kept').setInputFiles(fileOf('other.pdf'));
        await named(page, 'many').setInputFiles(fileOf('a.pdf'));
        await expectHeld(page, 'kept', ['other.pdf']);
        await page.getByRole('button', { name: 'Start again' }).click();

        await expectHeld(page, 'kept', ['first.txt']);
        await expectHeld(page, 'many', []);
    });

    test('good files of a drop are taken, bad ones told, and a text is left alone', async ({
        page
    }) => {
        await wake(page);
        const input = named(page, 'many');

        expect(await drag(input, ['a.pdf', 'b.txt'])).toEqual(['dragenter', 'dragover', 'drop']);
        await expectHeld(page, 'many', ['a.pdf']);
        expect(await refused(page)).toEqual(['b.txt type']);

        expect(await drag(input, ['text'])).toEqual([]);
        await expect(page.locator('.input-upload-over')).toHaveCount(0);
    });

    test('the look of a held file ends on leave, one second after silence, and when stopped', async ({
        page
    }) => {
        await wake(page);
        const input = named(page, 'stopped');
        const over = page.locator('.input-upload-over');
        await drag(input, ['a.pdf'], ['dragenter', 'dragover']);
        await expect(over).toHaveCount(1);
        await drag(input, ['a.pdf'], ['dragleave']);
        await expect(over).toHaveCount(0);

        const start = Date.now();
        await drag(input, ['a.pdf'], ['dragenter', 'dragover']);
        await expect(over).toHaveCount(1);
        await expect(over).toHaveCount(0);

        expect(Date.now() - start).toBeGreaterThanOrEqual(1000);

        await drag(input, ['a.pdf'], ['dragenter', 'dragover']);
        await act(page, 'load');

        expect(await over.count()).toBe(0);
    });

    for (const action of ['disable', 'load', 'disableFieldset'] as const)
        test(`nothing comes in after "${action}": click, Space, Enter, drop, paste`, async ({
            page
        }) => {
            await wake(page);
            await act(page, action);
            const input = named(page, 'stopped');
            const windows = countWindows(page);
            await boxOf(input).click({ force: true });
            await input.focus();
            await page.keyboard.press('Space');
            await page.keyboard.press('Enter');

            // Prevented all the same, or the browser would open the file in the tab.
            expect(await drag(input, ['a.pdf'], ['dragenter', 'dragover'])).toHaveLength(2);
            // Asked once: a look that ends by itself after a second would pass a waiting check.
            expect(await page.locator('.input-upload-over').count()).toBe(0);
            expect(await drag(input, ['a.pdf'], ['drop'])).toEqual(['drop']);

            await paste(page, 'a.pdf');

            // Time for a window that would open late.
            await page.waitForTimeout(200);

            expect(windows.count).toBe(0);
            expect(await nativeNames(input)).toEqual([]);
            if (action === 'load') await expect(input).toBeFocused();
        });

    test('files are pasted where the focus is, and nowhere else', async ({ page, browserName }) => {
        test.skip(browserName === 'firefox', 'a scripted paste has no files there: the next test');
        await wake(page);
        await page.getByLabel('Elsewhere').focus();

        expect(await paste(page, 'a.pdf')).toBe(false);

        await named(page, 'many').focus();

        expect(await paste(page, 'text')).toBe(false);
        expect(await paste(page, 'a.pdf')).toBe(true);
        await expectHeld(page, 'many', ['a.pdf']);
        await expectHeld(page, 'one', []);
    });

    test('a copied picture comes in with Ctrl+V', async ({ page, browserName, context }) => {
        test.skip(browserName === 'webkit', 'its test tool has no clipboard: the test before');
        if (browserName === 'chromium')
            await context.grantPermissions(['clipboard-read', 'clipboard-write']);
        await wake(page);
        await page.evaluate(() => {
            const button = document.createElement('button');
            button.textContent = 'Copy';
            const copy = async (): Promise<void> => {
                const canvas = new OffscreenCanvas(4, 4);
                canvas.getContext('2d')?.fillRect(0, 0, 4, 4);
                const picture = await canvas.convertToBlob({ type: 'image/png' });
                await navigator.clipboard.write([new ClipboardItem({ 'image/png': picture })]);
                button.textContent = 'Copied';
            };
            button.addEventListener('click', () => {
                copy().catch((error: Error) => {
                    button.textContent = error.message;
                });
            });
            document.body.append(button);
        });
        await page.getByRole('button', { name: 'Copy' }).click();
        await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();
        await named(page, 'picture').focus();
        await page.keyboard.press('Control+V');

        await expect(page.locator('.input-upload-avatar img')).toHaveAttribute('src', /^blob:/);
    });

    test('a dead picture of the server gives way to the initials', async ({ page }) => {
        await wake(page);

        await expect(page.locator('.input-upload-avatar .input-upload-text')).toHaveText('ID');

        await named(page, 'picture').setInputFiles(PICTURE);

        await expect(page.locator('.input-upload-avatar img')).toHaveAttribute('src', /^blob:/);

        await act(page, 'hidePicture');

        await expect(page.locator('.input-upload-avatar')).toHaveCount(0);
    });

    test('a row the app takes away hands its focus on, and never takes one', async ({ page }) => {
        await wake(page);
        const remove = (row: number): Locator =>
            page.getByRole('button', { name: `Remove row-${row}.pdf` });
        await page.getByRole('button', { name: 'Retry row-2.pdf' }).focus();
        await act(page, 'sendAgain');

        await expect(page.getByRole('button', { name: 'Stop row-2.pdf' })).toBeFocused();

        await act(page, 'dropRow');

        await expect(remove(3)).toBeFocused();

        await act(page, 'dropRow');

        await expect(remove(1)).toBeFocused();

        await page.getByLabel('Elsewhere').focus();
        await act(page, 'dropRows');

        await expect(page.getByLabel('Elsewhere')).toBeFocused();
    });

    test('real drags of files and of a folder', async ({ page, browserName, context }, info) => {
        test.skip(browserName !== 'chromium', 'only its test tool drags files of the computer');
        await wake(page);
        const folder = info.outputPath('papers.pdf');
        await mkdir(folder, { recursive: true });
        await writeFile(path.join(folder, 'inside.txt'), 'x');
        const files = ['a.pdf', 'b.pdf'].map((name) => info.outputPath(name));
        for (const file of files) await writeFile(file, 'xxx');

        const session = await context.newCDPSession(page);
        const drop = async (name: string, paths: string[]): Promise<void> => {
            const input = named(page, name);
            await boxOf(input).scrollIntoViewIfNeeded();
            const box = (await boxOf(input).boundingBox())!;
            for (const type of ['dragEnter', 'dragOver', 'drop'] as const)
                await session.send('Input.dispatchDragEvent', {
                    type,
                    x: box.x + box.width / 2,
                    y: box.y + box.height / 2,
                    data: { items: [], files: paths, dragOperationsMask: 1 }
                });
        };
        const address = page.url();
        await drop('many', files);
        await expectHeld(page, 'many', ['a.pdf', 'b.pdf']);

        // It is called like a file, and is none.
        await drop('many', [folder]);
        await expect.poll(() => refused(page)).toEqual(['papers.pdf type']);
        await expectHeld(page, 'many', ['a.pdf', 'b.pdf']);

        // One that takes folders gets what is inside.
        await drop('folder', [folder]);
        await expect.poll(() => nativeNames(named(page, 'folder'))).toEqual(['inside.txt']);

        await act(page, 'disable');
        await drop('stopped', files);

        expect(await nativeNames(named(page, 'stopped'))).toEqual([]);
        expect(page.url()).toBe(address);
    });
});
