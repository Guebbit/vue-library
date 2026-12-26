#!/usr/bin/env tsx
/**
 * Whether every picture, film, script and stylesheet the built docs site names is there, and every
 * story it links to. Run it after a build, Storybook's too, with the address the site was built for: `npx tsx scripts/docs/site-files.ts /vue-library/`.
 *
 * Other links are left out: those in a demo lead nowhere on purpose, and VitePress checks the pages'.
 * It does not know Storybook, which is built after it.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { type DefaultTreeAdapterTypes, parse } from 'parse5';
import { ROOT } from './repo-references';

/** The attributes that load a file, by tag. */
const LOADING: Partial<Record<string, string[]>> = {
    img: ['src', 'srcset'],
    source: ['src', 'srcset'],
    video: ['src', 'poster'],
    audio: ['src'],
    track: ['src'],
    script: ['src'],
    link: ['href'],
    image: ['href'],
    use: ['href']
};

/** The addresses in a piece of css. */
const inCss = (css: string): string[] =>
    [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)/g)].map(
        ([, ...shapes]) => shapes.find(Boolean) ?? ''
    );

/** The addresses in one attribute. */
const inAttribute = (tag: string, name: string, value: string): string[] => {
    if (name === 'style') return inCss(value);
    if (!LOADING[tag]?.includes(name)) return [];
    // `a.svg 1x, b.svg 2x`. An address with a comma of its own is a `data:` one, left out below.
    return name === 'srcset'
        ? value.split(/,\s+/).map((candidate) => candidate.trim().split(/\s+/, 1)[0])
        : [value];
};

/** A link to Storybook: the folder beside the pages. Theirs end in `.html`. */
const TO_STORYBOOK = /\/storybook\/(?:index\.html)?(?:[?#]|$)/;

/** Every address a page loads, and every link to Storybook. */
const inPage = (html: string): string[] => {
    const found: string[] = [];
    const visit = (node: DefaultTreeAdapterTypes.Node): void => {
        if ('attrs' in node)
            for (const { name, value } of node.attrs) {
                found.push(...inAttribute(node.nodeName, name, value));
                if (node.nodeName === 'a' && name === 'href' && TO_STORYBOOK.test(value))
                    found.push(value);
            }
        if (node.nodeName === 'style' && 'childNodes' in node)
            for (const child of node.childNodes)
                if ('value' in child) found.push(...inCss(child.value));
        if ('childNodes' in node) for (const child of node.childNodes) visit(child);
    };
    visit(parse(html));
    return found;
};

/** The stories of the built Storybook; none where it is not built. */
const storiesIn = (folder: string): Set<string> => {
    const index = path.join(folder, 'storybook/index.json');
    if (!existsSync(index)) return new Set();
    const { entries } = JSON.parse(readFileSync(index, 'utf8')) as {
        entries: Record<string, unknown>;
    };
    return new Set(Object.keys(entries));
};

/** What was read, and what is not there. */
export interface SiteReport {
    /** How many addresses of the site itself were looked up. */
    checked: number;
    problems: string[];
}

/**
 * Checks a built site.
 *
 * @param folder - where it lies on the disk
 * @param base - the address it was built for, with a slash at both ends
 */
export const checkSite = (folder: string, base: string): SiteReport => {
    const files = readdirSync(folder, { recursive: true, encoding: 'utf8' });
    const stories = storiesIn(folder);
    const missing = new Map<string, string[]>();
    let checked = 0;

    for (const file of files.filter((name) => /\.(?:html|css)$/.test(name))) {
        const text = readFileSync(path.join(folder, file), 'utf8');
        const page = new URL(file.split(path.sep).join('/'), `http://site${base}`);
        for (const address of new Set(file.endsWith('.css') ? inCss(text) : inPage(text))) {
            // `#id` is a drawing inside the page itself.
            if (address === '' || address.startsWith('#')) continue;
            const { protocol, host, pathname, searchParams } = new URL(address, page);
            if (protocol !== 'http:' || host !== 'site') continue;
            checked += 1;
            const at = path.join(folder, decodeURIComponent(pathname.slice(base.length)));
            const story = searchParams.get('path')?.replace('/story/', '');
            const isThere =
                pathname.startsWith(base) &&
                existsSync(at) &&
                (TO_STORYBOOK.test(pathname)
                    ? existsSync(path.join(folder, 'storybook/index.html')) &&
                      (story === undefined || stories.has(story))
                    : statSync(at).isFile());
            if (!isThere) missing.set(address, [...(missing.get(address) ?? []), file]);
        }
    }
    return {
        checked,
        problems: [...missing].map(
            ([address, pages]) =>
                `${address} · ${pages[0]}${pages.length > 1 ? ` and ${String(pages.length - 1)} more` : ''}`
        )
    };
};

if (process.argv[1] === import.meta.filename) {
    const base = process.argv[2] ?? '/';
    if (!/^\/(?:.*\/)?$/.test(base))
        throw new Error(`write the address with a slash at both ends, not "${base}"`);
    const { checked, problems } = checkSite(path.join(ROOT, 'docs/.vitepress/dist'), base);
    for (const problem of problems) console.error(`[site-files] missing: ${problem}`);
    console.log(
        `[site-files] ${String(checked)} addresses under ${base}, ${String(problems.length)} without a file.`
    );
    // A site without a single picture was not read, whatever the reason.
    if (problems.length > 0 || checked === 0) process.exitCode = 1;
}
