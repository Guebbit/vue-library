/**
 * @module
 * Whether a path cited in prose or in a comment exists in this repo: shared by
 * `check-references.ts` (docs pages) and the lint rule `local/comment-links` (comments), so the two
 * agree on what counts as a real path.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gitEnvironment } from '../git-base.ts';

/** The repo root, two levels up from `scripts/docs/`. */
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/**
 * Paths that legitimately do not exist in a clean checkout, each with the reason it is exempt.
 * Prefix match. An entry here is an argument, not a mute button.
 */
export const ALLOWED: { prefix: string; reason: string }[] = [
    { prefix: 'dist/', reason: 'the build output, written by build' },
    { prefix: 'reports/', reason: 'written by Stryker and jscpd' },
    { prefix: 'test-results/', reason: 'written by a browser run' },
    { prefix: 'playwright-report/', reason: 'written by a browser run' },
    { prefix: 'docs/.vitepress/dist/', reason: 'the built site, written by docs:build' },
    { prefix: 'docs/.vitepress/cache/', reason: "VitePress's own scratch space" },
    { prefix: 'tests/package/node_modules/', reason: 'the unpacked tarball of test:package' },
    { prefix: 'node_modules/', reason: 'a dependency path, cited to locate one: not our tree' }
];

/**
 * A filename: a non-empty stem and a known extension. `package.json` qualifies with no `/` in it;
 * a bare `.ts` naming the language does not.
 */
const FILENAME = /^[^.][^/]*\.(?:ts|tsx|js|cjs|mjs|mts|json|ya?ml|md|vue|css|scss|sh|lock)$/;

/**
 * Characters that mean this span is prose, a glob, a type or a command, never one real path.
 * `…` included: a page eliding the middle of a path is illustrating a shape, not citing a file.
 */
export const NOT_A_PATH = /[\s!"'()*,<=>?[\]`{|}…]/;

/**
 * Whether the allowlist covers this token: what is under an entry, and any directory on the way to
 * one, since a page naming `reports` and one naming `reports/mutation` make the same claim.
 *
 * @param token - the cited path
 */
export const allowed = (token: string): boolean =>
    ALLOWED.some(
        ({ prefix }) =>
            token === prefix.replace(/\/$/, '') ||
            token.startsWith(prefix) ||
            prefix.startsWith(`${token}/`)
    );

/**
 * The repo's own files under a folder: tracked, or new and not ignored, and on disk. New files
 * count because a comment may name one that is not staged yet.
 * https://git-scm.com/docs/git-ls-files
 *
 * @param root - the checkout
 * @param folder - limits the list to a folder; the whole repo by default
 * @returns the paths, relative to `root`
 */
export const repoFiles = (root: string, folder = '.'): string[] =>
    execFileSync(
        'git',
        ['ls-files', '--cached', '--others', '--exclude-standard', '--deduplicate', '--', folder],
        { cwd: root, encoding: 'utf8', env: gitEnvironment(), maxBuffer: 64 * 1024 * 1024 }
    )
        .split('\n')
        // git still lists a file deleted from the tree but not yet staged: it is no target.
        .filter((file) => file !== '' && existsSync(path.join(root, file)));

/**
 * Every tail of every file of the repo, plus every directory on the way to one and ITS tails.
 * Precomputed, so each question is one set lookup.
 *
 * @param root - the checkout
 * @returns the tails, and the names that sit at the root
 */
export const repoTargets = (root: string): { targets: Set<string>; roots: Set<string> } => {
    const files = repoFiles(root);
    const targets = new Set<string>();
    /**
     * What sits at the root, taken from the file list rather than from `targets`: that set holds
     * every TAIL, so `components/button` would make `button` look top-level.
     */
    const roots = new Set(files.map((file) => file.split('/', 1)[0]));

    const addTails = (candidate: string) => {
        const segments = candidate.split('/');
        for (let index = 0; index < segments.length; index += 1)
            targets.add(segments.slice(index).join('/'));
    };

    for (const file of files) {
        addTails(file);
        // Directories are claims too: `src/components/` names no file and must still resolve.
        const segments = file.split('/');
        for (let index = 1; index < segments.length; index += 1)
            addTails(segments.slice(0, index).join('/'));
    }

    return { targets, roots };
};

/** How a page may spell a file it means: whole, or as an import writes it. */
const SPELLINGS = ['', '.ts', '.tsx', '.vue', '.json', '.md', '/index.ts', '/index.md'];

/**
 * Whether this token claims a path in THIS repo at all: it ends in a real filename, or its first
 * segment sits at the root. The second half is read from the tree, so a new top-level folder needs
 * no edit here.
 *
 * @param roots - the names at the root, from {@link repoTargets}
 * @param token - the cited path
 */
export const claimsAPath = (roots: Set<string>, token: string): boolean =>
    // On the LAST segment, so `.spec.ts`, a suffix convention, is not read as a file.
    FILENAME.test(token.split('/').at(-1) ?? '') || roots.has(token.split('/', 1)[0]);

/**
 * Whether any spelling of this token is the tail of a file or folder of the repo.
 *
 * @param targets - the tails, from {@link repoTargets}
 * @param token - the cited path
 */
export const resolves = (targets: Set<string>, token: string): boolean =>
    SPELLINGS.some((suffix) => targets.has(token + suffix));
