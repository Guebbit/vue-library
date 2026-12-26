/**
 * Every example drawn with no other css than the files the resolver names for its components, and
 * with the whole of css-ui: each computed style is the same. An option that writes a class of
 * another css-ui folder is found here; its options file names that folder in `styles`.
 *
 * One component: `npm run test:visual -- resolver-css --grep "highlight-popup/"`.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { listExamples, titleOf } from '../../scripts/docs/examples/read';
import { ROOT } from '../../scripts/docs/repo-references';
import { VueUiResolver } from '../../src/resolver';
import { expect, type Stage, test } from '../support/browser/stage';

const require = createRequire(import.meta.url);

/** What stands in the page beside the components' own css, in the order of `page/main.ts`. */
const COMMON = [
    require.resolve('@guebbit/css-ui/dist/roles.css'),
    path.join(ROOT, 'docs/theme/roles.css'),
    path.join(ROOT, 'tests/browser/page/stage.css')
];

const WHOLE = '@guebbit/css-ui/dist/css-ui.css';

const { resolve } = VueUiResolver();

/**
 * The css files of every component a file names, as a bundler loads them: each once. In a tag, or in
 * the script, as `:as="UiCard"` needs it.
 */
const filesFor = (source: string): string[] => [
    ...new Set(
        [...source.matchAll(/\bUi[A-Z]\w+/g)].flatMap(([name]) => resolve(name)?.sideEffects ?? [])
    )
];

const textOf = (file: string): string =>
    readFileSync(path.isAbsolute(file) ? file : require.resolve(file), 'utf8');

/** Puts files into the page once, by their name. */
const sendFiles = async (stage: Stage, files: string[]): Promise<void> => {
    const missing = await stage.page.evaluate((names) => {
        globalThis.cssTexts ??= {};
        return names.filter((name) => !(name in globalThis.cssTexts!));
    }, files);
    await stage.page.evaluate(
        (texts) => {
            Object.assign(globalThis.cssTexts!, texts);
        },
        Object.fromEntries(missing.map((name) => [name, textOf(name)]))
    );
};

declare global {
    /** The css files a test has sent, by name. */
    var cssTexts: Record<string, string> | undefined;
}

/** One property of one element that differs, for the report. */
type Difference = string;

/**
 * Reads what is drawn twice, with the whole css and with the files alone, and gives what differs.
 * The page's own css is off meanwhile; the example's `<style>` stays.
 */
const compareCss = (stage: Stage, example: string, files: string[]) =>
    stage.show({ example }, (root) =>
        root.evaluate(
            (drawn, { whole, some, common }): Difference[] => {
                const own = [...document.styleSheets].filter(
                    ({ ownerNode }) =>
                        ownerNode instanceof HTMLLinkElement ||
                        (ownerNode as HTMLElement).dataset.viteDevId !== undefined
                );
                const style = document.createElement('style');
                document.head.prepend(style);
                const elements = [...drawn.querySelectorAll('*')];

                /** Every property of every element, and of what it draws by itself. */
                const read = (names: string[]): Map<string, string>[] => {
                    style.textContent = [...names, ...common]
                        .map((name) => globalThis.cssTexts![name])
                        .join('\n');
                    // The first look at a closed list gives its `@starting-style`.
                    for (const element of elements)
                        getComputedStyle(element).getPropertyValue('opacity');
                    for (const animation of document.getAnimations()) {
                        if (animation.timeline !== document.timeline) continue;
                        animation.pause();
                        animation.currentTime = 600;
                    }
                    return elements.flatMap((element) =>
                        [null, '::before', '::after', '::marker', '::backdrop'].map((piece) => {
                            const computed = getComputedStyle(element, piece);
                            const isThere =
                                !piece?.match(/before|after/) ||
                                !['none', 'normal'].includes(computed.content);
                            return new Map(
                                isThere
                                    ? [...computed]
                                          // A variable another folder registers has a value on every
                                          // element, and draws nothing.
                                          .filter((name) => !name.startsWith('--'))
                                          .map((name) => [name, computed.getPropertyValue(name)])
                                    : []
                            );
                        })
                    );
                };

                for (const sheet of own) sheet.disabled = true;
                const [all, few] = [read([whole]), read(some)];
                for (const sheet of own) sheet.disabled = false;
                style.remove();

                return all.flatMap((before, index) => {
                    const element = elements[Math.floor(index / 5)];
                    const name = `${element.tagName.toLowerCase()}.${element.getAttribute('class') ?? ''}`;
                    return [...new Set([...before.keys(), ...few[index].keys()])]
                        .filter((key) => before.get(key) !== few[index].get(key))
                        .map(
                            (key) =>
                                `${name}: ${key} ${before.get(key) ?? 'none'} → ${few[index].get(key) ?? 'none'}`
                        );
                });
            },
            { whole: WHOLE, some: files, common: COMMON }
        )
    );

/** All but the private fixture, which no resolver knows. */
const examples = listExamples().filter(({ folder }) => folder !== 'fixture');

// The css is the same in every engine. Firefox gives a closed list another `grid-template-columns` at
// the second look, also with the same css twice.
test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'one engine is enough for a missing file'
);

for (const folder of new Set(examples.map((example) => example.folder)))
    test(`${folder}/ with the resolver's css alone`, async ({ stage }) => {
        const found: Record<string, string[]> = {};
        for (const example of examples.filter((one) => one.folder === folder)) {
            const files = filesFor(example.source);
            await sendFiles(stage, [WHOLE, ...COMMON, ...files]);
            for (const { name } of example.regions) {
                const { seen } = await compareCss(stage, titleOf(example, name), files);
                if (seen.length > 0) found[titleOf(example, name)] = seen.slice(0, 6);
            }
        }
        expect(found).toEqual({});
    });
