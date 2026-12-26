/**
 * The packed types import `vue` and our own files, nothing else: any other package may be missing in
 * the app, and TypeScript would then turn what it types into `any` without a word. That covers the
 * optional peer `vue-router` and Vue's own `@vue/…` packages, which a strict `node_modules` hides.
 *
 * Our own files include `dist/internal/…` by relative path: private to import, fine to point at.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { UNPACKED } from './unpacked';

/** Every type file of the tarball, relative to the package. */
const typeFiles = readdirSync(UNPACKED, { recursive: true, encoding: 'utf8' }).filter((file) =>
    file.endsWith('.d.ts')
);

/**
 * What a type file names: `from '…'`, `import('…')`, `declare module '…'` and `/// <reference>`.
 *
 * @param file - the file, relative to the package
 * @returns the names as written
 */
const namedModules = (file: string): string[] => {
    const source = readFileSync(path.join(UNPACKED, file), 'utf8');
    // https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API
    const info = ts.preProcessFile(source, true, true);
    return [...info.importedFiles, ...info.typeReferenceDirectives].map(({ fileName }) => fileName);
};

/**
 * Whether a relative name leads to a type file of the package.
 *
 * @param file - the file that names it
 * @param name - the relative name
 */
const isOurs = (file: string, name: string): boolean => {
    const target = path.join(UNPACKED, path.dirname(file), name);
    return (
        !path.relative(UNPACKED, target).startsWith('..') &&
        existsSync(target.replace(/(?:\.js)?$/, '.d.ts'))
    );
};

describe('the packed types', () => {
    it('are there', () => {
        expect(typeFiles).toContain(path.join('dist', 'index.d.ts'));
    });

    it.each(typeFiles)('%s names only vue and our own files', (file) => {
        const foreign = namedModules(file).filter(
            (name) => !/^vue(?:\/|$)/.test(name) && !(name.startsWith('.') && isOurs(file, name))
        );

        expect(foreign).toEqual([]);
    });
});
