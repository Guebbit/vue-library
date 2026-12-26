#!/usr/bin/env tsx
/**
 * `npm run gen:catalog`: writes `docs/generated/catalog.json` and `docs/generated/catalog-previews.ts`
 * from the frontmatter of the pages in `docs/components`. With `--check` (`npm run check:catalog`)
 * it writes nothing and exits 1 when one is out of date. Wrong frontmatter stops it either way.
 *
 * Two files, because a preview is one region of an example, which only Vite can load: the site's
 * config reads the data alone.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { CssUiClasses } from '../css-ui/class-lists.ts';
import { finish, type GeneratedFiles, objectKey } from '../generated-files.ts';
import {
    type CatalogPage,
    type CatalogSources,
    type MarkdownPage,
    readComponentPages,
    readPages
} from './catalog/pages.ts';
import type { Catalog, CatalogItem } from './catalog/types.ts';
import { CATEGORIES, FIRST, TAGS } from './catalog/words.ts';
import { EXAMPLES, listExamples } from './examples/read.ts';
import { ROOT } from './repo-references.ts';
import { listFolders } from './sources.ts';

/** Where a component stands: the first page by hand, then by category. */
const placeOf = ({ folder, category }: CatalogItem): number => {
    const first = FIRST.indexOf(folder);
    return first === -1 ? FIRST.length + CATEGORIES.findIndex(({ id }) => id === category) : first;
};

/** The order of the catalogue. */
const compareItems = (a: CatalogItem, b: CatalogItem): number =>
    placeOf(a) - placeOf(b) || a.title.localeCompare(b.title, 'en');

/** The lazy import of each preview. */
const previewsSource = (pages: CatalogPage[]): string => {
    const rows = pages.map(
        ({ item, preview }) =>
            `    ${objectKey(item.folder)}: () => import('../examples/${preview}')`
    );
    return [
        '// Written by `npm run gen:catalog`. Do not edit.',
        '/** The preview of each component, loaded when it is drawn. */',
        `export const previews = {${rows.length > 0 ? `\n${rows.join(',\n')}\n` : ''}};`,
        ''
    ].join('\n');
};

/**
 * Both files.
 *
 * @param pages - the pages of `docs/components`
 * @param sources - what they are checked against
 * @throws {Error} when the frontmatter of a page is wrong
 */
export const catalogFiles = (pages: MarkdownPage[], sources: CatalogSources): GeneratedFiles => {
    const read = readComponentPages(pages, sources);
    const catalog: Catalog = {
        items: read.map(({ item }) => item).toSorted(compareItems),
        categories: CATEGORIES,
        tags: TAGS
    };
    return {
        'docs/generated/catalog.json': `${JSON.stringify(catalog, null, 4)}\n`,
        'docs/generated/catalog-previews.ts': previewsSource(read)
    };
};

// Runs only as the entry point: a test imports the functions above.
if (process.argv[1] === import.meta.filename) {
    const files = catalogFiles(readPages(path.join(ROOT, 'docs/components')), {
        folders: listFolders(),
        classes: JSON.parse(
            readFileSync(path.join(ROOT, 'generated/css-ui-classes.json'), 'utf8')
        ) as CssUiClasses,
        examples: (folder) => (existsSync(path.join(EXAMPLES, folder)) ? listExamples(folder) : [])
    });
    finish(ROOT, files);
}
