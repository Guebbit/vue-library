/**
 * @module
 * The sidebar and the menu of the site, css-ui's groups, from the catalogue and the other pages.
 * Nobody writes a link by hand.
 */
import type { MarkdownPage } from './pages.ts';
import type { Catalog, CatalogItem } from './types.ts';

/** One link. */
export interface SiteLink {
    text: string;
    link: string;
    /** `_blank` for a part of the site VitePress does not know. */
    target?: string;
}

/** One group of the sidebar. */
export interface SiteGroup {
    text: string;
    collapsed: boolean;
    items: SiteLink[];
}

/** The pages that are not a component's, by their folder in `docs`. */
export type SitePages = Record<'guide' | 'recipes' | 'library', MarkdownPage[]>;

/** The catalogue on the home page. */
const ALL_COMPONENTS: SiteLink = { text: 'All components', link: '/#components' };

/** The pages of a folder that ask for a place, with `title` and `order` in their frontmatter. */
const linksOf = (folder: keyof SitePages, pages: SitePages): SiteLink[] =>
    pages[folder]
        .filter(
            ({ frontmatter: { title, order } }) =>
                typeof title === 'string' && typeof order === 'number'
        )
        .toSorted((a, b) => Number(a.frontmatter.order) - Number(b.frontmatter.order))
        .map(({ name, frontmatter }) => ({
            text: String(frontmatter.title),
            link: `/${folder}/${name === 'index' ? '' : name}`
        }));

/** The links of some components, by title. */
const componentLinks = (items: CatalogItem[]): SiteLink[] =>
    items
        .toSorted((a, b) => a.title.localeCompare(b.title, 'en'))
        .map(({ title, folder }) => ({ text: title, link: `/components/${folder}` }));

/** Whether others are built on it: such a component has a group of its own. */
const isBase = ({ tags }: CatalogItem): boolean => tags.includes('base');

/**
 * The sidebar. A group without a page is left out.
 *
 * @param catalog - the components
 * @param pages - the other pages
 */
export const sidebarOf = ({ items }: Catalog, pages: SitePages): SiteGroup[] => {
    const ofLevel = (level: CatalogItem['level']): SiteLink[] =>
        componentLinks(items.filter((item) => item.level === level && !isBase(item)));
    return [
        {
            text: 'Guide',
            collapsed: false,
            items: linksOf('guide', pages).toSpliced(1, 0, ALL_COMPONENTS)
        },
        {
            text: 'Core components',
            collapsed: false,
            items: componentLinks(items.filter((item) => isBase(item)))
        },
        { text: 'Atoms', collapsed: true, items: ofLevel('atom') },
        { text: 'Molecules', collapsed: true, items: ofLevel('molecule') },
        { text: 'Organisms', collapsed: true, items: ofLevel('organism') },
        { text: 'Recipes', collapsed: true, items: linksOf('recipes', pages) },
        { text: 'About the library', collapsed: true, items: linksOf('library', pages) }
    ].filter((group) => group.items.length > 0);
};

/**
 * The menu at the top.
 *
 * @param pages - the pages that are not a component's
 */
export const menuOf = (pages: SitePages): SiteLink[] => [
    ...linksOf('guide', pages)
        .slice(0, 1)
        .map(({ link }) => ({ text: 'Guide', link })),
    { text: 'Components', link: ALL_COMPONENTS.link },
    { text: 'Playground', link: '/storybook/', target: '_blank' },
    { text: 'Github', link: 'https://github.com/Guebbit/vue-library' }
];
