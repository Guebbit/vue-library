/**
 * @module
 * Reads the Markdown pages of the docs: their frontmatter and heading, and for a component's page
 * whether the frontmatter is right.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import type { CssUiClasses } from '../../css-ui/class-lists.ts';
import type { ExampleFile } from '../examples/read.ts';
import type { SiteFolder } from '../sources.ts';
import type { CatalogItem } from './types.ts';
import { CATEGORIES, TAGS } from './words.ts';

/** A page as it stands. */
export interface MarkdownPage {
    /** The file's name without `.md`. */
    name: string;
    frontmatter: Partial<Record<string, unknown>>;
    /** The text of its first heading, or `''`. */
    heading: string;
}

/** What stands between the two lines of dashes at the top. */
const FRONTMATTER = /^---\n([\s\S]*?)\n---(?:\n|$)/;

/**
 * Reads the text of a page.
 *
 * @param name - its file name without `.md`
 * @param source - its text
 */
export const readPage = (name: string, source: string): MarkdownPage => {
    const [block = '', yaml = ''] = FRONTMATTER.exec(source) ?? [];
    return {
        name,
        frontmatter: (parse(yaml) ?? {}) as MarkdownPage['frontmatter'],
        heading: /^# (.+)$/m.exec(source.slice(block.length))?.[1].trim() ?? ''
    };
};

/**
 * Reads every page of a folder, sorted by name.
 *
 * @param folder - its path; a missing one has no page
 */
export const readPages = (folder: string): MarkdownPage[] =>
    (existsSync(folder) ? readdirSync(folder) : [])
        .filter((file) => file.endsWith('.md'))
        .toSorted()
        .map((file) =>
            readPage(path.basename(file, '.md'), readFileSync(path.join(folder, file), 'utf8'))
        );

/** What a component's page is checked against. */
export interface CatalogSources {
    folders: SiteFolder[];
    /** css-ui's class lists, for what a folder is built on. */
    classes: Readonly<Partial<Record<string, Pick<CssUiClasses[string], 'bases'>>>>;
    /** The examples of a folder. */
    examples: (folder: string) => Pick<ExampleFile, 'file' | 'regions'>[];
}

/** One component's page: its row in the catalogue, and the import of its preview. */
export interface CatalogPage {
    item: CatalogItem;
    /** From `docs/examples`: `button/button-showcase-default.filled.vue`. */
    preview: string;
}

/** What is wrong with a `preview`, or `undefined`. */
const previewProblem = (preview: unknown, examples: CatalogSources['examples']) => {
    const [, folder, file, region] = /^([a-z\d-]+)\/([a-z\d-]+)(?:#(\S+))?$/.exec(
        typeof preview === 'string' ? preview : ''
    ) ?? [''];
    if (!folder) return `preview: write it as button/button-regular-default#filled`;
    const example = examples(folder).find((candidate) => candidate.file === file);
    if (!example) return `preview: there is no docs/examples/${folder}/${file}.vue`;
    return region && example.regions.every(({ name }) => name !== region)
        ? `preview: ${folder}/${file} has no region "${region}"`
        : undefined;
};

/** Everything that is wrong with the frontmatter of a page. */
const problemsOf = (
    { name, frontmatter, heading }: MarkdownPage,
    { folders, examples }: CatalogSources
): string[] => {
    const { component, description, category, tags = [], keywords = '', preview } = frontmatter;
    const known = new Set(TAGS.map(({ id }) => id));
    const unknownTag = Array.isArray(tags)
        ? tags.map(String).find((tag) => !known.has(tag))
        : undefined;
    return [
        folders.every(({ folder }) => folder !== name) &&
            'the file is named after no css-ui folder we have a component for',
        component !== name && `component: must be "${name}", the name of the file`,
        heading === '' && 'it has no # heading',
        (typeof description !== 'string' || description.trim() === '') &&
            'description: write one sentence',
        CATEGORIES.every(({ id }) => id !== category) &&
            `category: one of ${CATEGORIES.map(({ id }) => id).join(', ')}`,
        !Array.isArray(tags) && 'tags: write a list, such as [base, icon]',
        unknownTag !== undefined && `tags: "${unknownTag}" is none of ${[...known].join(', ')}`,
        typeof keywords !== 'string' && 'keywords: write words with spaces between them',
        previewProblem(preview, examples)
    ].filter((problem) => typeof problem === 'string');
};

/**
 * Turns the component pages into rows of the catalogue.
 *
 * @param pages - of `docs/components`
 * @param sources - what they are checked against
 * @throws {Error} that names each wrong page and field
 */
export const readComponentPages = (
    pages: MarkdownPage[],
    sources: CatalogSources
): CatalogPage[] => {
    const problems = pages.flatMap((page) =>
        problemsOf(page, sources).map((problem) => `docs/components/${page.name}.md: ${problem}`)
    );
    if (problems.length > 0) throw new Error(problems.join('\n'));
    return pages.map(({ name, frontmatter, heading }) => {
        const { level, components } = sources.folders.find(({ folder }) => folder === name)!;
        const { description, category, tags, keywords, preview } = frontmatter as {
            description: string;
            category: string;
            tags?: string[];
            keywords?: string;
            preview: string;
        };
        return {
            item: {
                folder: name,
                title: heading,
                level,
                components: components.map((component) => component.name),
                description: description.trim(),
                category,
                tags: tags ?? [],
                keywords: keywords ?? '',
                bases: sources.classes[name]?.bases ?? []
            },
            preview: `${preview.replace('#', '.')}.vue`
        };
    });
};
