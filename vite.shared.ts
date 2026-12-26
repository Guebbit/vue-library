/**
 * @module
 * What every Vite-based tool here shares: Vitest, the browser test page and VitePress.
 *
 * In specs, docs and examples `@guebbit/vue-ui` and its subpaths mean our source, not `dist`.
 * `tsconfig.vitest.json` and `docs/.vitepress/tsconfig.json` hold the same map as `paths`.
 * The build does not use the alias: files in `src` import each other by relative path.
 */
import { fileURLToPath } from 'node:url';

/** The absolute path of a file under `src/`. */
const source = (file: string): string => fileURLToPath(new URL(`src/${file}`, import.meta.url));

/**
 * `resolve.alias` entries from the package's public imports to our source files.
 * The entry files first, then one folder per component. `package.json` stays the real file.
 * https://vite.dev/config/shared-options.html#resolve-alias
 */
export const sourceAlias = [
    { find: /^@guebbit\/vue-ui$/, replacement: source('index.ts') },
    {
        find: /^@guebbit\/vue-ui\/(resolver|plugin|global|jsx-slots)$/,
        replacement: source('$1.ts')
    },
    { find: /^@guebbit\/vue-ui\/([a-z\d-]+)$/, replacement: source('components/$1/index.ts') }
];

/**
 * The one JSX compiler, the same in the build, the tests and the docs.
 * https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue-jsx
 */
export { default as vueJsx } from '@vitejs/plugin-vue-jsx';
