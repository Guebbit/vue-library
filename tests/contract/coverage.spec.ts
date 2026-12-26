/**
 * Nothing of css-ui is missing: every component folder of css-ui has a Vue component, a page, an
 * example compared with css-ui's own, and live controls for each of its components. And the other
 * way round: no component and no page for a folder css-ui does not have.
 *
 * One folder: `npm run test:unit -- tests/contract/coverage.spec.ts -t "button/"`.
 */
// @vitest-environment node
import { existsSync, globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { type ExampleFile, listExamples } from '../../scripts/docs/examples/read';
import { ROOT } from '../../scripts/docs/repo-references';
import { componentMap } from '../../src/generated/component-map';
import { cssUiLevels } from '../../src/generated/css-ui-levels';

/**
 * Folders css-ui has and we do not, each with the reason. For something css-ui has not finished:
 * nobody lists a folder to turn this green, and one that is built must leave the list.
 */
const WAITING: Readonly<Record<string, string>> = {};

/** What the repo has for the folders of css-ui. */
interface Library {
    /** Component → its folder. */
    components: Readonly<Record<string, string>>;
    /** The text of `docs/components/<folder>.md`; `undefined` without one. */
    pageOf: (folder: string) => string | undefined;
    examplesOf: (folder: string) => Pick<ExampleFile, 'kind'>[];
    waiting: Readonly<Record<string, string>>;
}

/** The repo as it is. */
const library: Library = {
    components: Object.fromEntries(
        Object.entries(componentMap).map(([name, { folder }]) => [name, folder])
    ),
    pageOf: (folder) => {
        const file = path.join(ROOT, `docs/components/${folder}.md`);
        return existsSync(file) ? readFileSync(file, 'utf8') : undefined;
    },
    examplesOf: listExamples,
    waiting: WAITING
};

/** What a folder of css-ui lacks here, in words. */
const lacks = (
    folder: string,
    { components, pageOf, examplesOf, waiting }: Library = library
): string[] => {
    const names = Object.keys(components).filter((name) => components[name] === folder);
    const page = pageOf(folder);
    if (folder in waiting)
        return names.length > 0 || page !== undefined
            ? [`${folder} is built: take it off the waiting list`]
            : [];
    return [
        names.length === 0 && 'no component in src/components',
        page === undefined && `no page docs/components/${folder}.md`,
        examplesOf(folder).every(({ kind }) => kind !== 'compared') &&
            "no example compared with one of css-ui's",
        ...names.map(
            (name) =>
                page?.includes(`<Playground of="${name}" />`) !== true &&
                `no <Playground of="${name}" /> on its page`
        )
    ].filter((problem) => typeof problem === 'string');
};

const folders = Object.keys(cssUiLevels);

/** The entries of the waiting list that are no folder of css-ui, or say no reason. */
const wrongWaits = (waiting: Library['waiting']): string[] =>
    Object.entries(waiting)
        .filter(([folder, reason]) => !folders.includes(folder) || reason.trim() === '')
        .map(([folder]) => folder);

describe('the folders of css-ui', () => {
    // The installed css is the second source: a list that lost a folder would hide what it lost.
    it('are all in the list the tests below read', () => {
        const css = globSync('{atoms,molecules,organisms}/*.css', {
            cwd: path.join(ROOT, 'node_modules/@guebbit/css-ui/dist')
        });

        expect(folders).not.toEqual([]);
        expect(folders.toSorted()).toEqual(
            css.map((file) => path.basename(file, '.css')).toSorted()
        );
    });

    it.each(folders)('%s/coverage: has all it needs', (folder) => {
        expect(lacks(folder)).toEqual([]);
    });

    it('are the only ones with a page', () => {
        const others = globSync('*.md', { cwd: path.join(ROOT, 'docs/components') })
            .map((file) => path.basename(file, '.md'))
            .filter((page) => !folders.includes(page));

        expect(others).toEqual([]);
    });

    it('are the only ones with a component', () => {
        const others = globSync('*/', { cwd: path.join(ROOT, 'src/components') })
            .map((folder) => path.basename(folder))
            .filter((folder) => !folders.includes(folder));

        expect(others).toEqual([]);
    });

    it('are the only ones that wait, each with a reason', () => {
        expect(wrongWaits(WAITING)).toEqual([]);
    });
});

describe('what is missing', () => {
    it.each<[string, Partial<Library>, string]>([
        ['component', { components: {} }, 'no component in src/components'],
        ['page', { pageOf: () => undefined }, 'no page docs/components/button.md'],
        [
            'compared example',
            { examplesOf: () => [{ kind: 'ours' }] },
            "no example compared with one of css-ui's"
        ],
        [
            'playground',
            { pageOf: () => '<Playground of="UiButton" />' },
            'no <Playground of="UiButtonGroup" /> on its page'
        ]
    ])('is named: a %s', (_, planted, expected) => {
        expect(lacks('button', { ...library, ...planted })).toContain(expected);
    });

    // The list is empty today: without this, its check would judge nothing.
    it('may not wait without a reason, nor as a folder css-ui does not have', () => {
        expect(wrongWaits({ button: 'It is not finished.', card: ' ', cards: 'Later.' })).toEqual([
            'card',
            'cards'
        ]);
    });

    it('may wait on the list, and not once it is built', () => {
        const waiting = { button: 'css-ui has not finished it' };

        expect(
            lacks('button', { ...library, waiting, components: {}, pageOf: () => undefined })
        ).toEqual([]);
        expect(lacks('button', { ...library, waiting })).toEqual([
            'button is built: take it off the waiting list'
        ]);
    });
});
