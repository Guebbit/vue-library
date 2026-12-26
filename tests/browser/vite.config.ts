import { globSync } from 'node:fs';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type Plugin } from 'vite';
import { exampleRegions } from '../../scripts/docs/examples/plugin.ts';
import { ROOT } from '../../scripts/docs/repo-references.ts';
import { sourceAlias, vueJsx } from '../../vite.shared.ts';
import { portOf } from '../support/browser/projects.ts';
import { REFERENCE } from '../support/examples/reference.ts';

/** Where the page and the modules its tests import stand. */
const PAGE = 'tests/browser/page';

/** The modules a test imports in the page. */
const samples = globSync(`${PAGE}/*-samples.{ts,tsx}`, { cwd: ROOT });

/** Serves a built samples module under the name of its source, which Vite's server in Node knows too. */
const sourceNames: Plugin = {
    name: 'vue-ui-source-names',
    configurePreviewServer: ({ middlewares }) => {
        middlewares.use((request, _response, next) => {
            request.url = request.url?.replace(/(-samples)\.tsx?$/, '$1.js');
            next();
        });
    }
};

/**
 * The page the browser tests draw in (`page/`), built for a whole run and served as it is for a part
 * of one (`tests/support/browser/servers.ts`). Playwright starts and stops it.
 * https://vite.dev/config/
 */
export default defineConfig({
    // The whole repo, so that the page reaches the examples and the source by their paths.
    root: ROOT,
    // Pictures at css-ui's own addresses, `/art/…`.
    publicDir: `${REFERENCE}/public`,
    // An unknown address is a 404, not some page: a missing picture must be seen.
    appType: 'mpa',
    cacheDir: 'node_modules/.vite-browser',
    resolve: { alias: sourceAlias },
    plugins: [
        exampleRegions({ style: 'apart' }),
        // The default drops a line break between two elements, and with it the gap css-ui has there.
        vue({ template: { compilerOptions: { whitespace: 'preserve' } } }),
        vueJsx(),
        sourceNames
    ],
    build: {
        // One per port: two runs at once never write into each other's page.
        outDir: `node_modules/.vite-browser/built-${portOf(process.env)}`,
        emptyOutDir: true,
        // What the tests judge is what stands in the files: nothing is rewritten for old browsers,
        // made smaller, or drawn into the css.
        target: 'esnext',
        minify: false,
        cssMinify: false,
        assetsInlineLimit: 0,
        // WebKit warns of a file that was fetched ahead and used late.
        modulePreload: false,
        sourcemap: true,
        reportCompressedSize: false,
        rolldownOptions: {
            input: [`${PAGE}/index.html`, ...samples],
            preserveEntrySignatures: 'strict',
            output: {
                entryFileNames: ({ name }) =>
                    name.endsWith('-samples') ? `${PAGE}/[name].js` : 'assets/[name]-[hash].js'
            }
        }
    },
    preview: { host: '127.0.0.1', port: portOf(process.env), strictPort: true },
    // By name, and nothing more found on the way: a late find reloads the page during a test.
    optimizeDeps: { include: ['vue', 'vue-router'], noDiscovery: true },
    server: {
        host: '127.0.0.1',
        strictPort: true,
        // A file edited while the tests run changes nothing before the next run.
        watch: null,
        hmr: false,
        // The report has them already, with the example that caused them.
        forwardConsole: false
    }
});
