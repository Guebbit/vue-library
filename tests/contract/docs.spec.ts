/**
 * The rules of the docs, folder by folder: every prop has a control, a sample or a reason, every
 * component has its page, and the page shows it.
 *
 * One component: `npm run test:unit -- tests/contract/docs.spec.ts -t "button/"`.
 */
// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { slugify } from '@mdit-vue/shared';
import { describe, expect, it } from 'vitest';
import { expandApi } from '../../docs/.vitepress/theme/markdown/api-tables';
import { createCodeFiles } from '../../docs/.vitepress/theme/markdown/code-files';
import { createImports } from '../../docs/.vitepress/theme/markdown/html';
import type { Controls } from '../../docs/examples/types';
import type { ApiFile } from '../../scripts/docs/api/types';
import { readComponentPages, readPage } from '../../scripts/docs/catalog/pages';
import { headingSlugs } from '../../scripts/docs/code-citations';
import { listExamples } from '../../scripts/docs/examples/read';
import { ROOT } from '../../scripts/docs/repo-references';
import { FIXTURE, listFolders, playgroundFile } from '../../scripts/docs/sources';
import { checkControls } from '../support/examples/check-controls';
import { fencedBlocks } from '../support/examples/fenced-blocks';

const controlsFiles = import.meta.glob<Controls>('/docs/examples/*/controls.ts', {
    import: 'default'
});

const folders = listFolders();

/** Reads a file of the repo; `''` when it is missing. */
const read = (file: string): string => {
    const at = path.join(ROOT, file);
    return existsSync(at) ? readFileSync(at, 'utf8') : '';
};

/** How the comment of a word starts that means the same in every component. */
const SHARED_COMMENTS: Record<string, string> = {
    vars: "css-ui's variables of this component, without their prefix. Unset: css-ui's values.",
    active: 'Selected: writes the class `active`, which `animate="active"` answers to. Only a look.',
    current: 'The open page: writes `aria-current="page"`, and `animate="active"` answers to it.',
    to: 'Router address: makes it a link. Wins over `href`.'
};

/**
 * The same where the word marks something else: a step of a timeline is no page. An entry of a
 * dropdown and a card of the fan have no `animate` to answer, and the credit card's has no `active`.
 */
const OWN_COMMENTS: Record<string, string> = {
    'UiCardCredit.current': 'The open page: writes `aria-current="page"`. Unset: not marked.',
    'UiCardFanCard.current':
        'This card is the open page: writes `aria-current="page"`. Unset follows the router',
    'UiDropdownItem.active': 'Selected: writes the class `active`. Only a look.',
    'UiDropdownItem.current': 'The open page: writes `aria-current="page"` and looks chosen.',
    'UiPanelTimelineTreeSlot.current':
        'The step the user is at: writes `aria-current="step"`, and `animate="active"` answers to it.'
};

/** The headings under "Use". */
const USE_GROUPS = ['You must', 'Keyboard and screen readers', 'Good to know'];

/** The page of a folder. The fixture's is not among the components. */
const pageFile = (folder: string): string =>
    folder === FIXTURE.folder ? 'docs/library/fixture.md' : `docs/components/${folder}.md`;

/** Shown beside its twin without a role, though only roles differ: why. */
const SECOND_WITH_ROLE: Record<string, string> = {
    'fixture/button-tonal-primary': 'the tests of the site need a demo with a colour of its own',
    'highlight-belt/highlight-belt-hosts-primary': 'the role is on the belt alone, not on the card'
};

/** An example without the examples' own role, and without the ending of an `id` that tells twins apart. */
const withoutRole = (example: string): string =>
    read(`docs/examples/${example}.vue`)
        .replaceAll(/\scolor="brand"/g, '')
        .replaceAll(/-(?:plain|brand)(?=")/g, '')
        .replaceAll(/\s+|(?<=>)\s*>/g, '');

/** Folders whose page prints once what most of their components share. */
const FAMILIES = folders.filter(({ components }) => components.length > 3);

/** How many rows start with these cells. */
const count = (text: string, cells: string): number =>
    text.split('\n').filter((line) => line.startsWith(cells)).length;

describe('a page of many components', () => {
    it('is asked for: input-choice, input-select, input-upload', () => {
        expect(FAMILIES.map(({ folder }) => folder).toSorted()).toEqual([
            'input-choice',
            'input-select',
            'input-upload'
        ]);
    });

    it.each(FAMILIES)('$folder: no class and no variable is lost', ({ folder }) => {
        const api = JSON.parse(read(`docs/generated/api/${folder}.json`)) as ApiFile;
        const page = expandApi(
            { name: folder },
            {
                sources: {
                    folders,
                    catalog: { items: [], categories: [], tags: [] },
                    readApi: () => api,
                    codeFiles: createCodeFiles()
                },
                imports: createImports(),
                isSearch: false,
                nextStory: () => ''
            }
        );
        /** What a section says of one component: the shared parts that name it, and its own. */
        const told = (title: string, name: string): string => {
            const [, section] = page.split(`## ${title}\n`);
            const [start, ...own] = section.split(/^## /m, 1)[0].split(/^### /m);
            const shared = start.split(/^(?=On .*:$)/m).filter((part) => {
                const [line] = part.split('\n', 1);
                if (line.startsWith('On all but')) return !line.includes(`\`${name}\``);
                return line.startsWith('On all') || line.includes(`\`${name}\``);
            });
            return [...shared, ...own.filter((part) => part.startsWith(`${name}\n`))].join('\n');
        };
        const missing = api.components.flatMap(({ name, classes, parts, variables }) => [
            ...variables
                .filter((row) => count(told('Variables', name), `| \`${row.name}\` |`) !== 1)
                .map((row) => `${name} variable ${row.name}`),
            ...parts
                .filter(
                    (row) =>
                        count(told('Classes', name), `| \`${row.part}\` | \`${row.class}\``) !== 1
                )
                .map((row) => `${name} part ${row.part}`),
            ...[...new Set(classes.map(({ option }) => option))]
                .filter(
                    (option) =>
                        count(told('Classes', name), `| \`${option}\` |`) !==
                        classes.filter((row) => row.option === option).length
                )
                .map((option) => `${name} option ${option}`)
        ]);

        expect(missing).toEqual([]);
    });
});

describe.each(folders)('$folder/', ({ folder, components }) => {
    it(`${folder}/controls: each prop has a control, a sample or a reason`, async () => {
        const file = `/docs/examples/${folder}/controls.ts`;
        const { components: api } = JSON.parse(
            read(`docs/generated/api/${folder}.json`)
        ) as ApiFile;

        expect(Object.keys(controlsFiles)).toContain(file);
        expect(checkControls(api, await controlsFiles[file]())).toEqual([]);
    });

    it.skipIf(folder === FIXTURE.folder)(
        `${folder}/skips: a reason leads on, to a title of the page or by a link`,
        async () => {
            const controls = await controlsFiles[`/docs/examples/${folder}/controls.ts`]();
            const reasons = Object.values(controls).flatMap(({ skip = {} }) => Object.values(skip));
            const here = headingSlugs(read(pageFile(folder)));
            const lost = reasons.filter((reason) => {
                const titles = [...reason.matchAll(/"([^"]+)" below/g)].map(([, title]) => title);
                const links = [...reason.matchAll(/\]\(\/([^)#]+)(?:#([^)]+))?\)/g)];
                return (
                    titles.length + links.length === 0 ||
                    titles.some((title) => !here.has(slugify(title))) ||
                    links.some(
                        ([, page, anchor]) =>
                            !existsSync(path.join(ROOT, `docs/${page}.md`)) ||
                            (anchor && !headingSlugs(read(`docs/${page}.md`)).has(anchor))
                    )
                );
            });

            expect(lost).toEqual([]);
        }
    );

    it(`${folder}/comments: a shared word is told in the shared words`, () => {
        const { components: api } = JSON.parse(
            read(`docs/generated/api/${folder}.json`)
        ) as ApiFile;
        const others = api.flatMap(({ name, props }) =>
            props
                .filter(
                    (prop) =>
                        Object.hasOwn(SHARED_COMMENTS, prop.name) &&
                        !prop.description.startsWith(
                            OWN_COMMENTS[`${name}.${prop.name}`] ?? SHARED_COMMENTS[prop.name]
                        )
                )
                .map((prop) => `${name}.${prop.name}: ${prop.description}`)
        );

        expect(others).toEqual([]);
    });

    it(`${folder}/page: shows each component with its playground and its tables`, () => {
        const page = read(pageFile(folder));

        for (const { name } of components) {
            expect(page).toContain(`<Playground of="${name}" />`);
            expect(read(`docs/examples/${folder}/${playgroundFile(folder, name)}.vue`)).toContain(
                'v-bind="values"'
            );
        }
        expect(page).toContain(`<Api name="${folder}" />`);
    });

    it.skipIf(folder === FIXTURE.folder)(
        `${folder}/shortest code: right under the first demo, for each component`,
        () => {
            const page = read(pageFile(folder));
            const [start] = page.slice(page.search(/^<Demo /m)).split(/^## /m, 1);
            const codes = [...start.matchAll(/^```vue-html\n(.*?)^```/gms)].map(([, code]) => code);

            for (const { name } of components)
                expect(
                    codes.some((code) => new RegExp(String.raw`<${name}[\s/>]`).test(code))
                ).toBe(true);
        }
    );

    it(`${folder}/demos: none shows again what the switch for a role shows`, () => {
        const demos = [...read(pageFile(folder)).matchAll(/^<Demo name="([^"]+)"/gm)].map(
            ([, name]) => name
        );
        const twins = demos.filter(
            (name) =>
                name.endsWith('-primary') &&
                !(name in SECOND_WITH_ROLE) &&
                demos.some(
                    (other) =>
                        other === name.replace(/primary$/, 'default') &&
                        withoutRole(other) === withoutRole(name)
                )
        );

        expect(twins).toEqual([]);
    });

    it.skipIf(folder === FIXTURE.folder)(`${folder}/try it: is the first section`, () => {
        const page = read(pageFile(folder)).replaceAll(/^```.+?^```/gms, '');

        expect(/^## (.+)$/m.exec(page)?.[1]).toBe('Try it');
    });

    it.skipIf(folder === FIXTURE.folder)(`${folder}/use: in the three groups, in order`, () => {
        const [, use = ''] = /^## Use\n(.*?)^<Api /ms.exec(read(pageFile(folder))) ?? [];
        const groups = [...use.matchAll(/^### (.+)$/gm)].map(([, title]) => title);

        // A group without a line is left out; what is told in a guide needs no list here.
        expect(use).not.toBe('');
        expect(groups).toEqual(USE_GROUPS.filter((title) => groups.includes(title)));
        expect(/^- /m.test(use.split(/^### /m, 1)[0])).toBe(false);
    });

    it(`${folder}/code: fits its block, 72 columns`, () => {
        const blocks = fencedBlocks(read(pageFile(folder)), 'vue-html', 'ts');
        const playgrounds = components.map(({ name }) =>
            read(`docs/examples/${folder}/${playgroundFile(folder, name)}.vue`).replace(
                /^.*?<template>/s,
                ''
            )
        );
        const long = [...blocks.map(({ code }) => code), ...playgrounds]
            .flatMap((code) => code.split('\n'))
            // The printer breaks the line of the component itself.
            .filter((line) => line.length > 72 && !line.includes('v-bind="values"'));

        expect(long).toEqual([]);
    });

    it(`${folder}/defaults: what a comment calls the default stands in the Default column`, () => {
        const { components: api } = JSON.parse(
            read(`docs/generated/api/${folder}.json`)
        ) as ApiFile;
        const untold = api.flatMap(({ name, props }) =>
            props
                .filter(
                    (prop) =>
                        /Unset(?: is| means|:) `[^`]+`/.test(prop.description) &&
                        prop.unset === undefined &&
                        prop.default === undefined
                )
                .map((prop) => `${name}.${prop.name}: ${prop.description}`)
        );

        expect(untold).toEqual([]);
    });

    it.skipIf(folder === FIXTURE.folder)(`${folder}/frontmatter: is right`, () => {
        const page = readPage(folder, read(pageFile(folder)));

        expect(
            readComponentPages([page], { folders, classes: {}, examples: listExamples })
        ).toHaveLength(1);
    });
});

it('guide/overlays: names every `closedby` that lets Escape close a dialog that is not modal', () => {
    const { components } = JSON.parse(read('docs/generated/api/dialog.json')) as ApiFile;
    const { values = [] } = components[0].props.find(({ name }) => name === 'closedby')!;
    const [sentence] = /^A dialog with `non-modal`.*?\./m.exec(read('docs/guide/overlays.md'))!;

    // That the browser does so is `tests/browser/keyboard/overlays.spec.ts`.
    expect(values.filter((word) => !sentence.includes(`closedby="${word}"`))).toEqual(['none']);
});

it('guide/code: a file that a guide shows fits its block, 72 columns', () => {
    const shown = readdirSync(path.join(ROOT, 'docs/guide')).flatMap((page) =>
        [...read(`docs/guide/${page}`).matchAll(/^<<< (\S+)/gm)].map(([, file]) =>
            path.join('docs/guide', file)
        )
    );
    const long = shown.flatMap((file) =>
        read(file)
            .split('\n')
            .filter((line) => line.length > 72)
            .map((line) => `${file}: ${line.trim()}`)
    );

    expect(shown.length).toBeGreaterThan(5);
    expect(long).toEqual([]);
});
