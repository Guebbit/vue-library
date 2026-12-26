/**
 * @module
 * Reading css-ui's folder while others may be writing in it: which paths are taken, waiting until
 * they are at rest, and a copy that is thrown away when one of them moved meanwhile.
 *
 * Only the wanted paths are ever looked at: css-ui's work folders hold many gigabytes and change
 * all the time.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

/** The entries of css-ui's `files` that its build writes: the copy makes its own. */
const BUILT = new Set([
    'dist',
    'atoms',
    'molecules',
    'organisms',
    'components',
    '_core.scss',
    '_reset.scss',
    '_roles.scss',
    '_utilities.scss'
]);

/** What the build needs, and the docs we keep, on top of css-ui's own `files`. */
const NEEDED = [
    'package.json',
    'package-lock.json',
    '.npmrc',
    'build.js',
    'scripts',
    'README.md',
    'docs/components',
    'docs/examples',
    'docs/public'
];

/** How many files a message names at most. */
const NAMED_FILES = 5;

/** Size and times of one file or folder. A folder's change time tells of a file that came or went. */
interface Stamp {
    isFolder: boolean;
    /** Size, modification and change time in nanoseconds: equal means untouched. */
    state: string;
    /** Change time in milliseconds. No tool can set it back, unlike the modification time. */
    changedAt: number;
}

/** Every wanted path with its stamp, by its path in css-ui. */
export type Stamps = Map<string, Stamp>;

/** How long to wait for css-ui to come to rest. */
export interface Patience {
    /** Nothing may have changed for this long. */
    quietMs: number;
    /** After this long the wait is given up. */
    limitMs: number;
    /** Time between two looks. */
    pollMs: number;
}

/** css-ui's own `files`. A half-written `package.json` gives none: the next look differs from it. */
const packedEntries = (source: string): string[] => {
    try {
        const { files } = JSON.parse(readFileSync(path.join(source, 'package.json'), 'utf8')) as {
            files?: string[];
        };
        return files ?? [];
    } catch (error) {
        if (error instanceof SyntaxError) return [];
        throw error;
    }
};

/** The names in a folder; none when it vanished since it was seen. */
const namesIn = (folder: string): string[] => {
    try {
        return readdirSync(folder);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
        throw error;
    }
};

/**
 * Looks at every wanted path once.
 *
 * @param source - css-ui's folder
 * @returns the stamps; a path that is not there is left out
 */
export const stampSource = (source: string): Stamps => {
    const stamps: Stamps = new Map();
    const visit = (file: string): void => {
        const stats = statSync(path.join(source, file), { bigint: true, throwIfNoEntry: false });
        if (!stats) return;
        stamps.set(file, {
            isFolder: stats.isDirectory(),
            state: [stats.size, stats.mtimeNs, stats.ctimeNs].join(':'),
            changedAt: Number(stats.ctimeMs)
        });
        if (!stats.isDirectory()) return;
        for (const name of namesIn(path.join(source, file))) visit(`${file}/${name}`);
    };

    const packed = packedEntries(source).filter((entry) => !BUILT.has(entry));
    for (const file of new Set([...NEEDED, ...packed])) visit(file);
    return stamps;
};

/**
 * The paths whose stamps differ: changed, added or gone.
 *
 * @param before - the first look
 * @param after - the second look
 */
export const movedPaths = (before: Stamps, after: Stamps): string[] =>
    [...new Set([...before.keys(), ...after.keys()])].filter(
        (file) => before.get(file)?.state !== after.get(file)?.state
    );

/** The paths that changed last, the newest first. */
const newestPaths = (stamps: Stamps): string[] =>
    [...stamps]
        .toSorted(([, first], [, second]) => second.changedAt - first.changedAt)
        .slice(0, NAMED_FILES)
        .map(([file]) => file);

/**
 * Waits until no wanted path has changed for a while.
 *
 * @param source - css-ui's folder
 * @param patience - how long to wait
 * @param giveUpAt - the moment the whole refresh stops waiting, in milliseconds
 * @param signal - stops the wait
 * @returns the last look, for {@link copySource} to compare with
 */
export const waitForQuiet = async (
    source: string,
    { quietMs, limitMs, pollMs }: Patience,
    giveUpAt: number,
    signal?: AbortSignal
): Promise<Stamps> => {
    let stamps = stampSource(source);
    let quietSince = Math.max(...[...stamps.values()].map(({ changedAt }) => changedAt));
    while (Date.now() - quietSince < quietMs) {
        if (Date.now() >= giveUpAt)
            throw new Error(
                `css-ui is still being changed after ${Math.round(limitMs / 60_000)} minutes. ` +
                    `Changed last: ${newestPaths(stamps).join(', ')}. ` +
                    "Pause css-ui's sessions, or give the command a copy with --from."
            );
        await sleep(pollMs, undefined, { signal });
        const next = stampSource(source);
        if (movedPaths(stamps, next).length > 0) quietSince = Date.now();
        stamps = next;
    }
    return stamps;
};

/**
 * Copies the wanted paths, then looks again.
 *
 * @param source - css-ui's folder
 * @param target - an empty folder
 * @param before - the look the copy starts from
 * @returns the paths that moved during the copy; with any, the copy is mixed and must be dropped
 */
export const copySource = (source: string, target: string, before: Stamps): string[] => {
    for (const [file, { isFolder }] of before) {
        const from = path.join(source, file);
        const to = path.join(target, file);
        mkdirSync(isFolder ? to : path.dirname(to), { recursive: true });
        // A file that vanished is found by the second look.
        if (!isFolder && existsSync(from)) copyFileSync(from, to);
    }
    return movedPaths(before, stampSource(source));
};
