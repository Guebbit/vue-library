/**
 * @module
 * The catalogue of components, `docs/generated/catalog.json`: made from the frontmatter of the
 * pages and the level map. The home page, the sidebar and the links between components read it.
 */
import type { Level } from '../api/types.ts';

/** A word of the catalogue: what the frontmatter writes, and what a visitor reads. */
export interface CatalogWord {
    id: string;
    label: string;
}

/** One component page. */
export interface CatalogItem {
    /** The css-ui folder, and the last part of the address. */
    folder: string;
    /** The page's heading. */
    title: string;
    level: Level;
    /** Our components of the folder. */
    components: string[];
    description: string;
    category: string;
    tags: string[];
    keywords: string;
    /** The css-ui folders it is built on, whether they have a page or not. */
    bases: string[];
}

/** The whole file. */
export interface Catalog {
    /** In the order they are shown. */
    items: CatalogItem[];
    categories: CatalogWord[];
    tags: CatalogWord[];
}
