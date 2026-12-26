/**
 * @module
 * The pictures of the examples on a site that does not lie at the root of its address, as on GitHub
 * Pages: a Vite plugin.
 *
 * VitePress puts the base address before the `src` of a plain `<img>` and before an `url(…)` in a
 * stylesheet. It cannot see a path given to a prop, `:image="{ src: '/art/koi.svg' }"`: that is a
 * text like any other. https://vitepress.dev/guide/asset-handling#base-url
 */
import { readdirSync } from 'node:fs';
import type { Plugin } from 'vite';

/** Example files, their regions, playgrounds and controls. */
const IN_EXAMPLES = '/docs/examples/';

/** The styles of a file: Vite rewrites those itself. */
const STYLE_MODULE = /[?&]type=style\b/;

/**
 * Puts the base address before the pictures of a module.
 *
 * @param code - the module, as Vue has compiled it
 * @param base - the address of the site, with a slash at both ends
 * @param folders - the folders at the root of the site that hold the pictures
 * @returns the new code
 */
export const withBasePictures = (code: string, base: string, folders: string[]): string =>
    code.replaceAll(
        // After a quote, a bracket, a blank or a comma: `'/art/`, `url(/art/`, `1x, /art/`. Not in an
        // `import` line: there it is the `<img src>` that VitePress does.
        new RegExp(
            String.raw`(?<=["'\`(\s,])(?<!\b(?:from|import)\s*["'])/(?=(?:${folders.join('|')})/)`,
            'g'
        ),
        () => base
    );

/**
 * The plugin. At the root of an address it does nothing at all.
 *
 * @param pictures - the folder whose folders are served at the root of the site
 */
export const basePictures = (pictures: string): Plugin => {
    const folders = readdirSync(pictures, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map(({ name }) => name);
    let base = '/';

    return {
        name: 'vue-ui:base-pictures',
        // After Vue and before Vite itself reads the module, so that Vue's own imports stand already.
        enforce: 'post',

        configResolved(config) {
            ({ base } = config);
        },

        transform(code, id) {
            if (base === '/' || !id.includes(IN_EXAMPLES) || STYLE_MODULE.test(id))
                return undefined;
            // No map: a line keeps its place, and the site is built without maps.
            return { code: withBasePictures(code, base, folders), map: null };
        }
    };
};
