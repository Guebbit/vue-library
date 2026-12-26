/**
 * @module
 * What the parts of the Markdown step share: the data of the site, and what one page tells its
 * tags.
 */
import type { ApiFile } from '../../../../scripts/docs/api/types.ts';
import type { Catalog } from '../../../../scripts/docs/catalog/types.ts';
import type { SiteFolder } from '../../../../scripts/docs/sources.ts';
import type { CodeFiles } from './code-files.ts';
import type { PageImports } from './html.ts';

/** Where the step finds what it writes. */
export interface PageSources {
    folders: SiteFolder[];
    catalog: Catalog;
    /** Reads the generated API data of a folder. */
    readApi: (folder: string) => ApiFile;
    /** Takes the code of the demos and the source files. */
    codeFiles: CodeFiles;
}

/** One page being expanded. */
export interface PageContext {
    sources: PageSources;
    imports: PageImports;
    /** The page is read for the search: no code and no source files, which would double the index. */
    isSearch: boolean;
    /** The id in Storybook of the next tag, `''` for a page without stories. */
    nextStory: () => string;
}

/**
 * The folder a page or a tag names.
 *
 * @param name - `button`
 * @param sources - of the site
 * @throws {Error} when there is no component in it
 */
export const findFolder = (name: string, { folders }: PageSources): SiteFolder => {
    const found = folders.find(({ folder }) => folder === name);
    if (!found) throw new Error(`there is no component in a folder "${name}"`);
    return found;
};
