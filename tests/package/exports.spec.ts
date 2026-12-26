/**
 * The entries of the packed library: each one exists and loads in plain Node, without a bundler,
 * a stylesheet loader or a DOM; everything else in the package is out of reach.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { componentMap } from '../../src/generated/component-map';
import { PACKAGE_NAME, packedEntries, UNPACKED } from './unpacked';

/**
 * Runs a module in plain Node, from this folder, as an app next to the installed package would.
 *
 * @param code - the module's source
 * @returns the exit status and both outputs
 */
const inNode = (code: string) =>
    spawnSync(process.execPath, ['--input-type=module', '--eval', code], {
        cwd: import.meta.dirname,
        encoding: 'utf8'
    });

/** Every entry of the tarball. */
const entries = packedEntries();

describe('the packed library', () => {
    it('is what the specs load, not the dist of this repo', () => {
        const { stdout, stderr } = inNode(
            `process.stdout.write(import.meta.resolve('${PACKAGE_NAME}'))`
        );

        expect(stderr).toBe('');
        expect(stdout.startsWith(pathToFileURL(UNPACKED).href)).toBe(true);
    });

    it('has the root entry', () => {
        expect(entries.map(({ specifier }) => specifier)).toContain(PACKAGE_NAME);
    });

    it.each(entries)('$specifier has every file it promises', ({ targets }) => {
        const missing = targets.filter((target) => !existsSync(path.join(UNPACKED, target)));

        expect(targets).not.toHaveLength(0);
        expect(missing).toEqual([]);
    });

    it.each(entries)('$specifier loads in plain Node', ({ specifier }) => {
        const options = specifier.endsWith('.json') ? ", { with: { type: 'json' } }" : '';
        const { status, stderr } = inNode(`await import('${specifier}'${options})`);

        expect(stderr).toBe('');
        expect(status).toBe(0);
    });

    it('brings nothing of Storybook or of the docs to an app', () => {
        const files = globSync('**/*.{js,ts,json,css}', { cwd: UNPACKED });
        const named = files.filter((file) =>
            /storybook|vitepress/i.test(
                `${file}\n${readFileSync(path.join(UNPACKED, file), 'utf8')}`
            )
        );

        expect(files.length).toBeGreaterThan(100);
        // Its `package.json` alone, among the packages of this repository's own work.
        expect(named).toEqual(['package.json']);
    });

    it('needs no package but vue, css-ui and the router', () => {
        const { dependencies, peerDependencies } = JSON.parse(
            readFileSync(path.join(UNPACKED, 'package.json'), 'utf8')
        ) as Record<string, Record<string, string> | undefined>;

        expect(dependencies ?? {}).toEqual({});
        expect(Object.keys(peerDependencies ?? {}).toSorted()).toEqual([
            '@guebbit/css-ui',
            'vue',
            'vue-router'
        ]);
    });

    it('exports the components of the component map from the root, and no other', () => {
        const { stdout, stderr } = inNode(
            `process.stdout.write(JSON.stringify(Object.keys(await import('${PACKAGE_NAME}'))))`
        );
        const names = (JSON.parse(stdout) as string[]).filter((name) => name.startsWith('Ui'));

        expect(stderr).toBe('');
        expect(names.toSorted()).toEqual(Object.keys(componentMap).toSorted());
    });

    it.each(['internal/warn', 'internal/warn.js', 'dist/index.js', 'dist/internal/warn.js', 'src'])(
        'refuses the private path %s',
        (privatePath) => {
            const { status, stderr } = inNode(`await import('${PACKAGE_NAME}/${privatePath}')`);

            expect(status).not.toBe(0);
            expect(stderr).toContain('ERR_PACKAGE_PATH_NOT_EXPORTED');
        }
    );
});
