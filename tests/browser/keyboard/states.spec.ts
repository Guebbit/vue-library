/**
 * What the docs promise about a state and no example shows (`page/state-samples.tsx`): a link the app
 * puts in a quote or in a step of a timeline engages it while it has the focus, and a credit card that
 * is off shows its front, `flipped` or not. css-ui decides all three, so only a browser can prove it.
 */
import type { Locator, Page } from '@playwright/test';
import type { StateSample } from '../page/state-samples';
import { expect, test } from '../../support/browser/index';

const MODULE = '/tests/browser/page/state-samples.tsx';

const show = (page: Page, name: StateSample): Promise<void> =>
    page.evaluate(
        async ([module, sample]) => {
            const { showStates } = (await import(module)) as typeof import('../page/state-samples');
            showStates(sample);
        },
        [MODULE, name] as const
    );

/** The colours of an element once nothing moves any more. */
const colours = (element: Locator): Promise<string[]> =>
    element.evaluate(async (node) => {
        await Promise.all(
            document.getAnimations().map(({ finished }) => finished.catch(() => null))
        );
        const { backgroundColor, color } = getComputedStyle(node);
        return [backgroundColor, color];
    });

for (const { folder, sample, part } of [
    { folder: 'blockquote', sample: 'quotes', part: '' },
    { folder: 'panel-timeline-tree', sample: 'steps', part: ' .timeline-tree-icon' }
] as const)
    test(`${folder}/ a link inside engages it while it has the focus`, async ({ page }) => {
        await show(page, sample);
        const box = page.locator(`#idle${part}`);
        const engaged = await colours(page.locator(`#always${part}`));
        const idle = await colours(box);
        expect(idle).not.toEqual(engaged);

        await page.keyboard.press('Tab');

        await expect(page.locator('#idle').getByRole('link')).toBeFocused();
        await expect.poll(() => colours(box)).toEqual(engaged);

        await page.keyboard.press('Tab');

        await expect(page.locator('#always').getByRole('link')).toBeFocused();
        await expect.poll(() => colours(box)).toEqual(idle);
    });

test('card-credit/ a disabled card shows its front, `flipped` or not', async ({ page }) => {
    await show(page, 'cards');
    const turnOf = (name: string): Promise<string> =>
        page
            .locator(`#${name} .credit-card-true`)
            .evaluate((element) => getComputedStyle(element).transform);
    const front = await turnOf('front');

    await expect.poll(() => turnOf('back')).toMatch(/^matrix3d\(-1/);
    expect(front).not.toMatch(/^matrix3d\(-1/);
    expect(await turnOf('off')).toBe(front);
});
