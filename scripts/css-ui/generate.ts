#!/usr/bin/env tsx
/**
 * `npm run gen:css-ui`: writes css-ui's class lists and the level map from the installed css-ui.
 * With `--check` (`npm run check:css-ui`) it writes nothing and exits 1 when a file is out of date,
 * or when the installed css-ui, the tarball, the lockfile and the copied docs are not one package.
 */
import path from 'node:path';
import { finish, type GeneratedFiles, isCheck, objectKey, staleFiles } from '../generated-files';
import { type CssUiClasses, readCssUi } from './class-lists';
import { CSS_UI, packageProblems } from './origin';

/** The class lists, from the repo root. */
export const CLASS_LISTS = 'generated/css-ui-classes.json';

/** The level map, from the repo root. */
export const LEVEL_MAP = 'src/generated/css-ui-levels.ts';

/** The text of the level map. */
const levelMap = (classes: CssUiClasses): string =>
    [
        '// Written by `npm run gen:css-ui`. Do not edit.',
        '/** The level of each css-ui folder: the only place that knows one. */',
        'export const cssUiLevels = {',
        Object.entries(classes)
            .map(([folder, { level }]) => `    ${objectKey(folder)}: '${level}'`)
            .join(',\n'),
        '} as const;',
        '/** A css-ui component, by its folder name. */',
        'export type CssUiFolder = keyof typeof cssUiLevels;',
        "/** One of css-ui's levels. */",
        'export type CssUiLevel = (typeof cssUiLevels)[CssUiFolder];',
        ''
    ].join('\n');

/**
 * Both files for one css-ui package.
 *
 * @param packageFolder - the installed package
 */
export const cssUiFiles = (packageFolder: string): GeneratedFiles => {
    const classes = readCssUi(packageFolder);
    return {
        [CLASS_LISTS]: `${JSON.stringify(classes, null, 4)}\n`,
        [LEVEL_MAP]: levelMap(classes)
    };
};

/**
 * What `--check` reports.
 *
 * @param repo - the repo root
 * @returns one line per problem, none when all is current
 */
export const checkCssUi = (repo: string): string[] => [
    ...packageProblems(repo),
    ...staleFiles(repo, cssUiFiles(path.join(repo, 'node_modules', CSS_UI)))
];

// Runs only as the entry point: a test imports the functions above.
if (process.argv[1] === import.meta.filename) {
    const repo = path.resolve(import.meta.dirname, '../..');
    finish(
        repo,
        cssUiFiles(path.join(repo, 'node_modules', CSS_UI)),
        isCheck() ? packageProblems(repo) : []
    );
}
