/** The special title with the keyboard alone, and its name as the browser itself computes it. */
import type { Locator, Page } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

const PARTS = 'typography-special-title/typography-special-title-parts-default';

const VUE = 'typography-special-title/vue-title';

const NAME = 'Doors open at nine';

/** The names of the headings in Chromium's own accessibility tree. */
const headingNames = async (page: Page): Promise<string[]> => {
    const session = await page.context().newCDPSession(page);
    const { nodes } = await session.send('Accessibility.getFullAXTree');
    await session.detach();
    return nodes
        .filter(({ role }) => role?.value === 'heading')
        .map(({ name }) => String(name?.value));
};

/** Opens the title whose word "open" appears. */
const openTitle = async (page: Page): Promise<{ link: Locator; part: Locator }> => {
    const stage = await openExample(page, PARTS, { region: 'appear' });
    return {
        link: stage.getByRole('link', { name: 'Doors' }),
        part: stage.getByText('open', { exact: true })
    };
};

test(`${PARTS}#appear has one name, and shows its part on focus`, async ({ page }) => {
    const { link, part } = await openTitle(page);
    await expect(part).toHaveCSS('opacity', '0');
    expect(await headingNames(page)).toEqual([NAME]);

    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(part).toHaveCSS('opacity', '1');
    expect(await headingNames(page)).toEqual([NAME]);

    await page.keyboard.press('Tab');
    await expect(link).not.toBeFocused();
    await expect(part).toHaveCSS('opacity', '0');
});

test(`${VUE}#engaged has the same name engaged by the app`, async ({ page }) => {
    const stage = await openExample(page, VUE, { region: 'engaged' });
    // An app's build drops the space between two elements; this page keeps it. Without any, the spaces
    // of the name are the browser's own.
    const text = await stage.getByRole('heading').evaluate((heading) => {
        for (const node of heading.childNodes)
            if (node.nodeType === Node.TEXT_NODE) node.nodeValue = node.nodeValue?.trim() ?? '';
        return heading.textContent;
    });
    expect(text).toBe('Doorsopenat nine');
    expect(await headingNames(page)).toEqual([NAME]);

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(stage.locator('output')).toHaveText('true');
    await expect(stage.getByText('open', { exact: true })).toHaveCSS('opacity', '1');
    expect(await headingNames(page)).toEqual([NAME]);
});

test(`${VUE}#sign is not read aloud`, async ({ page }) => {
    await openExample(page, VUE, { region: 'sign' });

    expect(await headingNames(page)).toEqual(['Release notes']);
});

test.describe('on a touch screen', () => {
    test.use({ hasTouch: true, isMobile: true });

    test(`${PARTS}#appear always shows its part`, async ({ page }) => {
        const { part } = await openTitle(page);

        await expect(part).toHaveCSS('opacity', '1');
    });
});

for (const [reducedMotion, seconds] of [
    ['reduce', '0s'],
    ['no-preference', '0.2s']
] as const)
    test.describe(`with reduced motion "${reducedMotion}"`, () => {
        test.use({ contextOptions: { reducedMotion } });

        test(`${PARTS}#appear changes in ${seconds}`, async ({ page }) => {
            const { part } = await openTitle(page);
            const times = await part.evaluate((element) =>
                getComputedStyle(element).transitionDuration.split(', ')
            );

            expect([...new Set(times)]).toEqual([seconds]);
        });
    });
