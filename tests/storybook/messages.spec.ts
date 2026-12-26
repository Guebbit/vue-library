/**
 * Storybook takes orders by messages, and one can fill a slot, which is compiled. Only our own pages
 * may send one: `.storybook/head/own-messages.ts`. Sent by a page of our own the same order works, so
 * the test would see a hole.
 */
import { expect, type Frame, type Page, test } from '@playwright/test';

const STORY = 'button--playground-button';

/** The two pages of Storybook. */
const TARGETS = {
    'the page of a story': `iframe.html?id=${STORY}&viewMode=story`,
    'the frame': `?path=/story/${STORY}`
} as const;

/** Puts a part in the slot of the story. */
const ORDER = {
    key: 'storybook-channel',
    event: {
        type: 'updateStoryArgs',
        from: 'sender',
        args: [{ storyId: STORY, updatedArgs: { slot_default: '<b id="planted">x</b>' } }]
    }
};

/** `127.0.0.1` and `localhost` are one computer and two sites. */
const SENDERS = { 'our own site': '127.0.0.1', 'another site': 'localhost' } as const;

/** Any page of the server that has no Storybook in it. */
const SENDER_PAGE = 'index.json';

/** Opens Storybook in a frame of the sender, or in a window it opens. */
const WAYS = {
    'by a frame': async (page: Page, address: string): Promise<Frame> => {
        await page.evaluate((source) => {
            const frame = document.createElement('iframe');
            Object.assign(frame, { src: source, width: 1200, height: 800 });
            document.body.append(frame);
            Object.assign(globalThis, { target: frame.contentWindow });
        }, address);
        return page.mainFrame().childFrames()[0];
    },
    'by window.open': async (page: Page, address: string): Promise<Frame> => {
        const [opened] = await Promise.all([
            page.waitForEvent('popup'),
            page.evaluate((url) => {
                Object.assign(globalThis, { target: window.open(url) });
            }, address)
        ]);
        return opened.mainFrame();
    }
} as const;

/** What became of the messages of the sender. */
interface Messages {
    /** Those the page heard. */
    heard: number;
    /** Those that ended in the guard. */
    stopped: number;
}

declare global {
    /** The window or frame with Storybook, in the page of the sender. */
    var target: Window;
    /** In Storybook's page. */
    var messages: Messages;
}

/** Counts them from now on. */
const countMessages = (target: Frame): Promise<void> =>
    target.evaluate(() => {
        const messages = { heard: 0, stopped: 0 };
        const { stopImmediatePropagation } = Event.prototype;
        const count = (event: Event, end: keyof Messages): void => {
            const { data } = event as MessageEvent<unknown>;
            if (typeof data === 'string' && data.includes('planted')) messages[end] += 1;
        };
        // The guard is the first listener of the page: this one only hears what it lets through.
        addEventListener('message', (event) => {
            count(event, 'heard');
        });
        Object.assign(Event.prototype, {
            stopImmediatePropagation(this: Event) {
                count(this, 'stopped');
                stopImmediatePropagation.call(this);
            }
        });
        Object.assign(globalThis, { messages });
    });

const messagesOf = (target: Frame): Promise<Messages> => target.evaluate(() => globalThis.messages);

for (const [name, address] of Object.entries(TARGETS))
    for (const [way, openTarget] of Object.entries(WAYS))
        for (const [who, host] of Object.entries(SENDERS))
            test(`${name}, ${way}: an order from ${who}`, async ({ page, baseURL }) => {
                const home = new URL(baseURL!);
                const sender = new URL(SENDER_PAGE, home);
                sender.hostname = host;
                await page.goto(sender.href);
                const target = await openTarget(page, new URL(address, home).href);
                const isFrame = name === 'the frame';
                const story = isFrame ? target.frameLocator('#storybook-preview-iframe') : target;
                await story.locator('.demo-live > *').first().waitFor();
                await countMessages(target);
                await page.evaluate((order) => {
                    globalThis.target.postMessage(order, '*');
                }, JSON.stringify(ORDER));

                await expect
                    .poll(async () => {
                        const { heard, stopped } = await messagesOf(target);
                        return heard + stopped;
                    })
                    .toBe(1);

                const isOurs = who === 'our own site';

                expect(await messagesOf(target)).toEqual(
                    isOurs ? { heard: 1, stopped: 0 } : { heard: 0, stopped: 1 }
                );

                // The frame itself follows no such order: only the page of the story does.
                if (isOurs && !isFrame)
                    await expect(story.locator('.button #planted')).toHaveText('x');
                else await expect(story.locator('#planted')).toHaveCount(0);
            });
