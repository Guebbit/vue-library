/**
 * @module
 * The parts of a component's page that nobody writes: under the title what it is and what it is
 * built on, at the foot its source and what is built on it.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../../../scripts/docs/repo-references.ts';
import { cssUiPage, type SiteFolder } from '../../../../scripts/docs/sources.ts';
import { findFolder, type PageContext, type PageSources } from './context.ts';
import { codeBlock, codeTabs, dataAttribute } from './html.ts';

/** The frontmatter this step reads. */
export type PageFrontmatter = Partial<Record<string, unknown>>;

/** The page's title, on the first line that has one. */
const TITLE = /^# .+$/m;

/** The cards of some components, or `''`: a component without a page has none. */
const relatedCards = (
    kind: 'bases' | 'users',
    folders: string[],
    { catalog }: PageSources
): string => {
    const known = folders.filter((folder) => catalog.items.some((item) => item.folder === folder));
    return known.length === 0
        ? ''
        : `<RelatedComponents kind="${kind}" ${dataAttribute('folders', known)} />`;
};

/** Badges, description, and what the component is built on. */
const introOf = (
    { folder, level }: SiteFolder,
    { description }: PageFrontmatter,
    { catalog, ...sources }: PageSources
): string => {
    const item = catalog.items.find((entry) => entry.folder === folder);
    const category = catalog.categories.find(({ id }) => id === item?.category)?.label;
    return [
        `<PageIntro level="${level}"${category ? ` category="${category.replace('&', '&amp;')}"` : ''}>`,
        '',
        String(description),
        '',
        '</PageIntro>',
        '',
        relatedCards('bases', item?.bases ?? [], { catalog, ...sources })
    ].join('\n');
};

/** The `.tsx` files, in a file of their own, and css-ui's page. */
const sourceOf = ({ folder, components }: SiteFolder, { codeFiles }: PageSources): string => {
    const page = cssUiPage(folder);
    const files = components.map(({ source }) => path.basename(source));
    const address = codeFiles.add(`${folder}/source`, () =>
        codeTabs(
            components.map(({ source }, index) =>
                codeBlock('tsx', files[index], readFileSync(path.join(ROOT, source), 'utf8'))
            )
        )
    );
    return [
        '## Source',
        `<SourceCode address="${address}" ${dataAttribute('files', files)} />`,
        ...(page ? [`The look is css-ui's: [its page of this component](${page}).`] : [])
    ].join('\n\n');
};

/**
 * Puts the parts around the text of a component's page.
 *
 * @param source - the text, its tags expanded
 * @param frontmatter - `component` and `description`
 * @param context - of the page
 * @throws {Error} when the page has no title, no description or an unknown component
 */
export const surroundPage = (
    source: string,
    frontmatter: PageFrontmatter,
    { sources, isSearch }: PageContext
): string => {
    const { component, description } = frontmatter;
    if (component === undefined) return source;
    if (typeof component !== 'string' || typeof description !== 'string')
        throw new TypeError('its frontmatter needs a component and a description');
    const folder = findFolder(component, sources);
    if (!TITLE.test(source)) throw new Error('it has no # heading');
    const users = sources.catalog.items
        .filter(({ bases }) => bases.includes(folder.folder))
        .map((item) => item.folder);
    return [
        source.replace(TITLE, (title) =>
            [
                title,
                introOf(folder, frontmatter, sources),
                // The page itself does not show them: they are other words for the same thing.
                ...(isSearch && typeof frontmatter.keywords === 'string'
                    ? [frontmatter.keywords]
                    : [])
            ]
                .join('\n\n')
                .concat('\n')
        ),
        ...(isSearch ? [] : [sourceOf(folder, sources), relatedCards('users', users, sources)])
    ].join('\n\n');
};
