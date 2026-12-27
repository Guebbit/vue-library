/**
 * The reader of example files and the region loader, on folders written for the test: what each file
 * is, and one region built as a component by Vite 8 and by VitePress's own Vite 5.
 */
// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vue from '@vitejs/plugin-vue';
import { build, createServer } from 'vite';
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { exampleRegions } from '../../../../scripts/docs/examples/plugin';
import {
    folderOf,
    levelOf,
    listExamples,
    readExample,
    titleOf
} from '../../../../scripts/docs/examples/read';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { scratchFolder } from '../../../support/unit/made-up-css-ui';

/** An example of two regions with a style of its own. */
const EXAMPLE = `<script setup lang="ts">
const word = 'shared script';
</script>

<template>
    <!-- #region first -->
    <p class="one">
        {{ word }}
    </p>
    <!-- #endregion first -->
    <!-- #region second-one -->
    <b>two</b>
    <b>three</b>
    <!-- #endregion second-one -->
</template>

<style>
.one {
    color: red;
}
</style>
`;

/** Where the example lies in every scratch folder. */
const FILE = 'docs/examples/button/button-made-up.vue';

/** The example with another template. */
const withTemplate = (template: string): string => `<template>\n${template}\n</template>\n`;

/** Builds one import with Vite 8, and gives all it wrote. */
const buildVite = async (folder: string, style?: 'keep' | 'apart'): Promise<string> => {
    const output = path.join(folder, 'out');
    await build({
        root: folder,
        configFile: false,
        logLevel: 'silent',
        plugins: [
            exampleRegions({ style }),
            vue({ template: { compilerOptions: { whitespace: 'preserve' } } })
        ],
        build: {
            outDir: output,
            minify: false,
            lib: { entry: 'main.js', formats: ['es'], fileName: 'out' },
            rolldownOptions: { external: ['vue'] }
        }
    });
    return readdirSync(output)
        .map((file) => readFileSync(path.join(output, file), 'utf8'))
        .join('\n');
};

/** A folder with the example and an entry that imports one path of it. */
const appWith = (address: string): string =>
    scratchFolder({ [FILE]: EXAMPLE, 'main.js': `export { default } from '${address}';` });

/** Builds a site of one page that shows one region. */
const buildSite = (region: string) => {
    const folder = scratchFolder({
        [FILE]: EXAMPLE,
        'package.json': '{ "type": "module" }',
        'docs/index.md': `<script setup>\nimport Example from './examples/button/button-made-up.${region}.vue';\n</script>\n\n<Example />\n`,
        'docs/.vitepress/config.ts': [
            `import { exampleRegions } from '${ROOT}/scripts/docs/examples/plugin';`,
            'export default {',
            "    vue: { template: { compilerOptions: { whitespace: 'preserve' } } },",
            '    vite: { plugins: [exampleRegions()] }',
            '};'
        ].join('\n')
    });
    symlinkSync(path.join(ROOT, 'node_modules'), path.join(folder, 'node_modules'));
    const { status, stdout, stderr } = spawnSync(
        process.execPath,
        [path.join(ROOT, 'node_modules/vitepress/bin/vitepress.js'), 'build', 'docs'],
        { cwd: folder, encoding: 'utf8', timeout: 60_000 }
    );
    return { folder, status, output: stdout + stderr };
};

describe('readExample', () => {
    it('gives the regions, the shown source and the style', () => {
        const folder = scratchFolder({ [FILE]: EXAMPLE });

        const example = readExample(path.join(folder, FILE));

        expect(example).toMatchObject({
            folder: 'button',
            file: 'button-made-up',
            kind: 'compared',
            regions: [
                { name: 'first', template: '<p class="one">\n    {{ word }}\n</p>' },
                { name: 'second-one', template: '<b>two</b>\n<b>three</b>' }
            ],
            style: '.one {\n    color: red;\n}'
        });
        expect(example.source).toBe(
            EXAMPLE.split('\n')
                .filter((line) => !line.includes('region '))
                .join('\n')
        );
    });

    it('gives a region the caption it was given, else its name', () => {
        const folder = scratchFolder({
            [FILE]: withTemplate(
                '<!-- #region active: always on --><i>x</i><!-- #endregion active -->\n<!-- #region b --><i>y</i><!-- #endregion b -->'
            )
        });

        expect(
            readExample(path.join(folder, FILE)).regions.map(({ name, caption }) => [name, caption])
        ).toEqual([
            ['active', 'always on'],
            ['b', 'b']
        ]);
    });

    it('gives a file without regions as one unnamed region', () => {
        const folder = scratchFolder({ [FILE]: withTemplate('    <!-- a note -->\n    <i>x</i>') });

        expect(readExample(path.join(folder, FILE)).regions).toEqual([
            { name: '', caption: '', template: '<!-- a note -->\n<i>x</i>' }
        ]);
    });

    it.each([
        ['button-tonal-default', 'compared'],
        ['ours-size', 'ours'],
        ['vue-toggle', 'vue'],
        ['vue-playground', 'playground'],
        ['vue-playground-switch', 'playground'],
        ['vue-playgrounds', 'vue']
    ])('reads from the name %s that it is %s', (file, kind) => {
        const folder = scratchFolder({ [`${file}.vue`]: withTemplate('<i>x</i>') });

        expect(readExample(path.join(folder, `${file}.vue`)).kind).toBe(kind);
    });

    it.each([
        [
            'markup outside its regions',
            withTemplate('<!-- #region a --><i>x</i><!-- #endregion a --><b>y</b>'),
            'has markup outside its regions: <b>y</b>'
        ],
        [
            'a region that is never closed',
            withTemplate('<!-- #region a --><i>x</i><!-- #endregion b -->'),
            'a region comment has no partner'
        ],
        [
            'a scoped style',
            `${withTemplate('<i>x</i>')}<style scoped>\ni {\n}\n</style>`,
            'must be plain css'
        ],
        ['no template', '<script setup>\nlet a;\n</script>', 'has no <template>'],
        ['a template that does not compile', withTemplate('<i>'), 'Element is missing end tag']
    ])('refuses %s, and names the file', (_, source, message) => {
        const file = path.join(scratchFolder({ [FILE]: source }), FILE);

        expect(() => readExample(file)).toThrow(message);
        expect(() => readExample(file)).toThrow(file);
    });
});

describe('the examples of this repo', () => {
    it('are found by their folder', () => {
        const titles = listExamples('fixture').flatMap((example) =>
            example.regions.map(({ name }) => titleOf(example, name))
        );

        expect(titles).toContain('fixture/button-sizes-default#xs');
        expect(listExamples('no-such-folder')).toEqual([]);
    });

    it('know the level of each folder', () => {
        expect(levelOf('card-book')).toBe('organisms');
        expect(levelOf('fixture')).toBe('atoms');
        expect(() => levelOf('buton')).toThrow('css-ui has no component "buton"');
    });

    it('give a css-ui file to the longest folder name it starts with', () => {
        expect(folderOf('button-tonal-default')).toBe('button');
        expect(folderOf('button-neon-regular-default')).toBe('button-neon');
        expect(folderOf('nothing-like-it')).toBeUndefined();
    });
});

describe('the region loader in Vite 8', () => {
    it('builds one region with the script and the style of its file', async () => {
        const output = await buildVite(appWith('./docs/examples/button/button-made-up.first.vue'));

        expect(output).toContain('shared script');
        expect(output).toContain('class: "one"');
        expect(output).toMatch(/color:\s*red/);
        expect(output).not.toContain('three');
    });

    it('leaves the style out when it is kept apart, for the whole file too', async () => {
        const region = './docs/examples/button/button-made-up.first.vue';
        const whole = './docs/examples/button/button-made-up.vue';

        expect(await buildVite(appWith(region), 'apart')).not.toMatch(/color:\s*red/);
        const output = await buildVite(appWith(whole), 'apart');
        expect(output).not.toMatch(/color:\s*red/);
        expect(output).toContain('three');
    });

    it('keeps the gap between neighbours on separate lines', async () => {
        const output = await buildVite(
            appWith('./docs/examples/button/button-made-up.second-one.vue')
        );

        // One space: Vue 3.5 leaves it out as the default, Vue 3.6 writes it.
        expect(output).toMatch(/"two"[^"]*createTextVNode\((?:" "[^)]*)?\)[^"]*"b", null, "three"/);
    });

    it('stops at an unknown region, and names file and region', async () => {
        const folder = appWith('./docs/examples/button/button-made-up.third.vue');

        await expect(buildVite(folder)).rejects.toThrow(
            `${path.join(folder, FILE)} has no region "third". Its regions: first, second-one`
        );
    });

    it('leaves a path without an example file to Vite', async () => {
        const folder = appWith('./docs/examples/button/button-other.first.vue');

        await expect(buildVite(folder)).rejects.toThrow('button-other.first.vue');
    });
});

describe('the region loader in a dev server', () => {
    it('shows an edit of the file in its regions, and reloads the page', async () => {
        const folder = scratchFolder({ [FILE]: EXAMPLE });
        symlinkSync(path.join(ROOT, 'node_modules'), path.join(folder, 'node_modules'));
        const server = await createServer({
            root: folder,
            // Not the default, which is in the linked `node_modules`: that is the repo's.
            cacheDir: path.join(folder, 'cache'),
            configFile: false,
            logLevel: 'silent',
            plugins: [exampleRegions(), vue()],
            optimizeDeps: { noDiscovery: true },
            server: { middlewareMode: true, ws: false }
        });
        onTestFinished(() => server.close());
        const send = vi.spyOn(server.ws, 'send');
        const read = async () => {
            const result = await server.transformRequest(
                '/docs/examples/button/button-made-up.second-one.vue'
            );
            return result?.code;
        };
        expect(await read()).toContain('three');

        // Written again until it is seen: the file watcher starts in its own time.
        await vi.waitFor(
            () => {
                writeFileSync(path.join(folder, FILE), EXAMPLE.replace('three', 'edited'));
                expect(send).toHaveBeenCalledWith({ type: 'full-reload' });
            },
            { timeout: 4000, interval: 200 }
        );
        expect(await read()).toContain('edited');
    });
});

describe('the region loader in VitePress', () => {
    it('builds one region', { timeout: 60_000 }, () => {
        const { folder, status, output } = buildSite('second-one');

        expect(output).not.toContain('rror');
        expect(status).toBe(0);
        expect(
            readFileSync(path.join(folder, 'docs/.vitepress/dist/index.html'), 'utf8')
        ).toContain('<b>two</b> <b>three</b>');
    });

    it('stops at an unknown region, and names file and region', { timeout: 60_000 }, () => {
        const { folder, status, output } = buildSite('third');

        expect(status).not.toBe(0);
        expect(output).toContain(`${path.join(folder, FILE)} has no region "third"`);
    });
});
