import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { createMarkdownRenderer, defineConfig, postcssIsolateStyles } from 'vitepress';
import type { ApiFile } from '../../scripts/docs/api/types.ts';
import { basePictures } from '../../scripts/docs/base-pictures.ts';
import { menuOf, sidebarOf, type SitePages } from '../../scripts/docs/catalog/navigation.ts';
import { readPages } from '../../scripts/docs/catalog/pages.ts';
import type { Catalog } from '../../scripts/docs/catalog/types.ts';
import { exampleRegions } from '../../scripts/docs/examples/plugin.ts';
import { buildHeadScript, READER_THEME } from '../../scripts/docs/head-script.ts';
import { ROOT } from '../../scripts/docs/repo-references.ts';
import { listFolders } from '../../scripts/docs/sources.ts';
import { sourceAlias, vueJsx } from '../../vite.shared.ts';
import { createCodeFiles, serveCodeFiles } from './theme/markdown/code-files.ts';
import { siteMarkdown, renderForSearch } from './theme/markdown/index.ts';

/** Reads one generated file, and names the command when it is not there. */
const readGenerated = (file: string): unknown => {
    const at = path.join(ROOT, 'docs/generated', file);
    if (!existsSync(at)) throw new Error(`docs/generated/${file} is missing: run npm run gen`);
    return JSON.parse(readFileSync(at, 'utf8'));
};

/** The components that have a page. */
const catalog = readGenerated('catalog.json') as Catalog;

/** The other pages. */
const pages: SitePages = {
    guide: readPages(path.join(ROOT, 'docs/guide')),
    recipes: readPages(path.join(ROOT, 'docs/recipes')),
    library: readPages(path.join(ROOT, 'docs/library'))
};

/** css-ui's pictures, copied with its examples and served at its own addresses, `/art/…`. */
const PICTURES = path.join(ROOT, 'tests/reference/css-ui/public');

/** The code of the demos, which their pages only link to. */
const codeFiles = createCodeFiles();

/** VitePress's own renderer, the one that reads the pages: it makes one and hands it out again. */
const renderCode = async (): Promise<(markdown: string) => string> => {
    const renderer = await createMarkdownRenderer(path.join(ROOT, 'docs'));
    return (markdown) => renderer.render(markdown, {});
};

/**
 * The built site has Storybook in its folder `storybook/`. While developing it is a server of its
 * own, on the port of `docs:dev:storybook`.
 */
const storybookRedirect: Plugin = {
    name: 'vue-ui:storybook-redirect',
    configureServer({ middlewares }) {
        middlewares.use('/storybook', (request, response) => {
            const host = (request.headers.host ?? 'localhost').replace(/:\d+$/, '');
            response.writeHead(302, { Location: `http://${host}:8086${request.url ?? '/'}` }).end();
        });
    }
};

/** Without JavaScript nothing opens the code of a demo: the link to it is shown. */
const WITHOUT_SCRIPT =
    '.demo-code { display: block !important } .demo-bar, .demo-panel, .theme-editor { display: none !important }';

/**
 * The docs site. It compiles our source directly, so it needs no build of the library first.
 * https://vitepress.dev/reference/site-config
 */
export default defineConfig({
    lang: 'en-US',
    title: 'vue-ui',
    description: 'Vue 3 components for css-ui',
    head: [
        ['noscript', {}, `<style>${WITHOUT_SCRIPT}</style>`],
        // A script file would come too late: the page would show our colours first.
        ['script', {}, await buildHeadScript(READER_THEME)]
    ],
    // The list of all pages in one file, once for the whole site: in the html each new page made every
    // other one heavier. https://vitepress.dev/reference/site-config#metachunk
    metaChunk: true,
    markdown: {
        config: siteMarkdown({
            folders: listFolders(),
            catalog,
            readApi: (folder) => readGenerated(`api/${folder}.json`) as ApiFile,
            codeFiles
        })
    },
    buildEnd: async ({ outDir }) => codeFiles.writeTo(outDir, await renderCode()),
    // VitePress puts the css of every page in one file. A page's own `<style>` starts with this class,
    // or it would change the demos of the others: `.page-button .demo-live { … }`.
    transformPageData: ({ frontmatter }) => {
        const { component, pageClass } = frontmatter as Partial<Record<string, string>>;
        if (!component) return undefined;
        return {
            frontmatter: {
                ...frontmatter,
                pageClass: [`page-${component}`, pageClass].filter(Boolean).join(' ')
            }
        };
    },
    vue: {
        // With Vue's default, neighbours on separate lines in an example lose the gap between them.
        // The price: give a component with several slots its `<template #default>`, or the blanks
        // between the others land there and the page hydrates with a mismatch.
        template: { compilerOptions: { whitespace: 'preserve' } }
    },
    vite: {
        // VitePress's styles for text (links, lists, tables) stop at `.vp-raw`: a live component looks
        // as it does in an app. https://vitepress.dev/guide/markdown#raw
        css: { postcss: { plugins: [postcssIsolateStyles({ includeFiles: [/vp-doc\.css/] })] } },
        publicDir: PICTURES,
        resolve: {
            alias: [
                ...sourceAlias,
                // "On this page" lists the page's own headings, not the titles inside a demo.
                // https://vitepress.dev/guide/extending-default-theme#overriding-internal-components
                {
                    find: /^.*\/composables\/outline$/,
                    replacement: path.join(ROOT, 'docs/.vitepress/theme/outline/own-headings.ts')
                }
            ]
        },
        // `never`: VitePress carries Vite 5, whose plugin type refuses one typed by our Vite 8.
        // The plugins themselves support both.
        plugins: [
            exampleRegions() as never,
            vueJsx() as never,
            serveCodeFiles(codeFiles, renderCode) as never,
            basePictures(PICTURES) as never,
            storybookRedirect as never
        ]
    },
    themeConfig: {
        siteTitle: 'vue-ui',
        // A folder with several components has a `###` for each.
        outline: [2, 3],
        search: { provider: 'local', options: { _render: renderForSearch } },
        nav: menuOf(pages),
        sidebar: sidebarOf(catalog, pages)
    }
});
