/**
 * @module
 * css-ui as a packed package: making the tarball in a copy, unpacking one, and checking that it
 * holds what it promises.
 */
import { globSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { run } from './run';

/** The parts of css-ui's `package.json` read here. */
export interface CssUiManifest {
    name: string;
    version: string;
    exports: Record<string, string | Record<string, string>>;
}

/**
 * Reads a `package.json`.
 *
 * @param folder - the package's folder
 */
export const readManifest = (folder: string): CssUiManifest =>
    JSON.parse(readFileSync(path.join(folder, 'package.json'), 'utf8')) as CssUiManifest;

/**
 * Unpacks a tarball. Everything in an npm tarball lies under `package/`.
 *
 * @param tarball - the file
 * @param folder - where to; made if missing
 * @param signal - stops it
 */
export const unpack = async (
    tarball: string,
    folder: string,
    signal?: AbortSignal
): Promise<void> => {
    mkdirSync(folder, { recursive: true });
    await run('tar', ['-xzf', tarball, '-C', folder, '--strip-components=1'], {
        cwd: folder,
        signal
    });
};

/**
 * Installs css-ui's own tools in the copy and packs it. `prepack` builds, so no old `dist` is packed.
 *
 * @param copy - the copy of css-ui
 * @param output - an empty folder for the tarball
 * @param signal - stops it
 * @returns the path of the tarball
 */
export const packCopy = async (
    copy: string,
    output: string,
    signal?: AbortSignal
): Promise<string> => {
    mkdirSync(output, { recursive: true });
    await run('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: copy, signal });
    await run('npm', ['pack', '--pack-destination', output], { cwd: copy, signal });
    const [tarball] = readdirSync(output);
    return path.join(output, tarball);
};

/**
 * The files the package's `exports` promise and the package does not hold. A build that no longer
 * finds one of its sources would otherwise leave a silent hole.
 *
 * @param folder - the unpacked package
 */
export const missingTargets = (folder: string): string[] =>
    Object.values(readManifest(folder).exports)
        .flatMap((target) => (typeof target === 'string' ? [target] : Object.values(target)))
        .filter((target) => globSync(target, { cwd: folder }).length === 0);
