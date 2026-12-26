/**
 * The two scripts that let the site lie under an address of its own, `/vue-library/`: the plugin that
 * moves the pictures of the examples, and the check that finds one it missed.
 */
// @vitest-environment node
import path from 'node:path';
import vue from '@vitejs/plugin-vue';
import { build, type Plugin } from 'vite';
import { describe, expect, it } from 'vitest';
import { basePictures, withBasePictures } from '../../../../scripts/docs/base-pictures';
import { checkSite } from '../../../../scripts/docs/site-files';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { scratchFolder } from '../../../support/unit/made-up-css-ui';

/** The folders css-ui's pictures lie in, read as the plugin reads them. */
const PICTURES = path.join(ROOT, 'tests/reference/css-ui/public');

/** A module with the pictures of the test, under `/lib/`. */
const moved = (code: string): string => withBasePictures(code, '/lib/', ['art', 'svg']);

describe('withBasePictures', () => {
    it.each([
        [`{ src: '/art/a.svg' }`, `{ src: '/lib/art/a.svg' }`],
        ['{ src: "/svg/a.svg" }', '{ src: "/lib/svg/a.svg" }'],
        [`"url('/art/a.svg') center"`, `"url('/lib/art/a.svg') center"`],
        ['"url(/art/a.svg)"', '"url(/lib/art/a.svg)"'],
        ['"/art/a.svg 1x, /art/b.svg 2x"', '"/lib/art/a.svg 1x, /lib/art/b.svg 2x"'],
        [String.raw`"<img src=\"/art/a.svg\">"`, String.raw`"<img src=\"/lib/art/a.svg\">"`]
    ])('moves %s', (code, expected) => {
        expect(moved(code)).toBe(expected);
    });

    it.each([
        `import _imports_0 from '/art/a.svg'`,
        'import "/art/a.svg"',
        `'/lib/art/a.svg'`,
        `'https://example.com/art/a.svg'`,
        `'/artist/a.svg'`,
        `'./art/a.svg'`
    ])('leaves %s', (code) => {
        expect(moved(code)).toBe(code);
    });
});

/** Asks the plugin for a module with one picture, on a site at `base`. */
const transform = (base: string, id: string): unknown => {
    const { configResolved, transform: ask } = basePictures(PICTURES) as Plugin & {
        configResolved: (config: { base: string }) => void;
        transform: (code: string, id: string) => unknown;
    };
    configResolved({ base });
    return ask(`'/art/a.svg'`, id);
};

describe('basePictures', () => {
    const example = '/repo/docs/examples/card/card-media.vue';

    it('moves the pictures of an example', () => {
        expect(transform('/lib/', example)).toEqual({
            code: `'/lib/art/a.svg'`,
            map: null
        });
    });

    it.each([
        ['at the root of an address', '/', example],
        ['in a file that is no example', '/lib/', '/repo/src/index.ts'],
        ['in a style, which Vite does', '/lib/', `${example}?vue&type=style&index=0&lang.css`]
    ])('touches nothing %s', (_, base, id) => {
        expect(transform(base, id)).toBeUndefined();
    });

    it('gives a plain picture and one in a prop the same address, once', async () => {
        const folder = scratchFolder({
            'docs/examples/card/a.vue': `<script setup>const image = { src: '/art/prop.svg' };</script>
                <template><img src="/art/plain.svg"><i :data-image="image.src"></i></template>
                <style>i { background: url(/art/style.svg) }</style>`,
            'public/art/plain.svg': '<svg/>',
            'public/art/style.svg': '<svg/>'
        });
        const { output } = (await build({
            configFile: false,
            root: folder,
            base: '/lib/',
            logLevel: 'silent',
            plugins: [vue(), basePictures(path.join(folder, 'public'))],
            build: {
                write: false,
                rolldownOptions: {
                    input: path.join(folder, 'docs/examples/card/a.vue'),
                    external: ['vue'],
                    preserveEntrySignatures: 'strict'
                }
            }
        })) as { output: { code?: string; source?: unknown }[] };
        const text = output.map(({ code, source }) => code ?? String(source)).join('\n');

        expect([...text.matchAll(/[\w/]*\/art\/\w+/g)].map(([at]) => at).toSorted()).toEqual([
            '/lib/art/plain',
            '/lib/art/prop',
            '/lib/art/style'
        ]);
    });
});

describe('checkSite', () => {
    it('accepts files that are there, and what is no file of the site', () => {
        const folder = scratchFolder({
            'art/a b.svg': '<svg/>',
            'assets/a.css': 'a { background: url(/lib/art/a%20b.svg) } b { mask: url(#x) }',
            'components/card.html': `<link rel="stylesheet" href="/lib/assets/a.css">
                <img src="../art/a%20b.svg" srcset="/lib/art/a%20b.svg 1x, /lib/art/a%20b.svg 2x">
                <img src="data:image/svg+xml,%3Csvg/%3E"><img src="https://example.com/x.svg">
                <a href="/nowhere">a demo's link</a>
                <a href="/lib/guide/storybook.html">the page about it</a>
                <a href="/lib/storybook/">all stories</a>
                <a href="/lib/storybook/?path=/story/card--media&amp;globals=theme:light">one</a>`,
            'storybook/index.html': '',
            'storybook/index.json': '{ "entries": { "card--media": {} } }'
        });

        // The stylesheet, the picture written twice, the one in the css, and two links to Storybook.
        expect(checkSite(folder, '/lib/')).toEqual({ checked: 6, problems: [] });
    });

    it.each([
        ['a picture without the address', '<img src="/art/a.svg">'],
        [
            'one of a `srcset`',
            '<img src="/lib/art/a.svg" srcset="/lib/art/a.svg 1x, /art/a.svg 2x">'
        ],
        ['a missing poster', '<video poster="/lib/art/b.svg"></video>'],
        ['a missing script', '<script src="/lib/assets/a.js"></script>'],
        ['a picture in a `style`', `<p style="background: url('/art/a.svg')"></p>`],
        ['a picture in a `<style>`', '<style>p { background: url(/art/a.svg) }</style>'],
        ['a link to Storybook without the address', '<a href="/storybook/">Storybook</a>'],
        ['a story that is not there', '<a href="/lib/storybook/?path=/story/card--gone">Story</a>']
    ])('names %s', (_, html) => {
        const folder = scratchFolder({
            'art/a.svg': '<svg/>',
            'index.html': html,
            'storybook/index.html': '',
            'storybook/index.json': '{ "entries": { "card--media": {} } }'
        });

        expect(checkSite(folder, '/lib/').problems).toEqual([
            expect.stringMatching(/^\/.+ · index\.html$/)
        ]);
    });

    it('names every link to a Storybook that was not built', () => {
        const folder = scratchFolder({ 'index.html': '<a href="/lib/storybook/">Storybook</a>' });

        expect(checkSite(folder, '/lib/').problems).toEqual(['/lib/storybook/ · index.html']);
    });
});
