/**
 * The first page of the guide says nothing that was not tried: its code comes from the app that
 * `test:package` builds and `test:install` installs, and its temporary boxes go with their cause.
 * The README, which shows a part of it, says the same.
 */
// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { ROOT } from '../../scripts/docs/repo-references';

/** Reads a file of the repo. */
const read = (file: string): string => readFileSync(path.join(ROOT, file), 'utf8');

const page = read('docs/guide/getting-started.md');

const manifest = JSON.parse(read('package.json')) as {
    name: string;
    version: string;
    private?: boolean;
    license: string;
    peerDependencies: Record<string, string>;
    devEngines: Record<'runtime' | 'packageManager', { version: string }>;
};

/** Where the app of the page lies, as the page writes it. */
const APP = '../../tests/package/apps/getting-started/';

/** The files of the app the page shows, in its order. */
const shown = [...page.matchAll(/^<<< (\S+?)(?:\{\w+\})?$/gm)].map(([, file]) => file);

/** What stays the same from one release to the next: `2` and `beta` of `2.0.0-beta.1`. */
const lineOf = (version: string): string => {
    const [numbers, stage = ''] = version.split('-', 2);
    return `${numbers.split('.', 1)[0]} ${stage.split('.', 1)[0]}`;
};

describe('the getting-started page', () => {
    it('shows the three files of its app whole, in the order of the steps', () => {
        expect(shown.filter((file) => file.includes('/src/'))).toEqual([
            `${APP}src/main.ts`,
            `${APP}src/theme.css`,
            `${APP}src/App.vue`
        ]);
    });

    it('writes no code of its own but shell lines', () => {
        const blocks = [...page.matchAll(/^```(.*)\n[\s\S]*?^```$/gm)].map(([, name]) => name);

        expect(blocks.length).toBeGreaterThan(0);
        expect(blocks.filter((name) => name !== 'sh')).toEqual([]);
        expect(shown.filter((file) => !file.startsWith(APP))).toEqual([]);
    });

    it('installs both packages in the versions that fit', () => {
        const [, name, range, cssUi] =
            /^npm install "(.+)@\^(.+?)" "@guebbit\/css-ui@(.+)"$/m.exec(page) ?? [];
        const { version } = manifest;
        expect(name).toBe(manifest.name);
        expect(cssUi).toBe(manifest.peerDependencies['@guebbit/css-ui']);
        // `^` takes later versions too, so a release changes no page, until the beta ends.
        expect(lineOf(range)).toBe(lineOf(version));
        expect(
            range.localeCompare(version, 'en', { numeric: true }),
            `${range} is later than ${version}`
        ).toBeLessThanOrEqual(0);
    });

    it('says how to install from files as long as the package is private, and no longer', () => {
        expect(page.includes('::: warning Not on npm yet')).toBe(manifest.private === true);
    });

    it('asks for the line in the Vite config as long as its app needs it, and no longer', () => {
        const config = read('tests/package/apps/getting-started/vite.config.ts');

        expect(shown.includes(`${APP}vite.config.ts#minify`)).toBe(config.includes('cssMinify'));
        for (const said of ['::: warning One line for the build', '`UiDropdownSigns`'])
            expect(page.includes(said)).toBe(config.includes('cssMinify'));
    });

    it('names the Node and the npm that the copy of the repository needs', () => {
        const { runtime, packageManager } = manifest.devEngines;
        const [node, npm] = [runtime, packageManager].map(({ version }) =>
            version.replace(/^>=/, '').replace(/^(\d+\.\d+)\.0$/, '$1')
        );

        expect(page).toContain(`Node ${node} and npm ${npm}, or later`);
    });

    it('gives the size of css-ui as it is', () => {
        // The file its `main.ts` loads, not the smaller one beside it.
        const [, file] = /'(@guebbit\/css-ui\/dist\/css-ui\S*)'/.exec(
            read('tests/package/apps/getting-started/src/main.ts')
        )!;
        const css = readFileSync(path.join(ROOT, 'node_modules', file));
        const megabytes = (css.length / 1e6).toFixed(1);
        const sent = String(Math.round(gzipSync(css).length / 1e4) * 10);

        expect(page).toContain(`${megabytes} MB, or ${sent} kB as it is sent compressed`);
    });
});

describe('the README', () => {
    const readme = read('README.md');

    it('shows files of the same app, and the same line to install', () => {
        const blocks = [...readme.matchAll(/^```(\w+)\n([\s\S]*?)^```$/gm)];
        const [, install] = /^```sh\n(npm install .+)$/m.exec(page) ?? [];

        expect(blocks.map(([, language, code]) => [language, code])).toEqual([
            ['sh', `${install}\n`],
            ['ts', read('tests/package/apps/getting-started/src/main.ts')],
            ['vue', read('tests/package/apps/getting-started/src/App.vue')]
        ]);
    });

    it('says that the package is not on npm as long as it is private, and no longer', () => {
        expect(readme.includes('**Not on npm yet.**')).toBe(manifest.private === true);
    });

    it('names the licence of the package', () => {
        expect(readme).toContain(`${manifest.license}, see [LICENSE](LICENSE).`);
    });
});
