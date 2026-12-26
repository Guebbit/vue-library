/**
 * @module
 * What a component's own browser tests use: `test`, `expect` and `openExample`. Each test has a
 * fresh page, animations run, and a console warning or error fails the test.
 */
import type { Locator, Page } from '@playwright/test';
import { expect, openStage, rootOf, test as base } from './stage';

/** Which part of an example is opened, and on which ground. */
export interface OpenOptions {
    /** Unset: the whole file. */
    region?: string;
    /** Unset: light. */
    surface?: 'light' | 'dark';
}

/** Playwright's `test`, with a page that is ready for `openExample`. */
export const test = base.extend({
    page: async ({ page }, use) => {
        const messages = await openStage(page);
        await use(page);
        expect(messages.take(), 'warnings and errors of the page').toEqual([]);
    }
});

/**
 * Mounts an example, waits until it is drawn, and gives the stage that holds it. The clock is the
 * real one.
 *
 * @param page - the test's page
 * @param example - `button/vue-toggle`
 * @param options - a region, a surface
 * @returns the element around the example
 */
export const openExample = async (
    page: Page,
    example: string,
    { region = '', surface = 'light' }: OpenOptions = {}
): Promise<Locator> => {
    const missing = await page.evaluate((asked) => globalThis.stage.draw(asked), {
        content: { example: `${example}${region && `#${region}`}` },
        surface,
        frozen: false
    });
    expect(missing, 'pictures css-ui does not have').toEqual([]);
    return rootOf(page);
};

export { expect } from './stage';
