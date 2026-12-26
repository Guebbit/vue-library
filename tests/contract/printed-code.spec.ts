/**
 * What a reader copies out of a playground compiles: the code at the start of each one, and after
 * every single move of a control, and on walks of several moves, in one strict program that knows our
 * own source. The code on the pages of the components, in the guides and in the recipes goes through it too.
 */
// @vitest-environment node
import { mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { importBlock, startCodeOf } from '../../docs/.vitepress/theme/markdown/import-block';
import { readPlaygroundOf } from '../../docs/.vitepress/theme/markdown/playground';
import type { Controls } from '../../docs/examples/types';
import type { ApiFile } from '../../scripts/docs/api/types';
import { ROOT } from '../../scripts/docs/repo-references';
import { FIXTURE, listFolders } from '../../scripts/docs/sources';
import { fencedBlocks } from '../support/examples/fenced-blocks';
import { type PrintedCode, printEveryChange, printWalks } from '../support/examples/printed-code';
import { writeTree } from '../support/unit/made-up-css-ui';
import { typeErrors } from '../support/unit/run-compiler';

const controlsFiles = import.meta.glob<Controls>('/docs/examples/*/controls.ts', {
    import: 'default',
    eager: true
});

/** How often each playground is walked through: enough for most pairs of words, in seconds. */
const WALKS = 16;

/** Component → its printed codes. The private fixture cannot be copied: no app can import it. */
const printed: { component: string; single: PrintedCode[]; walked: PrintedCode[] }[] = listFolders()
    .filter(({ folder }) => folder !== FIXTURE.folder)
    .flatMap(({ folder }) => {
        const api = JSON.parse(
            readFileSync(path.join(ROOT, `docs/generated/api/${folder}.json`), 'utf8')
        ) as ApiFile;
        const controls = controlsFiles[`/docs/examples/${folder}/controls.ts`];
        return api.components.map((component) => {
            const settings = controls[component.name];
            const source = readPlaygroundOf(api, component.name);
            return {
                component: component.name,
                single: printEveryChange(component, settings, source),
                walked: printWalks(component, settings, source, WALKS)
            };
        });
    });

/** Every code with a name for its file, and its component and move for the messages. */
const codes = printed.flatMap(({ component, single, walked }) =>
    Object.entries({ single, walked }).flatMap(([kind, list]) =>
        list.map(({ code, move }, index) => ({
            file: `codes/${component}-${kind}-${index}`,
            name: `${component} ${move}`,
            code
        }))
    )
);

/** What a piece of code needs of ours: a snippet further down a page has no import of its own. */
const importOf = (code: string): string => {
    const names = new Set(code.match(/\bUi[A-Z]\w*|\b[a-z]\w*HostClass\b/g));
    return `import { ${[...names].join(', ')} } from '@guebbit/vue-ui';`;
};

/** The fenced blocks of one language. */
const codesOf = (language: string, text: string): string[] =>
    fencedBlocks(text, language).map(({ code }) => code);

/** Component → its page's codes: those under the "Import" block, with its import, then the others. */
const snippets: { file: string; page: string; code: string }[] = listFolders()
    .filter(({ folder }) => folder !== FIXTURE.folder)
    .flatMap((folder) => {
        const page = readFileSync(path.join(ROOT, `docs/components/${folder.folder}.md`), 'utf8');
        const start = startCodeOf(page);
        const imported = /^import \{.*?\} from '@guebbit\/vue-ui';$/ms.exec(
            importBlock(folder, [], start)
        )![0];
        const [first] = page.slice(page.search(/^<Demo /m)).split(/^## /m, 1);
        return codesOf('vue-html', page).map((code, index) => ({
            file: `${folder.folder}-${index}`,
            page: folder.folder,
            code: [
                '<script setup lang="ts">',
                "import { computed, reactive, ref, type FunctionalComponent } from 'vue';",
                start.includes(code) ? imported : importOf(code),
                // A page declares what its code uses above it, the types of ours with their import.
                ...codesOf('ts', start.includes(code) ? first : page),
                // A drawing of the app's own: every page may write one without saying so.
                ...[...new Set(code.match(/(?<=<)[A-Z]\w*Icon\b/g))].map(
                    (name) => `declare const ${name}: FunctionalComponent;`
                ),
                '</script>',
                '',
                `<template>\n${code}</template>`
            ].join('\n')
        }));
    });

/** What the reader's app has: Nuxt's own function, and a component. */
const OF_THE_APP: Readonly<Record<string, string>> = {
    defineNuxtConfig:
        "declare const defineNuxtConfig: (config: { css: string[]; vite: import('vite').UserConfig }) => object;",
    Reviews: "declare const Reviews: import('vue').Component;"
};

/** The blocks of code that stand in the guides and the recipes themselves. */
const guides: { file: string; language: string; code: string; whole: string }[] = [
    'guide',
    'recipes'
].flatMap((folder) =>
    readdirSync(path.join(ROOT, 'docs', folder)).flatMap((name) => {
        const page = readFileSync(path.join(ROOT, 'docs', folder, name), 'utf8');
        const blocks = fencedBlocks(page);
        return blocks.map(({ language, code }, index) => {
            const script = [
                "import { createSSRApp, ref } from 'vue';",
                importOf(code),
                ...Object.entries(OF_THE_APP)
                    .filter(([own]) => code.includes(own))
                    .map(([, declaration]) => declaration)
            ];
            const wholes: Partial<Record<string, string>> = {
                vue: code,
                ts: [...script, code].join('\n'),
                'vue-html': [
                    '<script setup lang="ts">',
                    ...script,
                    // A page declares what its markup uses right above it.
                    ...(blocks[index - 1]?.language === 'ts' ? [blocks[index - 1].code] : []),
                    '</script>',
                    '',
                    `<template>\n${code}</template>`
                ].join('\n')
            };
            return {
                file: `guides/${folder}-${path.basename(name, '.md')}-${index}.${language === 'ts' ? 'ts' : 'vue'}`,
                language,
                code,
                whole: wholes[language] ?? ''
            };
        });
    })
);

/** File → component and move, for the messages. */
const moves = new Map(codes.map(({ file, name }) => [file, name]));

/** An error with the move in place of the file. */
const nameMove = (line: string): string =>
    line.replace(/^(codes\/.*?)\.vue/, (_, file: string) => moves.get(file) ?? file);

/** What is wrong in all of them, a line each. One program for both tests: it costs seconds. */
const compileAll = async (): Promise<string[]> => {
    const root = mkdtempSync(path.join(os.tmpdir(), 'vue-ui-printed-'));
    folders.push(root);
    writeTree(root, {
        'tsconfig.json': JSON.stringify({
            extends: path.join(ROOT, 'node_modules/@vue/tsconfig/tsconfig.dom.json'),
            include: ['css.d.ts', 'codes/**/*', 'pages/**/*', 'guides/**/*'],
            compilerOptions: {
                noEmit: true,
                // The names of an import that a snippet leaves for the next one.
                noUnusedLocals: false,
                types: [],
                paths: { '@guebbit/vue-ui': [path.join(ROOT, 'src/index.ts')] }
            },
            vueCompilerOptions: { strictTemplates: true }
        }),
        // What `vite/client` says of a css file.
        'css.d.ts': "declare module '*.css';",
        ...Object.fromEntries(codes.map(({ file, code }) => [`${file}.vue`, code])),
        ...Object.fromEntries(snippets.map(({ file, code }) => [`pages/${file}.vue`, code])),
        ...Object.fromEntries(
            guides.filter(({ whole }) => whole !== '').map(({ file, whole }) => [file, whole])
        )
    });
    symlinkSync(path.join(ROOT, 'node_modules'), path.join(root, 'node_modules'), 'dir');
    const output = await typeErrors(root, root);
    // An error without a file is one of the settings: it must not pass for silence.
    return output.split('\n').filter((line) => line.includes('error TS') && /^\S/.test(line));
};

/** Made here, removed at the end. */
const folders: string[] = [];

let compiled: Promise<string[]>;

beforeAll(() => {
    compiled = compileAll();
});

afterAll(() => {
    for (const folder of folders) rmSync(folder, { recursive: true, force: true });
});

describe('the printed code of every playground', () => {
    it('fits its block, 72 columns', () => {
        const long = codes.flatMap(({ name, code }) =>
            code
                .split('\n')
                // An address cannot be broken.
                .filter((line) => line.length > 72 && !line.startsWith("// import '"))
                .map((line) => `${name}: ${line}`)
        );

        expect(long).toEqual([]);
    });

    it('compiles under strict vue-tsc, after any one move and after several', async () => {
        const errors = await compiled;

        // The review counted 1,992: far fewer would mean that the moves are no longer made.
        expect(printed.flatMap(({ single }) => single).length).toBeGreaterThan(1900);
        expect(printed.flatMap(({ walked }) => walked).length).toBeGreaterThan(1500);
        expect(
            errors.filter((line) => !/^(?:pages|guides)\//.test(line)).map((line) => nameMove(line))
        ).toEqual([]);
    }, 180_000);
});

describe('the code on every page', () => {
    it('compiles with the "Import" block above it, and with what the page declares', async () => {
        const errors = await compiled;

        expect(snippets.length).toBeGreaterThan(70);
        expect(errors.filter((line) => line.startsWith('pages/'))).toEqual([]);
    }, 180_000);
});

describe('the code that stands in a guide or a recipe itself', () => {
    it('fits its block, 72 columns, but for the lines of a shell', () => {
        const long = guides
            .filter(({ language }) => language !== 'sh')
            .flatMap(({ file, code }) =>
                code
                    .split('\n')
                    .filter((line) => line.length > 72)
                    .map((line) => `${file}: ${line}`)
            );

        expect(long).toEqual([]);
    });

    it('compiles, with what the page declares right above it', async () => {
        const errors = await compiled;

        // Another language than these is compiled by nobody.
        expect([...new Set(guides.map(({ language }) => language))].toSorted()).toEqual([
            'json',
            'sh',
            'ts',
            'vue',
            'vue-html'
        ]);
        expect(guides.filter(({ whole }) => whole !== '').length).toBeGreaterThan(5);
        expect(errors.filter((line) => line.startsWith('guides/'))).toEqual([]);
    }, 180_000);
});
