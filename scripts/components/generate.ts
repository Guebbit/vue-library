#!/usr/bin/env tsx
/**
 * `npm run gen:components`: writes the component list, the component map, the global types and the
 * `exports` of `package.json` from the folders of `src/components`. With `--check`
 * (`npm run check:components`) it writes nothing and exits 1 when one of them is out of date.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { cssUiLevels } from '../../src/generated/css-ui-levels';
import { finish, type GeneratedFiles, isCheck } from '../generated-files';
import { type ComponentFolder, readComponents } from './read-components';

/** The first line of every generated `.ts` file. */
const HEADER = '// Written by `npm run gen:components`. Do not edit.';

/** The entries written by hand, before the components in `exports`. */
const HAND_WRITTEN = ['resolver', 'plugin', 'global', 'jsx-slots'];

/** A whole file: its lines, one newline at the end. */
const lines = (...parts: string[]): string => `${[HEADER, ...parts].join('\n')}\n`;

/** The import path of a folder's entry, seen from `src/generated`. */
const entry = (folder: string): string => `../components/${folder}/index`;

/** One line per component, sorted by its name. */
const rowsOf = (
    folders: ComponentFolder[],
    row: (name: string, folder: ComponentFolder) => string
): string[] =>
    folders
        .flatMap((folder) => folder.components.map((name) => [name, row(name, folder)] as const))
        .toSorted(([first], [second]) => (first < second ? -1 : 1))
        .map(([, text]) => text);

/** `src/generated/component-map.ts`. It imports no component, so the resolver loads in plain Node. */
const componentMap = (folders: ComponentFolder[]): string => {
    const rows = rowsOf(folders, (name, { folder, styles }) => {
        const list = styles.map((style) => `'${style}'`).join(', ');
        return `    ${name}: { folder: '${folder}', styles: [${list}] }`;
    });
    return lines(
        "import type { CssUiFolder } from './css-ui-levels';",
        '/** Each component: its folder, and the css-ui folders whose css it needs. */',
        `export const componentMap = {${rows.length > 0 ? `\n${rows.join(',\n')}\n` : ''}} as const satisfies Record<`,
        '    string,',
        '    { folder: CssUiFolder; styles: readonly CssUiFolder[] }',
        '>;',
        '/** The name of a component. */',
        'export type ComponentName = keyof typeof componentMap;'
    );
};

/** `src/generated/global.ts`. */
const globalTypes = (folders: ComponentFolder[]): string => {
    const rows = rowsOf(
        folders,
        (name, { folder }) => `        ${name}: (typeof import('${entry(folder)}'))['${name}'];`
    );
    if (rows.length === 0) return lines('export {};');
    return lines(
        "declare module 'vue' {",
        '    interface GlobalComponents {',
        ...rows,
        '    }',
        '}',
        'export {};'
    );
};

/** One key of `exports`. */
const target = (file: string): { types: string; default: string } => ({
    types: `./dist/${file}.d.ts`,
    default: `./dist/${file}.js`
});

/** The `exports` of `package.json`. */
const exportsMap = (folders: ComponentFolder[]): Record<string, unknown> => ({
    '.': target('index'),
    ...Object.fromEntries(HAND_WRITTEN.map((name) => [`./${name}`, target(name)])),
    ...Object.fromEntries(
        folders.map(({ folder }) => [`./${folder}`, target(`components/${folder}/index`)])
    ),
    './package.json': './package.json'
});

/**
 * Every file made from the component folders.
 *
 * @param folders - what `src/components` holds
 * @param manifest - the text of `package.json`; only its `exports` are replaced
 */
export const componentFiles = (folders: ComponentFolder[], manifest: string): GeneratedFiles => {
    const reexports = folders.map(({ folder }) => `export * from '${entry(folder)}';`);
    return {
        'src/generated/components.ts': lines(...(folders.length > 0 ? reexports : ['export {};'])),
        'src/generated/component-map.ts': componentMap(folders),
        'src/generated/global.ts': globalTypes(folders),
        'package.json': `${JSON.stringify({ ...(JSON.parse(manifest) as object), exports: exportsMap(folders) }, null, 4)}\n`
    };
};

/**
 * The css-ui folders without a component of ours, as one line. Never a failure: the library is
 * built folder by folder, and css-ui may add one at any time.
 *
 * @param folders - what `src/components` holds
 * @param cssUiFolders - the folder names css-ui has
 */
export const missingComponents = (
    folders: ComponentFolder[],
    cssUiFolders: ReadonlySet<string>
): string => {
    const built = new Set(folders.map(({ folder }) => folder));
    const missing = [...cssUiFolders].filter((folder) => !built.has(folder));
    return missing.length > 0
        ? `${missing.length} css-ui folders have no component yet: ${missing.join(', ')}`
        : 'every css-ui folder has a component';
};

// Runs only as the entry point: a test imports the functions above.
if (process.argv[1] === import.meta.filename) {
    const repo = path.resolve(import.meta.dirname, '../..');
    const cssUiFolders = new Set(Object.keys(cssUiLevels));
    const folders = readComponents(path.join(repo, 'src/components'), cssUiFolders);
    const files = componentFiles(folders, readFileSync(path.join(repo, 'package.json'), 'utf8'));
    finish(repo, files);
    if (!isCheck()) console.info(missingComponents(folders, cssUiFolders));
}
