/**
 * The catalogue: what the pages' frontmatter becomes, which frontmatter stops the build, and how
 * the list, the sidebar and the relations behave. The components are made up.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ComponentCatalog from '../../../../docs/.vitepress/theme/catalog/component-catalog.vue';
import {
    findItems,
    noFilters,
    pageOf,
    readAddress,
    writeAddress
} from '../../../../docs/.vitepress/theme/catalog/search';
import RelatedComponents from '../../../../docs/.vitepress/theme/relations/related-components.vue';
import { catalogFiles } from '../../../../scripts/docs/catalog';
import { menuOf, sidebarOf, type SitePages } from '../../../../scripts/docs/catalog/navigation';
import {
    type CatalogSources,
    type MarkdownPage,
    readPage
} from '../../../../scripts/docs/catalog/pages';
import type { Catalog, CatalogItem } from '../../../../scripts/docs/catalog/types';
import { CATEGORIES, TAGS } from '../../../../scripts/docs/catalog/words';
import type { SiteFolder } from '../../../../scripts/docs/sources';

// VitePress's client code runs inside its own build only.
vi.mock('vitepress', () => ({ withBase: (address: string) => `/base${address}` }));

// The real previews bring the whole library, and a test that ends before it is loaded leaves an
// unhandled error behind on a busy computer.
vi.mock('../../../../docs/generated/catalog-previews', () => ({ previews: {} }));

/** The folders of the made-up site. */
const LEVELS: Record<string, SiteFolder['level']> = {
    button: 'atom',
    'button-neon': 'atom',
    card: 'atom',
    'card-book': 'organism',
    'list-news': 'molecule'
};

const sources: CatalogSources = {
    folders: Object.entries(LEVELS).map(([folder, level]) => ({
        folder,
        level,
        components: [{ name: `Ui-${folder}`, source: '', options: '' }]
    })),
    classes: { 'button-neon': { bases: ['button'] }, 'card-book': { bases: ['card'] } },
    examples: (folder) => [
        {
            file: `${folder}-regular`,
            regions: [{ name: 'default', caption: 'default', template: '' }]
        }
    ]
};

/** The page of a folder; a field given as `undefined` is left out. */
const page = (folder: string, fields: Record<string, string | undefined> = {}): MarkdownPage => {
    const frontmatter = {
        component: folder,
        description: `About ${folder}.`,
        category: 'buttons',
        tags: '[]',
        preview: `${folder}/${folder}-regular#default`,
        ...fields
    };
    const lines = Object.entries(frontmatter)
        .filter(([, value]) => value !== undefined)
        .map(([name, value]) => `${name}: ${value}`);
    return readPage(
        folder,
        ['---', ...lines, '---', '', `# Title of ${folder}`, '', 'Text.'].join('\n')
    );
};

/** The catalogue file of some pages. */
const catalogOf = (...pages: MarkdownPage[]): Catalog =>
    JSON.parse(catalogFiles(pages, sources)['docs/generated/catalog.json']) as Catalog;

const pages = [
    page('list-news', { category: 'panels', tags: '[new, icon]' }),
    page('card-book', { category: 'cards', tags: '[image, hover]', keywords: 'shelf album' }),
    page('button-neon', { tags: '[loop]' }),
    page('card', { category: 'cards', tags: '[base]' }),
    page('button', { tags: '[base, icon]' })
];

describe('the generated files', () => {
    it('are right with no page at all', () => {
        const files = catalogFiles([], sources);

        expect(JSON.parse(files['docs/generated/catalog.json'])).toEqual({
            items: [],
            categories: CATEGORIES,
            tags: TAGS
        });
        expect(files['docs/generated/catalog-previews.ts']).toContain('previews = {};');
    });

    it('hold what the page says and what the sources know', () => {
        expect(catalogOf(pages[1]).items).toEqual([
            {
                folder: 'card-book',
                title: 'Title of card-book',
                level: 'organism',
                components: ['Ui-card-book'],
                description: 'About card-book.',
                category: 'cards',
                tags: ['image', 'hover'],
                keywords: 'shelf album',
                bases: ['card']
            }
        ]);
    });

    it("put css-ui's first twelve first, then go by category", () => {
        expect(catalogOf(...pages).items.map(({ folder }) => folder)).toEqual([
            'button',
            'card',
            'button-neon',
            'card-book',
            'list-news'
        ]);
    });

    it('import one region for each preview', () => {
        const files = catalogFiles(
            [page('card', { preview: 'card/card-regular' }), page('button-neon')],
            sources
        );

        expect(files['docs/generated/catalog-previews.ts']).toContain(
            [
                "    card: () => import('../examples/card/card-regular.vue'),",
                "    'button-neon': () => import('../examples/button-neon/button-neon-regular.default.vue')"
            ].join('\n')
        );
    });
});

describe('wrong frontmatter', () => {
    it.each([
        ['component', 'card', 'component: must be "button"'],
        ['component', undefined, 'component: must be "button"'],
        ['description', undefined, 'description: write one sentence'],
        ['category', 'knobs', 'category: one of buttons, forms'],
        ['tags', '[base, shiny]', 'tags: "shiny" is none of new, base'],
        ['tags', 'base', 'tags: write a list'],
        ['keywords', '[a]', 'keywords: write words'],
        ['preview', undefined, 'preview: write it as'],
        ['preview', 'button/none', 'preview: there is no docs/examples/button/none.vue'],
        [
            'preview',
            'button/button-regular#none',
            'preview: button/button-regular has no region "none"'
        ]
    ])('stops the generator: %s %s', (field, value, message) => {
        expect(() => catalogOf(page('button', { [field]: value }))).toThrow(
            `docs/components/button.md: ${message}`
        );
    });

    it('stops it for a page of no component, and one without a heading', () => {
        expect(() => catalogOf(page('recipe'))).toThrow('docs/components/recipe.md: the file is');
        expect(() => catalogOf({ ...page('card'), heading: '' })).toThrow('no # heading');
    });
});

describe('finding a component', () => {
    const catalog = catalogOf(...pages);
    /** The folders found. */
    const find = (filters: Partial<ReturnType<typeof noFilters>>): string[] =>
        findItems(catalog, { ...noFilters(), ...filters }).map(({ folder }) => folder);

    it.each([
        ['its css-ui name', 'card-book', ['card-book']],
        ['its Vue name, in any case', 'ui-CARD-book', ['card-book']],
        ['a keyword', 'album', ['card-book']],
        ['a level', 'molecule', ['list-news']],
        ['the name of its category', 'lists', ['list-news']],
        ['the name of a tag', 'moving', ['button-neon']],
        ['two words in any order', '  book   shelf ', ['card-book']],
        ['nothing', 'zebra', []]
    ])('by %s', (_, query, folders) => {
        expect(find({ query })).toEqual(folders);
    });

    it('by category and by every tag asked for', () => {
        expect(find({ category: 'buttons' })).toEqual(['button', 'button-neon']);
        expect(find({ tags: ['icon'] })).toEqual(['button', 'list-news']);
        expect(find({ tags: ['icon', 'base'] })).toEqual(['button']);
    });

    it('twelve to a page, and the last page for one past it', () => {
        const items = Array.from({ length: 25 }, (_, index): CatalogItem => ({
            ...catalog.items[0],
            folder: `x${index}`
        }));

        expect(pageOf(items, 1)).toMatchObject({ page: 1, pages: 3 });
        expect(pageOf(items, 1).shown).toHaveLength(12);
        expect(pageOf(items, 9)).toEqual({ shown: [items[24]], page: 3, pages: 3 });
        expect(pageOf([], 1)).toEqual({ shown: [], page: 1, pages: 1 });
    });

    it('keeps the filters in the address, and drops what it does not know', () => {
        const filters = { query: 'a & b', category: 'cards', tags: ['base', 'icon'], page: 2 };

        expect(writeAddress(filters)).toBe('?q=a+%26+b&category=cards&tags=base,icon&page=2');
        expect(readAddress(writeAddress(filters), catalog)).toEqual(filters);
        expect(writeAddress(noFilters())).toBe('');
        expect(readAddress('?category=x&tags=y,icon&page=-3', catalog)).toEqual({
            ...noFilters(),
            tags: ['icon']
        });
    });
});

describe('the sidebar and the menu', () => {
    const none: SitePages = { guide: [], recipes: [], library: [] };

    it('leave out what has no page', () => {
        expect(sidebarOf(catalogOf(), none).map(({ text }) => text)).toEqual(['Guide']);
        expect(menuOf(none).map(({ text }) => text)).toEqual([
            'Components',
            'Playground',
            'Github'
        ]);
    });

    it('group the components as css-ui does', () => {
        const groups = Object.fromEntries(
            sidebarOf(catalogOf(...pages), none).map(({ text, items }) => [
                text,
                items.map(({ link }) => link)
            ])
        );

        expect(groups).toEqual({
            Guide: ['/#components'],
            'Core components': ['/components/button', '/components/card'],
            Atoms: ['/components/button-neon'],
            Molecules: ['/components/list-news'],
            Organisms: ['/components/card-book']
        });
    });

    it('list the pages with a title and an order, by that order', () => {
        const site: SitePages = {
            ...none,
            guide: [
                readPage('theming', '---\ntitle: Theming\norder: 2\n---\n'),
                readPage('index', '---\ntitle: Getting started\norder: 1\n---\n')
            ],
            library: [readPage('fixture', '---\ncomponent: fixture\n---\n# Fixture')]
        };

        expect(sidebarOf(catalogOf(), site)).toEqual([
            {
                text: 'Guide',
                collapsed: false,
                items: [
                    { text: 'Getting started', link: '/guide/' },
                    { text: 'All components', link: '/#components' },
                    { text: 'Theming', link: '/guide/theming' }
                ]
            }
        ]);
        expect(menuOf(site)[0]).toEqual({ text: 'Guide', link: '/guide/' });
    });
});

describe('the catalogue on the page', () => {
    let wrapper: VueWrapper | undefined;

    /** Mounts it, as at an address. */
    const open = async (catalog: Catalog, address = '/'): Promise<VueWrapper> => {
        history.replaceState(null, '', address);
        wrapper = mount(ComponentCatalog, { props: { catalog }, attachTo: document.body });
        await flushPromises();
        return wrapper;
    };

    /** The titles shown. */
    const titles = (view: VueWrapper): string[] =>
        view.findAll('.overview > li > a').map((link) => link.text());

    /** Presses the button that starts with a text. */
    const press = (view: VueWrapper, text: string): Promise<void> =>
        view
            .findAll('button')
            .find((button) => button.text().startsWith(text))!
            .trigger('click');

    afterEach(() => {
        wrapper?.unmount();
        wrapper = undefined;
    });

    it('says that there is nothing yet', async () => {
        const view = await open(catalogOf());

        expect(view.get('[role="status"]').text()).toBe('No components yet');
        expect(view.find('form').exists()).toBe(false);
    });

    it('links each component, with its level and Vue names', async () => {
        const view = await open(catalogOf(pages[1]));

        expect(view.get('.overview a').attributes('href')).toBe('/base/components/card-book.html');
        expect(view.get('.catalog-level').text()).toBe('Organism · Ui-card-book');
        expect(view.get('[role="status"]').text()).toBe('1 component');
    });

    it('filters, says how many are left, and writes the address', async () => {
        const view = await open(catalogOf(...pages));
        await press(view, 'Buttons');
        await press(view, 'With icon');

        expect(titles(view)).toEqual(['Title of button']);
        expect(view.get('[role="status"]').text()).toBe('1 of 5 components');
        expect(location.search).toBe('?category=buttons&tags=icon');

        await view.get('input').setValue('zebra');

        expect(view.get('[role="status"]').text()).toBe('No component matches');

        await press(view, 'Clear filters');

        expect(titles(view)).toHaveLength(5);
        expect(location.search).toBe('');
    });

    it('opens as the address says', async () => {
        const view = await open(catalogOf(...pages), '/?q=card&category=cards#components');

        expect(titles(view)).toEqual(['Title of card', 'Title of card-book']);
        expect(view.get('input').element.value).toBe('card');
    });

    it('turns the page, and another filter starts at the first', async () => {
        const [first] = catalogOf(pages[4]).items;
        const items = Array.from({ length: 13 }, (_, index) => ({
            ...first,
            folder: `x${index}`,
            title: `X${index}`
        }));
        Element.prototype.scrollIntoView = vi.fn<Element['scrollIntoView']>();
        const view = await open({ ...catalogOf(), items });
        await press(view, 'Next');
        await flushPromises();

        expect(titles(view)).toEqual(['X12']);
        expect(document.activeElement).toBe(view.get('.overview').element);
        expect(location.search).toBe('?page=2');

        await press(view, 'With icon');

        expect(titles(view)).toHaveLength(12);
    });
});

describe('the relations of a page', () => {
    it('are cards of the components that have a page', () => {
        const wrapper = mount(RelatedComponents, {
            props: {
                kind: 'bases',
                folders: ['card', 'list'],
                catalog: catalogOf(...pages)
            }
        });

        expect(wrapper.get('h2').attributes('id')).toBe('built-on');
        expect(wrapper.findAll('li').map((item) => item.get('a').text())).toEqual([
            'Title of card'
        ]);
    });

    it('are nothing without one', () => {
        const wrapper = mount(RelatedComponents, {
            props: { kind: 'users', folders: ['list'], catalog: catalogOf(...pages) }
        });

        expect(wrapper.find('nav').exists()).toBe(false);
    });
});
