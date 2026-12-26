/**
 * @module
 * Folders on disk for the specs of `scripts/css-ui` and `scripts/components`, and a css-ui of two
 * components that packs in a second: no dependency, and a build that copies its Sass as css.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { onTestFinished } from 'vitest';
import { filesBelow } from '../../../scripts/css-ui/origin';

/** Files by their path in a folder. */
export type Tree = Record<string, string>;

/**
 * Writes files into a folder, next to what is there.
 *
 * @param folder - the folder
 * @param tree - the files
 */
export const writeTree = (folder: string, tree: Tree): void => {
    for (const [file, text] of Object.entries(tree)) {
        mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
        writeFileSync(path.join(folder, file), text);
    }
};

/**
 * A folder that is removed when the test is over.
 *
 * @param tree - its first files
 * @returns its path
 */
export const scratchFolder = (tree: Tree = {}): string => {
    const folder = mkdtempSync(path.join(os.tmpdir(), 'vue-ui-spec-'));
    onTestFinished(() => rmSync(folder, { recursive: true, force: true }));
    writeTree(folder, tree);
    return folder;
};

/**
 * Everything in a folder but `node_modules`, as text that two moments can be compared by.
 *
 * @param folder - the folder
 */
export const readTree = (folder: string): Tree =>
    Object.fromEntries(
        filesBelow(folder)
            .filter((file) => !file.startsWith('node_modules/'))
            .map((file) => [file, readFileSync(path.join(folder, file), 'base64')])
    );

/** Copies each component's Sass, plain css here, to `dist`, behind the css of what it loads. */
const BUILD = `
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
for (const level of ['atoms', 'molecules', 'organisms']) {
    mkdirSync('dist/' + level, { recursive: true });
    for (const name of readdirSync('src/components/' + level)) {
        const folder = 'src/components/' + level + '/' + name;
        const architecture = readFileSync(folder + '/_architecture.scss', 'utf8');
        const [, base] = /@use '..\\/([\\w-]+)\\/architecture'/.exec(architecture) ?? [];
        const inherited = base ? readFileSync('src/components/atoms/' + base + '/index.scss', 'utf8') : '';
        writeFileSync('dist/' + level + '/' + name + '.css', inherited + readFileSync(folder + '/index.scss', 'utf8'));
    }
}
writeFileSync('dist/roles.css', readFileSync('src/_roles.scss', 'utf8'));
`;

/** The made-up css-ui: Button, and Button neon built on it, with a page and an example each. */
export const CSS_UI_SOURCE: Tree = {
    'package.json': JSON.stringify({
        name: '@guebbit/css-ui',
        version: '2.0.0-beta.1',
        type: 'module',
        files: ['dist', 'src', 'LICENSE'],
        exports: { './roles': './dist/roles.css', './atoms/*': { default: './dist/atoms/*.css' } },
        scripts: { prepack: 'node build.js' }
    }),
    'package-lock.json': JSON.stringify({
        name: '@guebbit/css-ui',
        version: '2.0.0-beta.1',
        lockfileVersion: 3,
        packages: { '': { name: '@guebbit/css-ui', version: '2.0.0-beta.1' } }
    }),
    'build.js': BUILD,
    'README.md': 'css-ui',
    LICENSE: 'MIT',
    'src/_roles.scss': '.use-primary { color: red }',
    'src/components/atoms/button/_architecture.scss': '',
    'src/components/atoms/button/index.scss':
        '.button { padding: var(--button-padding) } .button-tonal { opacity: 0.5 }',
    'src/components/atoms/button-neon/_architecture.scss':
        "@use '../button/architecture' as button;",
    'src/components/atoms/button-neon/index.scss': '.button-neon { color: blue }',
    'src/components/molecules/panel-action/_architecture.scss': '',
    'src/components/molecules/panel-action/index.scss': '.panel-action { color: blue }',
    'src/components/organisms/card-book/_architecture.scss': '',
    'src/components/organisms/card-book/index.scss': '.card-book { color: blue }',
    'docs/components/atoms/button.md': '# Button',
    'docs/components/atoms/button-neon.md': '# Neon',
    'docs/examples/atoms/button-regular.html': '<button class="button">',
    'docs/examples/atoms/button-neon-glow.html': '<button class="button-neon">',
    'docs/examples/core/roles.html': '<i class="use-primary">',
    'docs/public/art/cat.svg': '<svg/>'
};
