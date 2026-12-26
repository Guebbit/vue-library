/**
 * @module
 * Finding components in the catalogue: the filters, the pages, and the address that keeps both.
 */
import type { Level } from '../../../../scripts/docs/api/types.ts';
import type { Catalog, CatalogItem } from '../../../../scripts/docs/catalog/types.ts';

/** How many components a page shows. */
const PAGE_SIZE = 12;

/** The levels as a visitor reads them. */
export const LEVEL_NAMES: Record<Level, string> = {
    atom: 'Atom',
    molecule: 'Molecule',
    organism: 'Organism'
};

/** What the visitor asked for. */
export interface CatalogFilters {
    query: string;
    /** `''` is every category. */
    category: string;
    /** A component must have them all. */
    tags: string[];
    /** From 1. */
    page: number;
}

/** Nothing asked for. */
export const noFilters = (): CatalogFilters => ({ query: '', category: '', tags: [], page: 1 });

/** Everything that finds a component, in small letters. */
const textOf = (
    { title, folder, components, level, description, keywords, category, tags }: CatalogItem,
    catalog: Catalog
): string =>
    [
        title,
        folder,
        ...components,
        LEVEL_NAMES[level],
        description,
        keywords,
        ...catalog.categories.filter(({ id }) => id === category).map(({ label }) => label),
        ...catalog.tags.filter(({ id }) => tags.includes(id)).map(({ label }) => label)
    ]
        .join(' ')
        .toLowerCase();

/**
 * The components that answer to every filter. Each word has to be found, in any order.
 *
 * @param catalog - all of them
 * @param filters - the page is not looked at
 */
export const findItems = (
    catalog: Catalog,
    { query, category, tags }: Omit<CatalogFilters, 'page'>
): CatalogItem[] => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return catalog.items.filter((item) => {
        const text = textOf(item, catalog);
        return (
            (category === '' || item.category === category) &&
            tags.every((tag) => item.tags.includes(tag)) &&
            words.every((word) => text.includes(word))
        );
    });
};

/**
 * One page of what was found. A page past the end is the last one.
 *
 * @param found - all of it
 * @param page - from 1
 */
export const pageOf = (
    found: CatalogItem[],
    page: number
): { shown: CatalogItem[]; page: number; pages: number } => {
    const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
    const current = Math.min(page, pages);
    return {
        shown: found.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
        page: current,
        pages
    };
};

/**
 * Reads the filters from an address. What the catalogue does not know is left out.
 *
 * @param address - the part from `?`
 * @param catalog - for its words
 */
export const readAddress = (address: string, { categories, tags }: Catalog): CatalogFilters => {
    const parameters = new URLSearchParams(address);
    const asked = new Set((parameters.get('tags') ?? '').split(','));
    return {
        query: parameters.get('q') ?? '',
        category: categories.find(({ id }) => id === parameters.get('category'))?.id ?? '',
        tags: tags.map(({ id }) => id).filter((id) => asked.has(id)),
        page: Math.max(1, Number.parseInt(parameters.get('page') ?? '', 10) || 1)
    };
};

/**
 * The filters as an address, from `?` on; `''` without any.
 *
 * @param filters - the present ones
 */
export const writeAddress = ({ query, category, tags, page }: CatalogFilters): string => {
    const parameters = new URLSearchParams(
        Object.entries({
            q: query.trim(),
            category,
            tags: tags.join(','),
            page: page > 1 ? String(page) : ''
        }).filter(([, value]) => value !== '')
    );
    const text = parameters.toString().replaceAll('%2C', ',');
    return text === '' ? '' : `?${text}`;
};
