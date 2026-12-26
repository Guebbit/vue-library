/**
 * @module
 * The code of the demos and the source files, each in a small page of its own: `/code/button/….html`.
 * A component's page only links to them, and loads one when a reader opens it: with the code in
 * place, four fifths of a heavy page were code that nobody had opened.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/** Where they stand on the site. */
const FOLDER = '/code';

/** The look of one opened by itself, without the site's scripts and styles. */
const LOOK = [
    ':root { color-scheme: light dark }',
    'body { max-width: 60rem; margin: 2rem auto; padding: 0 1rem; font: 1rem/1.5 system-ui }',
    'h1 { font-size: 1.25rem }',
    'pre { overflow: auto; margin-block: 2rem; font-size: 0.875rem }',
    '.shiki span { color: var(--shiki-light) }',
    '@media (prefers-color-scheme: dark) { .shiki span { color: var(--shiki-dark) } }',
    // Every tab is open here, so their names, the copy button and the language say nothing.
    '.tabs, .copy, .lang { display: none }'
].join(' ');

/** Renders Markdown. */
type Render = (markdown: string) => string;

/** The code files of the site. */
export interface CodeFiles {
    /**
     * Asks for one.
     *
     * @param name - `button/button-tonal-default`
     * @param write - gives its Markdown, anew each time: the file behind it may have changed
     * @returns its address on the site
     */
    add: (name: string, write: () => string) => string;
    /** Whether an address is one of theirs. */
    has: (address: string) => boolean;
    /**
     * One as a page.
     *
     * @param address - as `add` gave it
     * @param render - for its Markdown
     */
    toPage: (address: string, render: Render) => string;
    /**
     * Writes all of them, once the pages have asked for theirs.
     *
     * @param folder - of the built site
     * @param render - for their Markdown
     */
    writeTo: (folder: string, render: Render) => void;
}

/** Starts the list of the site's code files. */
export const createCodeFiles = (): CodeFiles => {
    const files = new Map<string, { name: string; write: () => string }>();

    const toPage: CodeFiles['toPage'] = (address, render) => {
        const { name, write } = files.get(address)!;
        return [
            '<!doctype html>',
            '<html lang="en">',
            '<meta charset="utf-8">',
            '<meta name="viewport" content="width=device-width">',
            '<meta name="robots" content="noindex">',
            `<title>${name} · vue-ui</title>`,
            `<style>${LOOK}</style>`,
            `<h1>${name}</h1>`,
            `<main>${render(write())}</main>`,
            '</html>'
        ].join('\n');
    };

    return {
        add: (name, write) => {
            const address = `${FOLDER}/${name}.html`;
            files.set(address, { name, write });
            return address;
        },
        has: (address) => files.has(address),
        toPage,
        writeTo: (folder, render) => {
            for (const address of files.keys()) {
                const file = path.join(folder, address);
                mkdirSync(path.dirname(file), { recursive: true });
                writeFileSync(file, toPage(address, render));
            }
        }
    };
};

/**
 * Answers for them in development, where nothing is written.
 *
 * @param files - of the site
 * @param getRender - VitePress's renderer, once it is ready
 */
export const serveCodeFiles = (files: CodeFiles, getRender: () => Promise<Render>): Plugin => ({
    name: 'vue-ui:code-files',
    configureServer: ({ middlewares }) => {
        middlewares.use(({ url = '' }, response, next) => {
            const [address] = url.split('?', 1);
            if (!files.has(address)) {
                next();
                return;
            }
            getRender()
                .then((render) => {
                    response.setHeader('content-type', 'text/html; charset=utf-8');
                    response.end(files.toPage(address, render));
                })
                .catch(next);
        });
    }
});
