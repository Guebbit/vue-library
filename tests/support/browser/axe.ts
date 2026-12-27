/**
 * @module
 * axe-core on what is drawn now. From css-ui's `test/visual/_axe.js`.
 */
import { createRequire } from 'node:module';
import type { Locator, Page } from '@playwright/test';
import type { AxeResults, ElementContext, RunOptions } from 'axe-core';

declare global {
    /** What the script leaves in the page. */
    var axe: { run(on: ElementContext, options: RunOptions): Promise<AxeResults> };
}

/** The script that gives a page `axe`. */
const AXE = createRequire(import.meta.url).resolve('axe-core');

/** axe's own defaults hold, but for these two. */
const RULES: RunOptions['rules'] = {
    // An example is a piece of a page: its first heading is rarely an h1.
    'heading-order': { enabled: false },
    // WCAG 2.2, 2.5.8: off in axe until it is asked for by name.
    'target-size': { enabled: true }
};

/**
 * What axe fetches before it judges: the style sheets, and no films. The page is offline, so a film
 * never loads; axe would wait for it, give up and print a warning. The price: its rule about sound
 * that starts by itself, `no-autoplay-audio`, cannot judge. `tests/contract/examples.spec.ts` asks
 * for `muted` instead.
 */
const PRELOAD: RunOptions['preload'] = { assets: ['cssom'] };

/** One element that breaks one rule. */
export interface AxeFailure {
    /** axe's name of the rule: `color-contrast`. */
    rule: string;
    /** The element's html, cut short. */
    element: string;
    message: string;
}

/** Gives a page `axe`, once: drawing something else does not reload it. */
const loadAxe = async (page: Page): Promise<void> => {
    if (await page.evaluate(() => !('axe' in globalThis))) await page.addScriptTag({ path: AXE });
};

/**
 * Waits, in the page, until all that ends by itself in some places has ended. axe reads the colours
 * of one moment: a text that fades in is too light on its way.
 *
 * An endless loop, a stopped animation and one that follows the scroll have no end to wait for.
 */
export const comeToRest = async (places: Element | Element[]): Promise<void> => {
    const moving = (): Animation[] =>
        [places]
            .flat()
            .flatMap((place) => place.getAnimations({ subtree: true }))
            .filter(
                ({ playState, playbackRate, timeline, effect }) =>
                    playState === 'running' &&
                    playbackRate !== 0 &&
                    timeline === document.timeline &&
                    effect?.getComputedTiming().endTime !== Infinity
            );
    let isStill = false;
    while (!isStill) {
        const now = moving();
        // One that is taken away is refused: it has ended too.
        await Promise.allSettled(now.map(({ finished }) => finished));
        // Also when nothing moves: on a busy computer WebKit calls a fade finished while the colours
        // are still those of the last frame. And the page hears of the end with the next frame, and
        // may start another one then.
        await new Promise(requestAnimationFrame);
        isStill = now.length === 0 && moving().length === 0;
    }
};

const failuresOf = ({ violations }: AxeResults): AxeFailure[] =>
    violations.flatMap(({ id, nodes }) =>
        nodes.map(({ html, failureSummary = '' }) => ({
            rule: id,
            element: html.replaceAll(/\s+/g, ' ').slice(0, 120),
            message: failureSummary.split('\n').slice(1).join(' ').trim()
        }))
    );

/**
 * Runs axe on a drawing, once it stands still.
 *
 * @param root - the element that holds it
 */
export const runAxe = async (root: Locator): Promise<AxeFailure[]> => {
    await loadAxe(root.page());
    await root.evaluate(comeToRest);
    const results = await root.evaluate(
        (element, options) => globalThis.axe.run(element, options),
        { rules: RULES, resultTypes: ['violations'], preload: PRELOAD } satisfies RunOptions
    );
    return failuresOf(results);
};

/**
 * The texts under the contrast they need, in several places of a page at once, once these stand still.
 *
 * @param page - the page
 * @param places - their selector
 */
export const weakTexts = async (page: Page, places: string): Promise<AxeFailure[]> => {
    await loadAxe(page);
    await page.locator(places).evaluateAll(comeToRest);
    return failuresOf(
        await page.evaluate(
            ([selector, preload]) =>
                globalThis.axe.run(
                    { include: [selector] },
                    { runOnly: ['color-contrast'], resultTypes: ['violations'], preload }
                ),
            [places, PRELOAD] as const
        )
    );
};
