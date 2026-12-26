/**
 * @module
 * The generated catalogue, for the browser. By glob and not by import: TypeScript would follow the
 * previews into example files, whose extra colour roles this project does not know.
 */
import { type Component, defineAsyncComponent } from 'vue';
import type { Catalog } from '../../../../scripts/docs/catalog/types';

/** What loads each preview, by folder. */
type Previews = Record<string, () => Promise<{ default: Component }>>;

const catalogs = import.meta.glob<Catalog>('../../../generated/catalog.json', {
    eager: true,
    import: 'default'
});

const previewFiles = import.meta.glob<Previews>('../../../generated/catalog-previews.ts', {
    eager: true,
    import: 'previews'
});

/** The components that have a page. */
export const siteCatalog: Catalog = Object.values(catalogs)[0];

/** The preview of each component, loaded when it is drawn. */
export const sitePreviews: Partial<Record<string, Component>> = Object.fromEntries(
    Object.entries(Object.values(previewFiles)[0]).map(([folder, load]) => [
        folder,
        defineAsyncComponent(load)
    ])
);
