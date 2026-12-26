/**
 * `npm run css-ui:refresh -- [--from <folder>] [--dry-run]`: takes css-ui as it is now, packs it,
 * puts it in `vendor/` and `tests/reference/css-ui/`, and prints what changed by component.
 *
 * css-ui's folder is only read. All work happens in a copy in the system's temporary folder, and a
 * failure at any point leaves this repo as it was. Progress goes to stderr, the list to stdout.
 *
 * The npm script starts it with `node --import tsx`, not `tsx`: that command is a second process,
 * which on Ctrl-C kills this one if it is busy, and it is busy then: it is putting the files back.
 */
import {
    copyFileSync,
    cpSync,
    existsSync,
    mkdirSync,
    mkdtempSync,
    readFileSync,
    realpathSync,
    rmSync,
    writeFileSync
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { changeList, type CssUiState, readState } from './change-list';
import {
    CSS_UI,
    type CssUiOrigin,
    handEdits,
    hashOfFolder,
    integrityOf,
    ORIGIN,
    readOrigin,
    REFERENCE,
    VENDOR
} from './origin';
import { missingTargets, packCopy, readManifest, unpack } from './package-files';
import { keepCopies } from './put-back';
import { run } from './run';
import { copySource, type Patience, waitForQuiet } from './source';

/** The parts of css-ui's `docs/` that are kept. */
const DOCS = ['components', 'examples', 'public'];

/** Everything a refresh may write, from the repo root. */
const WRITTEN = [
    VENDOR,
    REFERENCE,
    'package.json',
    'package-lock.json',
    'generated',
    'src/generated',
    'docs/generated',
    'llms.txt'
];

/** The waiting times of the command. */
const PATIENCE: Patience = { quietMs: 60_000, limitMs: 600_000, pollMs: 1000 };

/** What one refresh is asked to do. */
export interface RefreshOptions {
    /** The repo to write in. */
    repo: string;
    /** css-ui's folder. */
    from: string;
    /** Compare and list only. */
    dryRun: boolean;
    patience: Patience;
    /** Progress. */
    log: (line: string) => void;
    /** Stops the refresh; what it wrote is put back. */
    signal?: AbortSignal;
}

/** The new css-ui, ready in the temporary folder. */
interface Packed {
    tarball: string;
    /** The kept parts of css-ui's `docs/`. */
    reference: string;
    state: CssUiState;
}

/** The part of our `package.json` the refresh writes. */
interface OwnManifest {
    devDependencies?: Record<string, string>;
    peerDependencies?: Record<string, string>;
}

/** Refuses a source that is not css-ui, or that lies in the repo the command writes to. */
const checkSource = (repo: string, from: string): void => {
    if (!existsSync(path.join(from, 'package.json')))
        throw new Error(`${from} is not a css-ui folder: it has no package.json`);
    const { name } = readManifest(from);
    if (name !== CSS_UI) throw new Error(`${from} holds ${name}, not ${CSS_UI}`);
    const relative = path.relative(realpathSync(repo), realpathSync(from));
    if (relative.split(path.sep)[0] !== '..')
        throw new Error(`${from} lies inside this repo: give a css-ui folder outside it`);
};

/** `20261225-0306` in UTC, and always later than the last one: npm tells two tarballs by name. */
const nextSnapshot = (last: string | undefined): string => {
    const stamp = (time: number): string =>
        new Date(time).toISOString().slice(0, 16).replaceAll(/[-:]/g, '').replace('T', '-');
    let time = Date.now();
    while (last && stamp(time) <= last) time += 60_000;
    return stamp(time);
};

/** css-ui's commit and changed entries; `null` unless the folder is the top of a git checkout. */
const readCommit = async (
    from: string,
    signal?: AbortSignal
): Promise<Pick<CssUiOrigin, 'commit' | 'uncommitted'>> => {
    // Without this, `git status` may write css-ui's index.
    // https://git-scm.com/docs/git#Documentation/git.txt-codeGITOPTIONALLOCKScode
    const options = { cwd: from, signal, environment: { GIT_OPTIONAL_LOCKS: '0' } };
    if (!existsSync(path.join(from, '.git'))) return { commit: null, uncommitted: null };
    const commit = await run('git', ['rev-parse', 'HEAD'], options);
    const changes = await run('git', ['status', '--porcelain'], options);
    return { commit: commit.trim(), uncommitted: changes.split('\n').filter(Boolean).length };
};

/** Copies css-ui until no file moved meanwhile. */
const copyAtRest = async (
    copy: string,
    { from, patience, log, signal }: RefreshOptions
): Promise<void> => {
    const giveUpAt = Date.now() + patience.limitMs;
    for (;;) {
        log(`Waiting until css-ui is at rest: ${from}`);
        const stamps = await waitForQuiet(from, patience, giveUpAt, signal);
        log(`Copying ${stamps.size} files and folders`);
        const moved = copySource(from, copy, stamps);
        if (moved.length === 0) return;
        log(`Changed during the copy, starting again: ${moved.join(', ')}`);
        rmSync(copy, { recursive: true, force: true });
    }
};

/** Steps 1 to 3: the copy, its tarball, and what is in it. */
const pack = async (work: string, options: RefreshOptions): Promise<Packed> => {
    const { from, log, signal } = options;
    const copy = path.join(work, 'copy');
    await copyAtRest(copy, options);

    log('Installing its tools and packing the copy');
    const tarball = await packCopy(copy, path.join(work, 'packed'), signal).catch(
        (error: Error) => {
            throw new Error(`css-ui from ${from} cannot be packed. ${error.message}`, {
                cause: error
            });
        }
    );
    const unpacked = path.join(work, 'new');
    await unpack(tarball, unpacked, signal);
    const missing = missingTargets(unpacked);
    if (missing.length > 0)
        throw new Error(
            `css-ui from ${from} was packed without files its exports name: ${missing.join(', ')}`
        );

    const reference = path.join(work, 'reference');
    for (const name of DOCS)
        cpSync(path.join(copy, 'docs', name), path.join(reference, name), { recursive: true });
    const last = readOrigin(options.repo)?.snapshot;
    return { tarball, reference, state: readState(unpacked, reference, nextSnapshot(last)) };
};

/** Our component names by css-ui folder, as `gen:components` last wrote them. */
const componentNames = async (repo: string): Promise<Map<string, string[]>> => {
    const file = path.join(repo, 'src/generated/component-map.ts');
    const names = new Map<string, string[]>();
    if (!existsSync(file)) return names;
    const { componentMap } = (await import(pathToFileURL(file).href)) as {
        componentMap: Record<string, { folder: string }>;
    };
    for (const [name, { folder }] of Object.entries(componentMap))
        names.set(folder, [...(names.get(folder) ?? []), name]);
    return names;
};

/** Dependencies with css-ui at a version, sorted as npm sorts them. */
const withCssUi = (
    dependencies: Record<string, string> | undefined,
    version: string
): Record<string, string> =>
    Object.fromEntries(
        Object.entries({ ...dependencies, [CSS_UI]: version }).toSorted(([first], [second]) =>
            first < second ? -1 : 1
        )
    );

/** Points both css-ui lines of `package.json` at the new package; nothing else in it moves. */
const writeManifest = (repo: string, origin: CssUiOrigin): void => {
    const file = path.join(repo, 'package.json');
    const manifest = JSON.parse(readFileSync(file, 'utf8')) as OwnManifest;
    manifest.devDependencies = withCssUi(manifest.devDependencies, `file:${origin.tarball}`);
    manifest.peerDependencies = withCssUi(manifest.peerDependencies, `^${origin.version}`);
    writeFileSync(file, `${JSON.stringify(manifest, null, 4)}\n`);
};

/** Step 5: the new files in, the old ones out, then the install and the generated files. */
const write = async (
    { tarball, reference, state }: Packed,
    generate: string,
    { repo, from, log, signal }: RefreshOptions
): Promise<void> => {
    const { version, snapshot } = state;
    const origin: CssUiOrigin = {
        version,
        snapshot,
        tarball: `${VENDOR}/guebbit-css-ui-${version}-${snapshot}.tgz`,
        integrity: integrityOf(tarball),
        copiedHash: hashOfFolder(reference),
        ...(await readCommit(from, signal))
    };
    for (const folder of [VENDOR, REFERENCE])
        rmSync(path.join(repo, folder), { recursive: true, force: true });
    mkdirSync(path.join(repo, VENDOR), { recursive: true });
    copyFileSync(tarball, path.join(repo, origin.tarball));
    cpSync(reference, path.join(repo, REFERENCE), { recursive: true });
    writeFileSync(path.join(repo, ORIGIN), `${JSON.stringify(origin, null, 4)}\n`);
    writeManifest(repo, origin);

    log('Installing the new package');
    await run('npm', ['install', '--no-audit', '--no-fund'], { cwd: repo, signal });
    log(`Running ${generate}`);
    await run('npm', ['run', generate], { cwd: repo, signal });
};

/** Our component folders whose css-ui folder is gone. */
const orphans = (repo: string, before: CssUiState | undefined, after: CssUiState): string[] =>
    Object.keys(before?.classes ?? {}).filter(
        (folder) =>
            !Object.hasOwn(after.classes, folder) &&
            existsSync(path.join(repo, 'src/components', folder))
    );

/** What an action throws, if it does. */
const failureOf = (action: () => void): Error | undefined => {
    try {
        action();
    } catch (error) {
        return error as Error;
    }
    return undefined;
};

/**
 * Refreshes css-ui.
 *
 * @param options - what to do, and where
 * @returns what goes to stdout
 */
export const refresh = async (options: RefreshOptions): Promise<string> => {
    const { repo, from, dryRun, log, signal } = options;
    checkSource(repo, from);
    const origin = readOrigin(repo);
    const edits = origin ? handEdits(repo, origin) : [];
    if (edits.length > 0)
        throw new Error(`Undo this first, or the refresh would lose it:\n${edits.join('\n')}`);

    const work = mkdtempSync(path.join(os.tmpdir(), 'css-ui-refresh-'));
    /** Kept: they are the only ones left. */
    const copies = { areKept: false };
    try {
        const packed = await pack(work, options);
        let before: CssUiState | undefined;
        if (origin) {
            const held = path.join(work, 'old');
            await unpack(path.join(repo, origin.tarball), held, signal);
            before = readState(held, path.join(repo, REFERENCE), origin.snapshot);
        }
        const report = before
            ? changeList(before, packed.state, await componentNames(repo))
            : `first copy: ${Object.keys(packed.state.classes).length} components\n`;
        if (report === undefined) return `css-ui: no change since ${origin?.snapshot ?? ''}\n`;
        if (dryRun) return report;

        const gone = orphans(repo, before, packed.state);
        const shelf = path.join(work, 'shelf');
        const putBack = keepCopies(repo, WRITTEN, shelf);
        // With a component of ours left behind by css-ui, `gen` would stop at its folder: that is
        // the next thing to repair here, not a failed refresh.
        await write(packed, gone.length > 0 ? 'gen:css-ui' : 'gen', options).catch(
            (error: Error) => {
                const failure = failureOf(putBack);
                if (failure) {
                    copies.areKept = true;
                    throw new Error(
                        `${error.message}\nPutting the repo back failed too: ${failure.message}\nWhat stood there before is in ${shelf}: copy it back by hand, then remove that folder.`,
                        { cause: error }
                    );
                }
                throw new Error(
                    `${error.message}\nEverything the refresh wrote is as it was. Run npm ci: node_modules may hold the new css-ui.`,
                    { cause: error }
                );
            }
        );
        log(`css-ui is at ${packed.state.snapshot}`);
        return gone.length > 0
            ? `${report}\nnpm run gen was not run: rename or remove ${gone
                  .map((folder) => `src/components/${folder}`)
                  .join(', ')} first\n`
            : report;
    } finally {
        if (!copies.areKept) rmSync(work, { recursive: true, force: true });
    }
};

// Runs only as the entry point: a test calls the function above.
if (process.argv[1] === import.meta.filename) {
    const repo = path.resolve(import.meta.dirname, '../..');
    const { values } = parseArgs({
        options: {
            from: { type: 'string', default: path.join(repo, '../css-ui') },
            'dry-run': { type: 'boolean', default: false }
        }
    });
    const stop = new AbortController();
    for (const name of ['SIGINT', 'SIGTERM'] as const)
        process.on(name, () => stop.abort(new Error(`stopped by ${name}`)));

    try {
        process.stdout.write(
            await refresh({
                repo,
                from: path.resolve(values.from),
                dryRun: values['dry-run'],
                patience: PATIENCE,
                log: (line) => console.error(line),
                signal: stop.signal
            })
        );
    } catch (error) {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    }
}
