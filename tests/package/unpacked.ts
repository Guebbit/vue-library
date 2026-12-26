/**
 * Where the unpacked library lies, and what its `package.json` promises. Shared by the package specs.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

/** The repo root. */
export const ROOT = path.resolve(import.meta.dirname, '..', '..');

/** The import name of the library. */
export const PACKAGE_NAME = '@guebbit/vue-ui';

/** The unpacked tarball, where Node finds an installed package from this folder. */
export const UNPACKED = path.join(import.meta.dirname, 'node_modules', PACKAGE_NAME);

/** One key of `exports`, with the files it promises. */
export interface Entry {
    /** What an app imports: `@guebbit/vue-ui/button`. */
    specifier: string;
    /** The promised files, relative to the package: types, script, or a plain file. */
    targets: string[];
}

/**
 * The entries of the packed `package.json`, so a new component is covered without an edit here.
 *
 * @returns one entry per key of `exports`
 */
export const packedEntries = (): Entry[] => {
    const { exports } = JSON.parse(readFileSync(path.join(UNPACKED, 'package.json'), 'utf8')) as {
        exports: Record<string, string | Record<string, string>>;
    };
    return Object.entries(exports).map(([key, target]) => ({
        specifier: path.posix.join(PACKAGE_NAME, key),
        targets: typeof target === 'string' ? [target] : Object.values(target)
    }));
};
