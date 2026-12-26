/**
 * @module
 * The Markdown step of the site. Before a page is parsed, its one-line tags become live examples,
 * and tables, so that all of it is in the served html, the outline and the search; the code of the
 * examples is in files of its own. A page
 * imports nothing: the step writes the one script with what its tags need.
 */
import type { MarkdownOptions } from 'vitepress';
import { storiesOf } from '../demo/stories.ts';
import { expandApi } from './api-tables.ts';
import { findFolder, type PageContext, type PageSources } from './context.ts';
import { expandDemo } from './demo.ts';
import { explainEngaged, stripFences } from './fences.ts';
import { createImports } from './html.ts';
import { importBlock, startCodeOf } from './import-block.ts';
import { type PageFrontmatter, surroundPage } from './page-parts.ts';
import { expandPlayground } from './playground.ts';
import { labelCells } from './table-cells.ts';
import { expandTags } from './tags.ts';

/** VitePress's Markdown renderer. */
type MarkdownRenderer = Parameters<NonNullable<MarkdownOptions['config']>>[0];

/** What VitePress tells about the page being read. */
interface PageEnvironment {
    /** From the pages' folder: `components/button.md`. */
    relativePath?: string;
    frontmatter?: PageFrontmatter;
    /** Set by `renderForSearch`. */
    isSearch?: boolean;
}

/** Expands one page. */
const expandPage = (
    source: string,
    { isSearch = false, frontmatter = {}, relativePath = '' }: PageEnvironment,
    sources: PageSources
): string => {
    const imports = createImports();
    // Read at the first tag, when that one is known to be right.
    let stories: string[] | undefined;
    const nextStory = (): string => {
        if (isSearch) return '';
        stories ??= storiesOf(relativePath, source).map(({ id }) => id);
        return stories.shift() ?? '';
    };
    const context: PageContext = { sources, imports, isSearch, nextStory };
    let demos = 0;
    /** What stands under a demo: how to import the component, under the first one of its page. */
    const underDemo = (): string => {
        demos += 1;
        if (demos > 1 || isSearch || typeof frontmatter.component !== 'string') return '';
        const folder = findFolder(frontmatter.component, sources);
        return `\n\n${importBlock(folder, sources.readApi(folder.folder).components, startCodeOf(source))}`;
    };
    const expanded = expandTags(source, {
        Demo: {
            required: ['name'],
            optional: ['only', 'min', 'wide', 'no-role'],
            expand: (attributes) => `${expandDemo(attributes, context)}${underDemo()}`
        },
        Playground: {
            required: ['of'],
            optional: [],
            expand: (attributes) => expandPlayground(attributes, context)
        },
        Api: {
            required: ['name'],
            optional: [],
            expand: (attributes) => expandApi(attributes, context)
        }
    });
    const page = explainEngaged(surroundPage(expanded, frontmatter, context));
    const script = imports.toScript();
    if (script !== '' && /^<script(?:\s[^>]*)?\ssetup\b/m.test(stripFences(source)))
        throw new Error(
            'a page with a tag has no <script setup> of its own: put the code in an example file'
        );
    return `${page}\n\n${script}\n`;
};

/**
 * The plugin, for `markdown.config`.
 *
 * @param sources - the data of the site
 */
export const siteMarkdown =
    (sources: PageSources) =>
    (md: MarkdownRenderer): void => {
        labelCells(md);
        md.core.ruler.before('normalize', 'vue-ui-tags', (state) => {
            const environment = state.env as PageEnvironment;
            try {
                state.src = expandPage(state.src, environment, sources);
            } catch (error) {
                throw new Error(
                    `docs/${environment.relativePath ?? '?'}: ${(error as Error).message}`,
                    { cause: error }
                );
            }
        });
    };

/**
 * What the search reads of a page: its keywords, but no code tabs, no classes and no source files,
 * and nothing at all of a page with `search: false`.
 * https://vitepress.dev/reference/default-theme-search#example-excluding-pages-from-search
 *
 * @param source - the page's text
 * @param environment - VitePress's
 * @param md - its renderer
 */
export const renderForSearch = (
    source: string,
    environment: object,
    md: MarkdownRenderer
): string => {
    const page: PageEnvironment = Object.assign(environment, { isSearch: true });
    const html = md.render(source, page);
    return page.frontmatter?.search === false ? '' : html;
};
