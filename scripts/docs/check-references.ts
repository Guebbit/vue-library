#!/usr/bin/env tsx
/**
 * Every file path the docs CLAIM exists, checked against the files that do —
 * `npm run check:docs-links`.
 *
 * `docs:build` already refuses a dead LINK between two pages. Nothing refuses a dead FACT: a page
 * naming a file that was moved reads as current to everyone who has not opened the tree. This is
 * the only thing that looks for it.
 *
 * WHAT IS SWEPT, and why each narrowing matters:
 *   - Inline code spans only. A fenced block is a code SAMPLE: its imports describe an app, not
 *     this repo's tree.
 *   - `./`-relative tokens are skipped. VitePress resolves those against the page, not the repo,
 *     and `docs:build` already fails on a dead one.
 *   - Resolution is by SUFFIX, so `<folder>/index.ts` matches `src/components/<folder>/index.ts`
 *     without every page having to spell a path from the root.
 *   - A `#anchor` riding on a page is checked too, against that page's own headings.
 *   - Tokens starting with `/` are routes, not files.
 *   - A slash alone does not make a path: `text/html` and `vue/no-unused-vars` are a MIME type and
 *     a lint rule. A token qualifies only by ending in a real filename, or by starting at something
 *     that actually sits at the root of this repo.
 *   - A line carrying `<!-- doc-paths:ignore -->` is skipped whole. Some prose has to NAME a path
 *     that is not here, such as a file in the reader's own app. The marker says so on purpose,
 *     which is an argument a reader can check, unlike silence.
 *   - A `##` or `###` heading after other text on its line is refused too: the page loses it.
 *   - A pointer to the plans this library was built by is refused in every text file of ours: they
 *     are not in the repo.
 *   - The sign of a line break (U+23CE) in a page or a source file is refused.
 *   - Outside the docs, a `docs/…md#anchor` cited in `src/`, `scripts/` or YAML must resolve too
 *     (`code-citations.ts`), and so must an `npm run <script>`. A `.ts` file named in a comment is
 *     the lint rule's, `local/comment-links`.
 */

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { deadCodeCitations, headingSlugs } from './code-citations';
import {
    IGNORE_LINE,
    lineBreakSigns,
    lostHeadings,
    missingScripts,
    planMarks
} from './document-facts';
import { createFenceReader } from './fence-reader';
import {
    ALLOWED,
    allowed,
    claimsAPath,
    NOT_A_PATH,
    repoFiles,
    repoTargets,
    resolves,
    ROOT
} from './repo-references';

/** One unresolved claim, and the page that makes it. */
interface Finding {
    page: string;
    token: string;
}

/**
 * The `[text](page.md#anchor)` and `[text](#anchor)` links of one page whose anchor no heading of
 * the target page answers to. `docs:build` checks the page of a link, never its anchor, so a
 * renamed heading otherwise leaves a link that opens the right page at the top.
 */
const brokenLinkAnchors = (
    page: string,
    markdown: string,
    anchorsOf: (ownPath: string) => Set<string> | undefined
): string[] => {
    const broken: string[] = [];
    const isCode = createFenceReader();

    for (const line of markdown.split('\n')) {
        if (isCode(line) || line.includes(IGNORE_LINE)) continue;

        for (const [, target, anchor] of line.matchAll(/\]\(([^\s#)]*)#([^\s)]+)\)/g)) {
            // Only a link to a page of this repo: another site or a non-`.md` file is skipped.
            if (/^[a-z]+:/.test(target) || (target && !target.endsWith('.md'))) continue;

            const resolved = target ? path.posix.join(path.posix.dirname(page), target) : page;
            const slugs = anchorsOf(resolved);
            if (slugs && !slugs.has(decodeURIComponent(anchor))) broken.push(`${target}#${anchor}`);
        }
    }

    return broken;
};

/**
 * Every tail one of THESE pages answers to, mapped back to its actual path — the same suffix idea
 * as {@link repoTargets}, so an anchor lookup can go straight from a claim's spelling to the
 * page whose headings settle it.
 */
const anchorPageFor = (pages: string[]): Map<string, string> => {
    const byTail = new Map<string, string>();

    for (const page of pages) {
        const segments = page.split('/');
        for (let index = 0; index < segments.length; index += 1)
            byTail.set(segments.slice(index).join('/'), page);
    }

    return byTail;
};

/**
 * Normalize one inline code span into the path it claims (with any `#anchor` kept, separately),
 * or `undefined` when it claims none.
 *
 * Trailing `:42` / `:functionName` is a locator within a file, not part of it, and a trailing
 * slash is a directory's punctuation. The `#anchor`, unlike those two, is itself a claim — a heading
 * of a page this repo can read — so it survives to {@link tokenOf}.
 */
const toPath = (span: string): { path: string; anchor?: string } | undefined => {
    if (NOT_A_PATH.test(span)) return undefined;
    if (/^(?:https?|mailto):/.test(span)) return undefined;
    // VitePress resolves these against the page, and `docs:build` already fails on a dead one.
    if (span.startsWith('./') || span.startsWith('../')) return undefined;
    // A route, not a file.
    if (span.startsWith('/')) return undefined;

    const [beforeAnchor, anchor] = span.split('#', 2);
    const path = beforeAnchor
        .split(':', 1)[0]
        .replaceAll(/[,.;]+$/g, '')
        .replaceAll(/\/+$/g, '');
    if (!path || path.startsWith('-') || path.startsWith('$')) return undefined;

    return { path, anchor };
};

/** What one page's inline code spans resolve to: the paths it claims, filtered to the real ones. */
interface Scan {
    tokens: string[];
    findings: string[];
}

/** One code span's path claim, and any `#anchor` locator riding along with it. */
interface Claim {
    path: string;
    anchor?: string;
}

/** One code span reduced to the repo path (and anchor) it claims, or nothing when it claims none. */
const tokenOf = (span: string, roots: Set<string>): Claim | undefined => {
    const claimed = toPath(span);
    if (!claimed || !claimsAPath(roots, claimed.path) || allowed(claimed.path)) return undefined;

    return claimed;
};

/**
 * Whether the file a claim names exists, and — when it names an anchor too — whether that page
 * actually carries a heading answering to it.
 */
const isReal = (
    claim: Claim,
    own: Set<string>,
    anchorsOf: (ownPath: string) => Set<string> | undefined
): boolean => {
    if (!resolves(own, claim.path)) return false;
    if (!claim.anchor) return true;

    // Not a page (a line anchor on a source file, say): the anchor goes unchecked.
    const slugs = anchorsOf(claim.path);
    return !slugs || slugs.has(claim.anchor);
};

/** Everything a page claims and everything it gets wrong — one page, so the caller stays flat. */
const scanPage = (
    markdown: string,
    context: {
        roots: Set<string>;
        own: Set<string>;
        anchorsOf: (ownPath: string) => Set<string> | undefined;
    }
): Scan => {
    const scan: Scan = { tokens: [], findings: [] };

    /**
     * Line by line, so the opt-out marker can scope to the one claim that needs it rather than to
     * a whole page.
     */
    for (const line of markdown.split('\n')) {
        if (line.includes(IGNORE_LINE)) continue;

        for (const [, span] of line.matchAll(/`([^`]+)`/g)) {
            const claim = tokenOf(span, context.roots);
            if (!claim) continue;

            scan.tokens.push(claim.path);
            if (!isReal(claim, context.own, context.anchorsOf))
                scan.findings.push(claim.anchor ? `${claim.path}#${claim.anchor}` : claim.path);
        }
    }

    return scan;
};

/** The text files somebody reads: not css-ui's copy, nor lists written by tools. */
const isOurText = (file: string): boolean =>
    /\.(?:[cm]?tsx?|cjs|vue|css|md|ya?ml)$/.test(file) &&
    !/^(?:vendor|tests\/reference)\//.test(file);

/** Runs the whole check and returns the process exit code. */
const run = (): number => {
    const own = repoTargets(ROOT);
    // The roots, plus the ones a clean checkout does not have yet.
    const roots = new Set([...own.roots, ...ALLOWED.map((entry) => entry.prefix.split('/', 1)[0])]);
    const files = repoFiles(ROOT);
    const read = (file: string) => ({
        path: file,
        text: readFileSync(path.join(ROOT, file), 'utf8')
    });
    const pages = files
        .filter((file) => file.startsWith('docs/') && file.endsWith('.md'))
        .map((file) => read(file));
    const code = files
        .filter((file) => /^(?:src|scripts)\/.*\.(?:tsx?|mts)$/.test(file))
        .map((file) => read(file));

    // A sweep that reads nothing reports a clean tree forever, which is worse than no sweep.
    if (pages.length === 0 || code.length === 0) {
        console.error(
            `[docs-references] Read ${String(pages.length)} pages and ${String(code.length)} source files: the sweep is broken.`
        );
        return 1;
    }

    const anchorPages = anchorPageFor(pages.map((page) => page.path));
    /**
     * One read per cited page, not per citation — a heavily-linked page would otherwise reparse
     * its own headings dozens of times over one sweep.
     */
    const slugsCache = new Map<string, Set<string>>();
    const anchorsOf = (ownPath: string): Set<string> | undefined => {
        const page = anchorPages.get(ownPath) ?? anchorPages.get(`${ownPath}.md`);
        if (!page) return undefined;

        if (!slugsCache.has(page)) slugsCache.set(page, headingSlugs(read(page).text));
        return slugsCache.get(page);
    };

    const context = { roots, own: own.targets, anchorsOf };
    const scans = pages.map((page) => ({ page, scan: scanPage(page.text, context) }));
    const references = scans.reduce((total, { scan }) => total + scan.tokens.length, 0);
    const { scripts } = JSON.parse(read('package.json').text) as {
        scripts: Record<string, string>;
    };

    const findings: Finding[] = [
        ...scans.flatMap(({ page, scan }) => [
            ...scan.findings.map((token) => ({ page: page.path, token })),
            ...brokenLinkAnchors(page.path, page.text, anchorsOf).map((token) => ({
                page: page.path,
                token: `link ${token}`
            }))
        ]),
        ...missingScripts([...pages, ...code], new Set(Object.keys(scripts))).map(
            ({ page, problem }) => ({ page, token: problem })
        ),
        ...lineBreakSigns([...pages, ...code]).map(({ page, problem }) => ({
            page,
            token: problem
        })),
        ...planMarks(files.filter((file) => isOurText(file)).map((file) => read(file))).map(
            ({ page, problem }) => ({ page, token: problem })
        ),
        ...lostHeadings(pages).map(({ page, problem }) => ({ page, token: problem })),
        ...deadCodeCitations(ROOT, files).map((token) => ({ page: 'outside docs/', token }))
    ];

    console.info(
        `[docs-references] ${String(pages.length)} pages, ${String(references)} references, ${String(findings.length)} matching nothing.`
    );
    for (const { page, token } of findings) console.error(`  ${page}: ${token}`);
    if (findings.length > 0)
        console.error(
            'Correct the claim, or add it to ALLOWED in repo-references.ts with a reason.'
        );

    return findings.length > 0 ? 1 : 0;
};

process.exitCode = run();
