/**
 * @module
 * What changed between two states of css-ui, component by component, as Markdown.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { type CssUiClasses, type FolderClasses, LEVELS, readCssUi } from './class-lists';
import { filesBelow } from './origin';
import { readManifest } from './package-files';

/** One state of css-ui. */
export interface CssUiState {
    version: string;
    /** When it was copied: `20261225-0306`. */
    snapshot: string;
    classes: CssUiClasses;
    /** A hash per file, by its path in css-ui: the packed package and the copied docs. */
    files: Map<string, string>;
}

/** What a file is to the component that owns it. */
type Role = 'css' | 'source' | 'page' | 'example';

/** The files of one component: a hash by role and name, the level left out of the name. */
type OwnedFiles = Map<string, string>;

/** A state with its files handed out to their components. */
interface SortedState {
    owned: Map<string, OwnedFiles>;
    /** Files of no component. */
    other: Map<string, string>;
    /** Built files that only repeat a change made elsewhere. */
    repeats: Map<string, string>;
}

/** Files the build makes from other files: the whole library in one, and the thin Sass entries. */
const REPEATS =
    /^(?:dist\/css-ui[^/]*\.css|dist\/.*\.map|(?:atoms|molecules|organisms|components)\/.*|_(?:core|reset|roles|utilities)\.scss)$/;

/** A hash per file below a folder, by its path in css-ui. */
const hashes = (folder: string, prefix: string): [string, string][] =>
    filesBelow(folder).map((file) => {
        const content = readFileSync(path.join(folder, file));
        return [prefix + file, createHash('sha256').update(content).digest('hex')];
    });

/**
 * Reads one state from disk.
 *
 * @param packageFolder - the unpacked package
 * @param referenceFolder - css-ui's copied docs
 * @param snapshot - when it was copied
 */
export const readState = (
    packageFolder: string,
    referenceFolder: string,
    snapshot: string
): CssUiState => {
    return {
        version: readManifest(packageFolder).version,
        snapshot,
        classes: readCssUi(packageFolder),
        files: new Map([...hashes(packageFolder, ''), ...hashes(referenceFolder, 'docs/')])
    };
};

/**
 * The component a docs page or example file belongs to: the longest folder name of its own level
 * that the file name equals, or starts with, followed by `-`.
 */
const ownerByName = (classes: CssUiClasses, level: string, file: string): string | undefined => {
    const [name] = file.split('.', 1);
    return Object.keys(classes)
        .filter((folder) => classes[folder].level === level)
        .filter((folder) => name === folder || name.startsWith(`${folder}-`))
        .toSorted((first, second) => second.length - first.length)
        .at(0);
};

/** Whose file it is, what it is to them, and its name there. */
const ownerOf = (
    classes: CssUiClasses,
    file: string
): { folder: string; role: Role; name: string } | undefined => {
    const levels = LEVELS.join('|');
    const [, sourceLevel, folder, name] =
        new RegExp(`^src/components/(${levels})/([^/]+)/(.+)$`).exec(file) ?? [];
    if (sourceLevel) return { folder, role: 'source', name };

    const [, cssFolder] =
        new RegExp(String.raw`^dist/(?:${levels})/([^/]+)\.css$`).exec(file) ?? [];
    if (cssFolder) return { folder: cssFolder, role: 'css', name: '' };

    const [, kind, level, rest] =
        new RegExp(`^docs/(components|examples)/(${levels})/(.+)$`).exec(file) ?? [];
    const owner = kind && ownerByName(classes, level, rest);
    return owner
        ? { folder: owner, role: kind === 'examples' ? 'example' : 'page', name: rest }
        : undefined;
};

/** Hands every file of a state to its component. */
const sortFiles = ({ classes, files }: CssUiState): SortedState => {
    const sorted: SortedState = { owned: new Map(), other: new Map(), repeats: new Map() };
    for (const [file, hash] of files) {
        const owner = REPEATS.test(file) ? undefined : ownerOf(classes, file);
        if (owner) {
            const mine = sorted.owned.get(owner.folder) ?? new Map<string, string>();
            mine.set(`${owner.role} ${owner.name}`, hash);
            sorted.owned.set(owner.folder, mine);
        } else (REPEATS.test(file) ? sorted.repeats : sorted.other).set(file, hash);
    }
    return sorted;
};

/** Which keys two maps do not share, or hold with another value. */
const compare = (
    before: ReadonlyMap<string, string>,
    after: ReadonlyMap<string, string>
): { key: string; change: 'added' | 'removed' | 'changed' }[] =>
    [...new Set([...before.keys(), ...after.keys()])]
        .toSorted()
        .filter((key) => before.get(key) !== after.get(key))
        .map((key) => {
            if (!before.has(key)) return { key, change: 'added' as const };
            return { key, change: after.has(key) ? ('changed' as const) : ('removed' as const) };
        });

/** Lines for the names only one of two lists has. */
const listLines = (word: string, before: string[], after: string[]): string[] => [
    ...before.filter((name) => !after.includes(name)).map((name) => `${word} removed: ${name}`),
    ...after.filter((name) => !before.includes(name)).map((name) => `${word} added: ${name}`)
];

/** Lines as a Markdown list. */
const bullets = (lines: string[]): string[] => lines.map((line) => `- ${line}`);

/** A list of folders in a message. */
const names = (folders: string[]): string => folders.join(', ') || 'none';

/**
 * Compares two states.
 *
 * @param before - the css-ui in the repo
 * @param after - the new one
 * @param componentNames - our component names by css-ui folder
 * @returns the Markdown, or `undefined` when nothing changed
 */
export const changeList = (
    before: CssUiState,
    after: CssUiState,
    componentNames: ReadonlyMap<string, string[]>
): string | undefined => {
    const old = sortFiles(before);
    const now = sortFiles(after);
    const noFiles: OwnedFiles = new Map();
    const changesOf = (folder: string) =>
        compare(old.owned.get(folder) ?? noFiles, now.owned.get(folder) ?? noFiles);
    const changed = (folder: string, role: Role): boolean =>
        changesOf(folder).some(({ key }) => key.startsWith(`${role} `));

    /** The lines of a component both states have. */
    const lines = (folder: string, was: FolderClasses, is: FolderClasses): string[] => {
        const cssChanged = changed(folder, 'css');
        const ancestors = cssChanged
            ? is.bases.filter((base) => changed(base, 'css') || changed(base, 'source'))
            : [];
        return [
            ...(was.level === is.level ? [] : [`level changed: ${was.level} → ${is.level}`]),
            ...(names(was.bases) === names(is.bases)
                ? []
                : [`ancestors changed: ${names(was.bases)} → ${names(is.bases)}`]),
            ...listLines('class', was.own, is.own),
            ...listLines('variable', was.variables, is.variables),
            ...(changed(folder, 'source') || (cssChanged && ancestors.length === 0)
                ? ['rules changed']
                : []),
            ...ancestors.map((base) => `ancestor changed: ${base}`),
            ...(changed(folder, 'page') ? ['page changed'] : []),
            ...changesOf(folder)
                .filter(({ key }) => key.startsWith('example '))
                .map(({ key, change }) => `example ${change}: ${key.slice('example '.length)}`)
        ];
    };

    const folders = [
        ...new Set([...Object.keys(before.classes), ...Object.keys(after.classes)])
    ].toSorted();
    const sections = folders.flatMap((folder) => {
        const was = Object.hasOwn(before.classes, folder) ? before.classes[folder] : undefined;
        const is = Object.hasOwn(after.classes, folder) ? after.classes[folder] : undefined;
        const found =
            was && is ? lines(folder, was, is) : [was ? 'component removed' : 'component added'];
        const level = (is ?? was)?.level ?? '';
        const ours = componentNames.get(folder)?.join(', ') ?? 'not built yet';
        return found.length > 0 ? [[`## ${folder} (${level}) · ${ours}`, ...bullets(found)]] : [];
    });

    let other = compare(old.other, now.other);
    // A built file that changed with nothing to explain it, such as a new minifier's output.
    if (sections.length === 0 && other.length === 0) other = compare(old.repeats, now.repeats);
    if (sections.length === 0 && other.length === 0) return undefined;

    const versions = [...new Set([before.version, after.version])].join(' → ');
    return [
        [
            `# css-ui ${versions} · ${before.snapshot} → ${after.snapshot}`,
            `${sections.length} of ${folders.length} components changed`
        ],
        ...sections,
        ...(other.length > 0
            ? [['## other', ...bullets(other.map(({ key, change }) => `file ${change}: ${key}`))]]
            : [])
    ]
        .map((section) => `${section.join('\n')}\n`)
        .join('\n');
};
