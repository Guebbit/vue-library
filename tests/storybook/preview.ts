/**
 * @module
 * The built Storybook as its tests open it: the page of a story by itself, and the whole frame.
 */
import type { FrameLocator, Page } from '@playwright/test';

/** The part of Storybook's page that is used here. https://storybook.js.org/docs/addons/writing-addons */
interface StorybookPreview {
    storyStoreValue?: object;
    channel: {
        on: (name: string, listener: (given: never) => void) => void;
        off: (name: string, listener: (given: never) => void) => void;
        emit: (name: string, given: object) => void;
    };
}

declare global {
    // eslint-disable-next-line @typescript-eslint/naming-convention -- Storybook's own name
    var __STORYBOOK_PREVIEW__: StorybookPreview | undefined;
}

/** Nothing leaves this computer: a picture from outside is an empty one. */
export const stayHere = (page: Page): Promise<unknown> =>
    page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) =>
        route.fulfill({
            contentType: 'image/svg+xml',
            body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'
        })
    );

/** Opens the whole Storybook at a story, and gives the page of the story in it. */
export const openStory = async (page: Page, id: string, more = ''): Promise<FrameLocator> => {
    await stayHere(page);
    await page.goto(`?path=/story/${id}${more}`);
    const story = page.frameLocator('#storybook-preview-iframe');
    await story.locator('.demo-live > *').first().waitFor();
    return story;
};

/** Shows a story in the open page of the stories, and answers how it ended. */
export const show = (page: Page, id: string): Promise<string> =>
    page.evaluate(
        (storyId) =>
            new Promise<string>((resolve) => {
                const { channel } = globalThis.__STORYBOOK_PREVIEW__!;
                // Not `storyRendered`: asked for the next story before this one has finished,
                // Storybook loads the page again.
                const ends = [
                    'storyFinished',
                    'storyErrored',
                    'storyMissing',
                    'storyThrewException'
                ].map((name) => ({
                    name,
                    listener: () => {
                        for (const end of ends) channel.off(end.name, end.listener);
                        resolve(name);
                    }
                }));
                for (const { name, listener } of ends) channel.on(name, listener);
                setTimeout(() => {
                    resolve('does not finish');
                }, 10_000);
                channel.emit('setCurrentStory', { storyId, viewMode: 'story' });
            }),
        id
    );

/** Opens the page of the stories without one: a broken story would stop it. */
export const openPreview = async (page: Page, theme: 'light' | 'dark'): Promise<void> => {
    await stayHere(page);
    await page.goto('iframe.html');
    await page.waitForFunction(
        () => globalThis.__STORYBOOK_PREVIEW__?.storyStoreValue !== undefined
    );
    await page.evaluate((chosen) => {
        globalThis.__STORYBOOK_PREVIEW__!.channel.emit('updateGlobals', {
            // axe would double the time, and has its own tests with css-ui's side beside ours.
            globals: { theme: chosen, a11y: { manual: true } }
        });
    }, theme);
};

/**
 * Shows stories one after the other, and gives the code Storybook prints for each.
 *
 * @param page - opened by {@link openPreview}
 * @param ids - of the stories
 */
export const printedCodes = async (
    page: Page,
    ids: readonly string[]
): Promise<Record<string, string>> => {
    const codes = await page.evaluateHandle(() => {
        const found: Record<string, string> = {};
        globalThis.__STORYBOOK_PREVIEW__!.channel.on(
            'storybook/docs/snippet-rendered',
            ({ id, source }: { id: string; source: string }) => {
                found[id] = source;
            }
        );
        return found;
    });
    for (const id of ids) {
        await show(page, id);
        // It is printed a moment after the story is drawn.
        await page.waitForFunction(([found, one]) => one in found, [codes, id] as const);
    }
    return codes.jsonValue();
};

/**
 * The tiles of a story in which a reader sees nothing: no box with a size, or not a word where the
 * example has some.
 *
 * @param page - with the story
 * @param hasText - whether the example of each tile has a text of its own
 * @returns their places
 */
export const blankTiles = (page: Page, hasText: readonly boolean[]): Promise<number[]> =>
    page.evaluate(
        (expected) =>
            [...document.querySelectorAll('.demo-live')].flatMap((tile, place) => {
                const hasBox = [...tile.querySelectorAll('*')].some((element) => {
                    const { width, height } = element.getBoundingClientRect();
                    return (
                        width > 0 &&
                        height > 0 &&
                        element.checkVisibility({ visibilityProperty: true })
                    );
                });
                const hasWords = !expected[place] || tile.textContent.trim() !== '';
                return hasBox && hasWords ? [] : [place];
            }),
        hasText
    );
