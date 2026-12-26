/**
 * What the panel of a playground says of a css variable nobody has set: the value the component has
 * by itself now. Another word of a prop often changes it. Over all components: each word is pressed
 * once, and after each the sliders and colour fields are compared with what the root computes.
 *
 * `npm run docs:build`, then `npm run test:visual -- --grep "docs/variables"`.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, type Locator, type Page, test } from '@playwright/test';
import type { ApiFile } from '../../scripts/docs/api/types';
import { ROOT } from '../../scripts/docs/repo-references';
import { openLive, pagesWhere, playground, serveSite } from '../support/browser/docs-site';

declare global {
    /** How often the panel measured, in the test that counts it. */
    var measured: number;
}

/** A variable as this test asks for it. */
interface Asked {
    css: string;
    isTriplet: boolean;
}

const API = path.join(ROOT, 'docs/generated/api');

/** Component → the class of its root, and its variables by name. */
const components = Object.fromEntries(
    readdirSync(API)
        .filter((file) => file.endsWith('.json'))
        .flatMap(
            (file) => (JSON.parse(readFileSync(path.join(API, file), 'utf8')) as ApiFile).components
        )
        .map(({ name, parts, variables }) => [
            name,
            {
                root: parts.find(({ part }) => part === 'root')?.class ?? '',
                variables: Object.fromEntries(
                    variables.map(({ name: own, css, type }): [string, Asked] => [
                        own,
                        { css, isTriplet: type === 'triplet' }
                    ])
                )
            }
        ])
);

/** What is wrong after each press, and how much was compared. */
interface Findings {
    pressed: number;
    compared: number;
    wrong: string[];
}

/**
 * Presses every word of every playground on the page. It runs in the page: thousands of presses would
 * each cost a way there and back.
 */
const pressAll = (page: Page): Promise<Findings> =>
    page.evaluate(async (all) => {
        const findings: Findings = { pressed: 0, compared: 0, wrong: [] };
        // eslint-disable-next-line unicorn/consistent-function-scoping -- it runs in the page
        const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

        /** A css value as the browser computes it on the root. */
        // eslint-disable-next-line unicorn/consistent-function-scoping -- it runs in the page
        const compute = (root: Element, property: string, value: string): string => {
            const probe = document.createElement('i');
            probe.style.cssText = `position: absolute; transition: none; ${property}: ${value}`;
            root.append(probe);
            const computed = getComputedStyle(probe).getPropertyValue(property);
            probe.remove();
            return computed;
        };

        /** `unset: 8px` beside the 8px the root has: what differs, or nothing. */
        const compare = (box: Element, component: string): string[] => {
            const { root: className, variables } = all[component];
            const live = box.querySelector('.demo-live')!;
            const root =
                (className && live.querySelector(`.${className}`)) || live.firstElementChild!;
            return [...box.querySelectorAll('.demo-variable:not(.demo-is-set)')].flatMap((row) => {
                const name = row.querySelector('.demo-control-name')!.textContent.trim();
                const { css, isTriplet } = variables[name];
                const written = getComputedStyle(root).getPropertyValue(css).trim();
                const field = row.querySelector('input')!;
                const said = row.querySelector('output')!.textContent;
                findings.compared += 1;
                if (field.type === 'color') {
                    const color = compute(
                        root,
                        'background-color',
                        isTriplet ? `rgb(var(${css}))` : `var(${css})`
                    );
                    const channels = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(color)?.slice(1);
                    const hex = channels
                        ?.map((channel) => Number(channel).toString(16).padStart(2, '0'))
                        .join('');
                    // Without a colour of its own the field shows none: black would be a claim.
                    const isRight =
                        hex === undefined
                            ? said === 'unset' && field.matches('.demo-no-color')
                            : said === `unset: #${hex}` &&
                              field.value === `#${hex}` &&
                              !field.matches('.demo-no-color');
                    return isRight
                        ? []
                        : [
                              `${name} says "${said}" and shows ${field.value}, the component has ${hex === undefined ? 'none' : color}`
                          ];
                }
                const [, amount, unit] = /^unset: (-?[\d.]+)([a-z%]*)$/.exec(said) ?? [];
                const plain = /^(-?[\d.]+)([a-z%]*)$/.exec(written);
                // A sum in a unit nobody can work out: nothing is said of it.
                if (amount === undefined)
                    return plain ? [`${name} says "${said}", the component has ${written}`] : [];
                let has = Number(plain?.[1]);
                if (!plain || (plain[2] !== unit && has !== 0)) {
                    const isTime = unit === 's' || unit === 'ms';
                    const size: Record<string, number> = {
                        em: Number.parseFloat(getComputedStyle(root).fontSize),
                        rem: Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
                        ms: 0.001
                    };
                    const computed = compute(
                        root,
                        isTime ? 'animation-duration' : 'margin-left',
                        `var(${css})`
                    );
                    has = Number.parseFloat(computed) / (size[unit] ?? 1);
                }
                return Math.abs(has - Number(amount)) < 0.002
                    ? []
                    : [`${name} says "${said}", the component has ${written} (${has}${unit})`];
            });
        };

        for (const box of document.querySelectorAll('.demo[aria-label^="Playground of "]')) {
            const component = box.getAttribute('aria-label')!.replace('Playground of ', '');
            const group = box.querySelector('.demo-variables')?.closest('details');
            if (!group) continue;
            group.open = true;
            const words = box.querySelectorAll<HTMLInputElement>(
                '.demo-word input, .demo-boolean input'
            );
            for (const word of [undefined, ...words]) {
                word?.click();
                const press = word
                    ? `${word.closest('.demo-control')!.querySelector('.demo-control-name')!.textContent} ${word.parentElement!.textContent}`
                    : 'the start';
                findings.pressed += 1;
                let wrong: string[] = [];
                // A size may take its time to change: the last word counts.
                for (const end = performance.now() + 1500; performance.now() < end;) {
                    await frame();
                    await frame();
                    wrong = compare(box, component);
                    if (wrong.length === 0) break;
                }
                findings.wrong.push(
                    ...wrong.map(
                        (line) => `${component}, ${press.replaceAll(/\s+/g, ' ')}: ${line}`
                    )
                );
            }
        }
        return findings;
    }, components);

/** Opens the group of the variables. */
const openVariables = (box: Locator): Promise<void> =>
    box
        .locator('details', { has: box.page().locator('.demo-variables') })
        .evaluate((group: HTMLDetailsElement) => {
            group.open = true;
        });

/** One word of a prop. */
const word = (box: Locator, prop: string, name: string): Locator =>
    box
        .getByRole('radiogroup', { name: prop, exact: true })
        .getByRole('radio', { name, exact: true });

serveSite();

test.describe('the variables of a playground', () => {
    for (const address of pagesWhere((text) => text.includes('<Playground '))) {
        const folder = path.basename(address, '.html');
        test(`docs/variables: ${folder} says what the component has, after each word`, async ({
            page
        }) => {
            test.setTimeout(120_000);
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await openLive(page, address);
            const { pressed, compared, wrong } = await pressAll(page);

            // A page without a variable to set has nothing to compare.
            expect(pressed > 0).toBe(compared > 0);
            expect(wrong).toEqual([]);
        });
    }

    test('docs/variables: the colours follow the light and the dark page', async ({ page }) => {
        await openLive(page, '/components/highlight-border.html');
        const box = playground(page, 'UiHighlightBorder');
        // Its colour is then the one of the text around it.
        await box.getByRole('switch', { name: 'invert' }).evaluate((field: HTMLInputElement) => {
            field.click();
        });
        await openVariables(box);
        const color = box.locator('.demo-variable input[type=color]').first();

        // Black, and not the empty field of a colour nobody knows.
        await expect(color).not.toHaveClass(/demo-no-color/);
        await expect(color).toHaveValue('#000000');

        await page.emulateMedia({ colorScheme: 'dark' });

        await expect(page.locator('html')).toHaveClass(/dark/);
        await expect(color).toHaveValue('#ffffff');

        const { wrong } = await pressAll(page);

        expect(wrong).toEqual([]);
    });

    test('docs/variables: nothing is measured at rest, nor while the group is closed', async ({
        page
    }) => {
        await openLive(page, '/components/input.html');
        const box = playground(page, 'UiInput');
        await word(box, 'shape', 'pill').check();
        await box.locator('.demo-live').evaluate((live) => {
            // A length is worked out by an `<i>` that stands in the component for that moment.
            globalThis.measured = 0;
            new MutationObserver((records) => {
                const hasCome = records.some(({ addedNodes }) =>
                    [...addedNodes].some((node) => node.nodeName === 'I')
                );
                if (hasCome) globalThis.measured += 1;
            }).observe(live, { subtree: true, childList: true });
        });
        const measured = () => page.evaluate(() => globalThis.measured);
        const label = box.getByRole('textbox', { name: 'label', exact: true });
        await box.locator('details').evaluateAll((groups) => {
            for (const group of groups as HTMLDetailsElement[])
                group.open = !group.querySelector('.demo-variables');
        });
        await label.pressSequentially('closed', { delay: 50 });

        expect(await measured()).toBe(0);

        await openVariables(box);

        await expect.poll(measured).toBe(1);

        // Long enough for many pictures.
        await page.waitForTimeout(500);

        expect(await measured()).toBe(1);

        await label.pressSequentially('open', { delay: 50 });

        expect(await measured()).toBeLessThanOrEqual(5);
    });
});
