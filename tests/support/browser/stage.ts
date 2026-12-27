/**
 * @module
 * The page the browser tests draw in, seen from Node. Opening it costs far more than drawing in it,
 * so one page serves a whole worker; Playwright replaces the worker after a failure, so a broken
 * example cannot spoil the next.
 */
import path from 'node:path';
import { type BrowserContext, type Locator, type Page, test as base } from '@playwright/test';
import type { DrawRequest } from '../../browser/page/main';
import { REFERENCE } from '../examples/reference';
import { pageUrl, STAGE_CONTEXT } from './projects';

declare global {
    /** The browser's own frame functions, kept from before the clock is fixed. */
    var ownFrames: Pick<Window, 'requestAnimationFrame' | 'cancelAnimationFrame'>;
}

/** The moment every compared drawing is made at. */
const NOW = '2026-01-15T12:00:00Z';

/** Stands in for every picture of the outside world. */
const LOCAL_PICTURE = path.join(REFERENCE, 'public/art/card-fan-lake.svg');

/** What to draw: css-ui's html with a style of its own, or an example by its key. */
export type Drawing = DrawRequest['content'];

/** What was read from a drawing, and everything that went wrong around it. */
export interface Shown<TSeen> {
    seen: TSeen;
    /** Console messages, missing pictures, elements left in `<body>`. */
    problems: string[];
}

/** One page to draw in. */
export interface Stage {
    page: Page;
    /** Draws, reads, and empties the stage again. */
    show<TSeen>(
        content: Drawing,
        read: (root: Locator) => Promise<TSeen>,
        surface?: DrawRequest['surface']
    ): Promise<Shown<TSeen>>;
}

/** The element the drawings stand in. */
export const rootOf = (page: Page): Locator => page.getByTestId('fixture-root');

/** Collects the warnings and errors of a page. `take` gives them once. */
const watchMessages = (page: Page): { take(): string[] } => {
    let messages: string[] = [];
    page.on('console', (message) => {
        if (['warning', 'error'].includes(message.type()))
            messages.push(`console ${message.type()}: ${message.text()}`);
    });
    page.on('pageerror', (error) => messages.push(`error in the page: ${error.message}`));
    return {
        take: () => {
            const taken = messages;
            messages = [];
            return taken;
        }
    };
};

/**
 * Keeps the page off the network: an outside picture is a local one, anything else is empty.
 *
 * @param page - the page
 * @param origin - the one server it may ask
 */
export const closeNetwork = (page: Page, origin: string): Promise<unknown> =>
    page.route(
        (url) => url.protocol.startsWith('http') && url.origin !== origin,
        (route) =>
            route.request().resourceType() === 'image'
                ? route.fulfill({ path: LOCAL_PICTURE, contentType: 'image/svg+xml' })
                : route.fulfill({ body: '' })
    );

/**
 * Opens the page and waits until it can draw.
 *
 * @param page - a new page
 * @returns its messages: warnings and errors since the last look
 */
export const openStage = async (page: Page): Promise<{ take(): string[] }> => {
    const messages = watchMessages(page);
    await closeNetwork(page, new URL(pageUrl(process.env)).origin);
    await page.goto(pageUrl(process.env));
    await page
        .waitForFunction(() => 'stage' in globalThis, undefined, { timeout: 20_000 })
        .catch((error: Error) => {
            throw new Error(
                `The page of the browser tests did not start.\n${messages.take().join('\n') || error.message}`,
                { cause: error }
            );
        });
    return messages;
};

/**
 * Fixes the date and keeps the browser's own frames. Playwright's clock turns a frame into a timer
 * of 16 ms: a drawing then waits a tenth of a second for nothing, and is not even sure to be painted.
 * The scripts run in this order. https://playwright.dev/docs/api/class-clock
 */
const fixDate = async (context: BrowserContext): Promise<void> => {
    await context.addInitScript(() => {
        const { requestAnimationFrame: request, cancelAnimationFrame: cancel } = globalThis;
        globalThis.ownFrames = {
            requestAnimationFrame: request.bind(globalThis),
            cancelAnimationFrame: cancel.bind(globalThis)
        };
    });
    await context.clock.setFixedTime(NOW);
    await context.addInitScript(() => Object.assign(globalThis, globalThis.ownFrames));
};

/**
 * Makes a page ready for comparisons: a fixed clock, and every drawing stopped at one moment.
 *
 * @param page - a new page
 */
export const createStage = async (page: Page): Promise<Stage> => {
    await fixDate(page.context());
    const messages = await openStage(page);

    return {
        page,
        show: async (content, read, surface = 'light') => {
            const request: DrawRequest = { content, surface, frozen: true };
            const missing = await page.evaluate((asked) => globalThis.stage.draw(asked), request);
            const seen = await read(rootOf(page));
            // Only now: a warning may come late, or when the example is taken away.
            const left = await page.evaluate(() => globalThis.stage.clear());
            return {
                seen,
                problems: [
                    ...missing.map((address) => `no picture at ${address}`),
                    ...left.map((element) => `left in <body> after unmounting: ${element}`),
                    ...messages.take()
                ]
            };
        }
    };
};

/** Playwright's `test` with a `stage`, one per worker. */
export const test = base.extend<object, { stage: Stage }>({
    stage: [
        async ({ browser }, use) => {
            const { contextOptions, ...settings } = STAGE_CONTEXT;
            const context = await browser.newContext({ ...settings, ...contextOptions });
            await use(await createStage(await context.newPage()));
            await context.close();
        },
        { scope: 'worker' }
    ]
});

export { expect } from '@playwright/test';
