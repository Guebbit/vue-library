import { defineConfig } from 'tsdown';
import { vueJsx } from './vite.shared.ts';

/**
 * The library build: ES modules, types and source maps, one output file per source file.
 * https://tsdown.dev/reference/config-options
 */
export default defineConfig({
    // The entry files and one `index.ts` per component. A new component folder needs no edit here.
    entry: ['src/*.ts', 'src/components/*/index.ts'],
    unbundle: true,
    format: 'esm',
    platform: 'neutral',
    // Written out: without it tsdown reads the Node version from package.json.
    target: 'es2022',
    sourcemap: true,
    tsconfig: 'tsconfig.src.json',
    // vue-tsc's types, so generic components and slots keep theirs.
    dts: { tsc: { vue: true } },
    // The app brings these; a copy inside the library would be a second Vue.
    deps: { neverBundle: [/^vue($|\/)/, /^vue-router($|\/)/, /^@guebbit\/css-ui($|\/)/] },
    plugins: [vueJsx()]
});
