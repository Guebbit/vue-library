/**
 * The packed library in six small apps. Three are the ways an app can load it: `apps/router` with the
 * resolver, no import and vue-router; `apps/plain` with the plugin, the global types and no router;
 * `apps/host` with an effect on a component, which the resolver cannot see. The other three hold the
 * code of guide pages: `apps/own` of `docs/guide/your-own.md`, `apps/getting-started` of
 * `docs/guide/getting-started.md`, `apps/guide` of the rest. Each is built by Vite and checked by
 * `vue-tsc`, offline, against the unpacked tarball.
 *
 * A `wrong-uses.vue` holds one `@vue-expect-error` per mistake: a mistake our types let through
 * fails the same check.
 */
import { execFile, spawnSync } from 'node:child_process';
import { globSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { build as viteBuild } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { componentMap } from '../../src/generated/component-map';
import { typeErrors as readTypeErrors } from '../support/unit/run-compiler';
import { ROOT } from './unpacked';

const run = promisify(execFile);

/** The folder of an app. */
const appFolder = (app: string): string => path.join(import.meta.dirname, 'apps', app);

/** A tool of the repo's `node_modules`. */
const tool = (file: string): string => path.join(ROOT, 'node_modules', file);

/** The environment without Vitest's `NODE_ENV`, or Vite would build for tests. */
const { NODE_ENV: _, ...environment } = process.env;

/** What an app's build wrote. */
interface Built {
    css: string;
    script: string;
}

/** Where the builds go. */
let output = '';

/**
 * Builds an app.
 *
 * @returns its css and its script, each as one text
 */
const build = async (app: string): Promise<Built> => {
    const folder = path.join(output, app);
    await run(
        process.execPath,
        [tool('vite/bin/vite.js'), 'build', '--outDir', folder, '--logLevel', 'warn'],
        { cwd: appFolder(app), env: environment }
    );
    const assets = path.join(folder, 'assets');
    const read = (ending: string): string =>
        readdirSync(assets)
            .filter((file) => file.endsWith(ending))
            .map((file) => readFileSync(path.join(assets, file), 'utf8'))
            .join('\n');
    return { css: read('.css'), script: read('.js') };
};

/** Checks the types of an app: `''` when all is right. */
const typeErrors = (app: string, project = 'tsconfig.app.json'): Promise<string> =>
    readTypeErrors(project, appFolder(app));

/** Builds one css file as an app would, minified, and writes nothing. */
const minify = (file: string): Promise<unknown> =>
    viteBuild({
        configFile: false,
        logLevel: 'silent',
        root: import.meta.dirname,
        build: {
            write: false,
            rolldownOptions: { input: tool(`@guebbit/css-ui/dist/${file}`) }
        }
    });

/** Runs a module in plain Node beside the installed package, and reads the JSON it prints. */
const fromNode = (code: string): unknown => {
    const { stdout, stderr } = spawnSync(
        process.execPath,
        ['--input-type=module', '--eval', code],
        { cwd: import.meta.dirname, encoding: 'utf8' }
    );
    expect(stderr).toBe('');
    return JSON.parse(stdout);
};

beforeAll(() => {
    output = mkdtempSync(path.join(os.tmpdir(), 'vue-ui-apps-'));
});

afterAll(() => {
    rmSync(output, { recursive: true, force: true });
});

// The checks wait for the build, which writes the types file they read; then they run side by side.
describe('an app with the resolver and vue-router', () => {
    it('is built with the css and the script of what its templates use, and no more', async ({
        expect
    }) => {
        const { css, script } = await build('router');

        expect(css).toContain('.button-tonal');
        expect(css.length).toBeLessThan(
            statSync(tool('@guebbit/css-ui/dist/css-ui.min.css')).size / 4
        );
        expect(script).toContain('button-tonal');
        // The class only `UiButtonGroup` writes.
        expect(script).not.toContain('button-group');
    });

    it.concurrent.each(['tsconfig.app.json', 'tsconfig.global.json', 'tsconfig.vite.json'])(
        'has the right types, and refuses the wrong uses, by %s',
        async (project) => {
            expect(await typeErrors('router', project)).toBe('');
        }
    );
});

describe.concurrent('an app with the plugin and without vue-router', () => {
    it('is built with every component', async ({ expect }) => {
        const { script } = await build('plain');

        for (const name of Object.keys(componentMap)) expect(script).toContain(name);
        // Messages for developers do not reach a production build.
        expect(script).not.toContain('[vue-ui]');
    });

    it('has the right types from `/global`, and refuses the wrong uses', async ({ expect }) => {
        expect(await typeErrors('plain')).toBe('');
    });
});

// One after the other: the build writes the types file that the check reads.
describe('an app with the resolver and a component in `as`', () => {
    it('has the css of the wrapper from the resolver, and of the component by its own import', async () => {
        const { css, script } = await build('host');

        expect(css).toContain('.highlight-line-bottom');
        expect(css).toContain('.button-tonal');
        expect(script).toContain('button-tonal');
    });

    it('has the types of both, and refuses the wrong uses', async () => {
        expect(await typeErrors('host')).toBe('');
    });
});

describe.concurrent('an app with components of its own around ours', () => {
    it('is built: Vue reads our props in `defineProps`', async ({ expect }) => {
        const { script } = await build('own');

        expect(script).toContain('button-tonal');
    });

    it('has the right types, `composite` too, and refuses the wrong uses', async ({ expect }) => {
        expect(await typeErrors('own')).toBe('');
    });
});

describe.concurrent('the app of the getting-started page', () => {
    it('is built with all of css-ui, its colours last', async ({ expect }) => {
        const { css, script } = await build('getting-started');

        // A class of a component the app does not use: all of css-ui is there.
        for (const part of ['.button-tonal', '.panel-timeline-tree', '.use-primary'])
            expect(css).toContain(part);
        expect(css.lastIndexOf('--primary: 79 70 229')).toBeGreaterThan(
            css.lastIndexOf('.use-primary')
        );
        expect(script).toContain('button');
    });

    it('has the right types', async ({ expect }) => {
        expect(await typeErrors('getting-started')).toBe('');
    });
});

describe.concurrent('the app with the code of the guides', () => {
    it('is built with a role of its own and a dark theme', async ({ expect }) => {
        const { css } = await build('guide');

        expect(css).toContain('.use-brand');
        expect(css).toContain('prefers-color-scheme:dark');
    });

    it('has the right types, its own role too, and refuses the wrong uses', async ({ expect }) => {
        expect(await typeErrors('guide')).toBe('');
    });
});

describe('the css of css-ui', () => {
    // The first page of the guide says which components need `cssMinify: false`: these two. Red as soon
    // as css-ui is right. Then empty the list, and take `cssMinify` out of `apps/plain` and
    // `apps/getting-started`; the spec of that page then asks for its box to go too.
    it('minifies with Vite 8, but for the two dropdowns', async () => {
        const files = globSync('{atoms,molecules,organisms}/*.css', {
            cwd: tool('@guebbit/css-ui/dist')
        });
        const builds = await Promise.allSettled(files.map((file) => minify(file)));

        expect(files.length).toBeGreaterThan(70);
        expect(files.filter((_, index) => builds[index].status === 'rejected').toSorted()).toEqual([
            'molecules/dropdown-signs.css',
            'molecules/dropdown.css'
        ]);
    });

    // The day it is minified this one is red too, and so is the list above.
    it('css-ui.css minifies with Vite 8: not yet', async () => {
        await expect(minify('css-ui.css')).rejects.toThrow('[lightningcss minify] Invalid state');
    });
});

describe('the entries in plain Node', () => {
    it('the plugin registers every component of the map', () => {
        const names = fromNode(`
            import { createApp } from 'vue';
            import { VueUiPlugin } from '@guebbit/vue-ui/plugin';
            const app = createApp({}).use(VueUiPlugin);
            console.log(JSON.stringify(Object.keys(app._context.components)));
        `);

        expect((names as string[]).toSorted()).toEqual(Object.keys(componentMap).toSorted());
    });

    it('the resolver answers our names and no other', () => {
        const answers = fromNode(`
            import { VueUiResolver } from '@guebbit/vue-ui/resolver';
            const { resolve } = VueUiResolver();
            console.log(JSON.stringify(['UiButton', 'RouterLink'].map((name) => resolve(name) ?? null)));
        `);

        expect(answers).toEqual([
            {
                name: 'UiButton',
                from: '@guebbit/vue-ui/button',
                sideEffects: ['@guebbit/css-ui/dist/atoms/button.css']
            },
            null
        ]);
    });
});
