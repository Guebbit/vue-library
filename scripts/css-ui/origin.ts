/**
 * @module
 * Which css-ui the repo holds: `vendor/origin.json`, and whether the tarball, the lockfile, the
 * installed package and the copied docs still are that one.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** css-ui's name on npm. */
export const CSS_UI = '@guebbit/css-ui';

/** The folder of the tarball and its origin file, from the repo root. */
export const VENDOR = 'vendor';

/** css-ui's copied docs, from the repo root. */
export const REFERENCE = 'tests/reference/css-ui';

/** The origin file, from the repo root. */
export const ORIGIN = `${VENDOR}/origin.json`;

/** What `vendor/origin.json` says. */
export interface CssUiOrigin {
    /** css-ui's own version. */
    version: string;
    /** When it was copied, UTC: `20261225-0306`. */
    snapshot: string;
    /** The tarball, from the repo root. */
    tarball: string;
    /** `sha512-…` of the tarball, as npm writes it in the lockfile. */
    integrity: string;
    /** `sha256-…` over the path and bytes of every copied docs file. */
    copiedHash: string;
    /** css-ui's commit; `null` when the source folder is not a git checkout. */
    commit: string | null;
    /** Changed entries on top of that commit. */
    uncommitted: number | null;
}

/** A lockfile, npm's or the one it keeps in `node_modules`. */
interface Lockfile {
    packages: Record<string, { integrity?: string } | undefined>;
}

/**
 * Reads the origin file.
 *
 * @param repo - the repo root
 * @returns what it says, or `undefined` before the first refresh
 */
export const readOrigin = (repo: string): CssUiOrigin | undefined => {
    const file = path.join(repo, ORIGIN);
    return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as CssUiOrigin) : undefined;
};

/**
 * Every file below a folder, sorted, with `/` between the names.
 *
 * @param folder - the folder; a missing one has no files
 */
export const filesBelow = (folder: string): string[] =>
    existsSync(folder)
        ? readdirSync(folder, { recursive: true, withFileTypes: true })
              .filter((entry) => entry.isFile())
              .map((entry) => path.relative(folder, path.join(entry.parentPath, entry.name)))
              .map((file) => file.replaceAll(path.sep, '/'))
              .toSorted()
        : [];

/** A hash as npm writes one: algorithm, dash, base64. */
const hash = (algorithm: 'sha256' | 'sha512', content: Buffer | string): string =>
    `${algorithm}-${createHash(algorithm).update(content).digest('base64')}`;

/**
 * The integrity of a tarball, equal to the one npm writes in the lockfile.
 *
 * @param tarball - the file
 */
export const integrityOf = (tarball: string): string => hash('sha512', readFileSync(tarball));

/**
 * One hash over the path and the bytes of every file in a folder.
 *
 * @param folder - the folder
 */
export const hashOfFolder = (folder: string): string =>
    hash(
        'sha256',
        filesBelow(folder)
            .map((file) => `${file} ${hash('sha256', readFileSync(path.join(folder, file)))}\n`)
            .join('')
    );

/**
 * What no longer matches the origin file because someone changed it by hand.
 *
 * @param repo - the repo root
 * @param origin - what the origin file says
 * @returns one line per place
 */
export const handEdits = (repo: string, origin: CssUiOrigin): string[] => {
    const tarball = path.join(repo, origin.tarball);
    const expected = new Set([path.basename(origin.tarball), path.basename(ORIGIN)]);
    const strangers = filesBelow(path.join(repo, VENDOR)).filter((file) => !expected.has(file));
    return [
        ...(existsSync(tarball) ? [] : [`${origin.tarball} is missing`]),
        ...(existsSync(tarball) && integrityOf(tarball) !== origin.integrity
            ? [`${origin.tarball} is not the package ${ORIGIN} names`]
            : []),
        ...strangers.map((file) => `${VENDOR}/${file} does not belong there`),
        ...(hashOfFolder(path.join(repo, REFERENCE)) === origin.copiedHash
            ? []
            : [`${REFERENCE}/ was changed by hand: only npm run css-ui:refresh writes there`])
    ];
};

/** css-ui's integrity in a lockfile; `undefined` when the file or the entry is missing. */
const lockedIntegrity = (lockfile: string): string | undefined =>
    existsSync(lockfile)
        ? (JSON.parse(readFileSync(lockfile, 'utf8')) as Lockfile).packages[
              `node_modules/${CSS_UI}`
          ]?.integrity
        : undefined;

/**
 * Whether tarball, origin file, lockfile, installed package and copied docs are one css-ui. The
 * version number cannot tell: it stays the same from one refresh to the next.
 *
 * @param repo - the repo root
 * @returns one line per difference
 */
export const packageProblems = (repo: string): string[] => {
    const origin = readOrigin(repo);
    if (!origin) return [`${ORIGIN} is missing: run npm run css-ui:refresh`];

    const locked = lockedIntegrity(path.join(repo, 'package-lock.json'));
    // npm's own record of what it installed.
    const installed = lockedIntegrity(path.join(repo, 'node_modules/.package-lock.json'));
    return [
        ...handEdits(repo, origin),
        ...(locked === origin.integrity
            ? []
            : [`package-lock.json has another ${CSS_UI} than ${ORIGIN}: run npm install`]),
        ...(installed === origin.integrity
            ? []
            : [`node_modules has another ${CSS_UI} than ${ORIGIN}: run npm ci`])
    ];
};
