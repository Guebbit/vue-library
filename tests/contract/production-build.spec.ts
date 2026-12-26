/**
 * What a bundler keeps of the library's warnings: everything in development, nothing at all
 * in a minified production build. Also the one thing that broke in production alone while it was
 * tried: a link whose `to` stops being a route.
 *
 * Both builds are Vite's own, from source, of `tests/support/unit/built-app.tsx`.
 */
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runInThisContext } from 'node:vm';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { build } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { BuiltApp } from '../support/unit/built-app';
import { asStub } from '../support/stub';

/** The two builds. */
type Mode = 'production' | 'development';

/** A piece of every message the app provokes, in the order it does. */
const MESSAGES = [
    '`href` and `to` are both set',
    '`to` needs vue-router',
    "differs from its Field's",
    'has no value. Give the theme',
    'a link cannot hold another link',
    'a button may not hold',
    'has no name for a screen reader',
    'is written on a link or a button only',
    'does nothing with `href` or `to`',
    'never shows without',
    'so 3 is used',
    'cannot read the colour',
    'cannot read the date',
    'unknown locale',
    'unknown time zone',
    'cannot read the month',
    'the number settings'
];

/** Where both bundles are written. */
let folder: string;

/** The bundle of one mode. */
const bundleOf = (mode: Mode): string => path.join(folder, mode, 'app.js');

/** Builds the app as an app is built, minified in both modes so that only the mode differs. */
const buildApp = (mode: Mode) =>
    build({
        configFile: false,
        logLevel: 'error',
        mode,
        plugins: [vueJsx()],
        define: {
            'process.env.NODE_ENV': JSON.stringify(mode)
        },
        build: {
            outDir: path.join(folder, mode),
            minify: true,
            rolldownOptions: {
                input: path.resolve(import.meta.dirname, '../support/unit/built-app.tsx'),
                output: { entryFileNames: 'app.js', format: 'iife' }
            }
        }
    });

/** Loads a bundle into this page, and gives what it left. */
const load = (mode: Mode): BuiltApp => {
    runInThisContext(readFileSync(bundleOf(mode), 'utf8'));
    return asStub<{ builtApp: BuiltApp }>(globalThis).builtApp;
};

/** Every `[vue-ui]` line the running test prints. */
const printed = (): string[] => {
    const lines: string[] = [];
    const target: Pick<Console, 'warn'> = console;
    target.warn = (first: unknown) => {
        if (String(first).startsWith('[vue-ui]')) lines.push(String(first));
    };
    return lines;
};

describe('a built app', () => {
    beforeAll(async () => {
        folder = mkdtempSync(path.join(os.tmpdir(), 'vue-ui-built-'));
        await Promise.all([buildApp('production'), buildApp('development')]);
    });

    afterAll(() => {
        rmSync(folder, { recursive: true, force: true });
    });

    it('says everything in development', () => {
        const source = readFileSync(bundleOf('development'), 'utf8');
        const style = document.createElement('style');
        style.textContent = ':root { --primary: 1 2 3; }';
        document.head.append(style);
        const lines = printed();
        const { misuse } = load('development');

        misuse();
        style.remove();

        expect(MESSAGES.filter((message) => !source.includes(message))).toEqual([]);
        expect(
            MESSAGES.filter(
                (message) => lines.filter((line) => line.includes(message)).length !== 1
            )
        ).toEqual([]);
        expect(lines).toHaveLength(MESSAGES.length);
    });

    it('holds neither the tag nor a message in production, and prints nothing', () => {
        const source = readFileSync(bundleOf('production'), 'utf8');
        const lines = printed();
        const { misuse } = load('production');

        misuse();

        expect(['[vue-ui]', ...MESSAGES].filter((text) => source.includes(text))).toEqual([]);
        expect(lines).toEqual([]);
    });

    it.each<Mode>(['production', 'development'])(
        'keeps a link in the page while its `to` changes, in %s',
        async (mode) => {
            printed();
            const { walkLink } = load(mode);

            const seen = await walkLink([
                { to: '/a' },
                { to: { name: 'b' } },
                { to: { name: 'nope' } },
                { to: '/a' },
                { href: '/x' },
                {}
            ]);

            expect(seen).toEqual([
                '<a href="/a" class="button"></a>',
                '<a href="/b" class="button"></a>',
                '<a class="button"></a>',
                '<a class="button" href="/a"></a>',
                '<a class="button" href="/x"></a>',
                '<button type="button" class="button"></button>'
            ]);
        }
    );
});
