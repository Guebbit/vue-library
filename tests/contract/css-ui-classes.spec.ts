/**
 * The class names our components write against the ones css-ui has: one test per folder, which
 * turns red when css-ui renames a class or adds one.
 */
// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { CssUiClasses } from '../../scripts/css-ui/class-lists';
import { classDrift, type ComponentTables } from '../../scripts/css-ui/drift';
import { CLASS_LISTS } from '../../scripts/css-ui/generate';

/** The repo root. */
const ROOT = path.resolve(import.meta.dirname, '../..');

/** Our component folders; there may be none yet. */
const COMPONENTS = path.join(ROOT, 'src/components');

/** css-ui's class lists. */
const classes = JSON.parse(readFileSync(path.join(ROOT, CLASS_LISTS), 'utf8')) as CssUiClasses;

/** Every folder of ours with the names of its components. */
const folders = (existsSync(COMPONENTS) ? readdirSync(COMPONENTS, { withFileTypes: true }) : [])
    .filter((entry) => entry.isDirectory())
    .map(({ name: folder }) => {
        const components = readdirSync(path.join(COMPONENTS, folder))
            .filter((file) => file.endsWith('.options.ts'))
            .map((file) => file.replace('.options.ts', ''))
            .toSorted();
        return { folder, components, title: components.join(', ') };
    });

/** Loads one plain data file of a folder. */
const load = async (folder: string, file: string): Promise<object> =>
    (await import(pathToFileURL(path.join(COMPONENTS, folder, file)).href)) as object;

describe('css-ui classes', () => {
    it('every component folder is a css-ui folder', () => {
        expect(
            folders.map(({ folder }) => folder).filter((folder) => !Object.hasOwn(classes, folder))
        ).toEqual([]);
    });

    it.each(folders)('$folder/classes: $title', async ({ folder, components }) => {
        const tables = await Promise.all(
            components.map(async (name) => {
                const table: ComponentTables = {
                    ...(await load(folder, `${name}.options.ts`)),
                    name
                };
                return table;
            })
        );
        const reasons: { leftOut?: Record<string, string> } = existsSync(
            path.join(COMPONENTS, folder, 'left-out.ts')
        )
            ? await load(folder, 'left-out.ts')
            : {};

        expect(classDrift(folder, classes[folder], tables, reasons.leftOut)).toEqual([]);
    });
});
