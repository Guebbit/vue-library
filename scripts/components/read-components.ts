/**
 * @module
 * What `src/components` holds, read with the TypeScript parser and never by running it: the
 * generator must not need the JSX build. https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

/** One folder of `src/components`. */
export interface ComponentFolder {
    folder: string;
    /** The components it exports, sorted. */
    components: string[];
    /**
     * Itself, every component folder its files import, and those its options files name in `styles`,
     * followed to the end. Sorted, so a folder that builds on `card` or `button` comes after it.
     */
    styles: string[];
}

/** What one folder's own files say. */
interface Read {
    /** Every exported name, types included. */
    names: string[];
    components: string[];
    imports: string[];
}

/** An import path that brings a table, not a component. */
const TABLE_IMPORT = /\.options(?:\.ts)?$/;

/** Parses one file. */
const parse = (file: string): ts.SourceFile =>
    ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, false);

/** The exported names of an `index.ts`, and which of them are values. */
const readIndex = (file: string): { name: string; isValue: boolean }[] =>
    parse(file).statements.flatMap((statement) => {
        if (!ts.isExportDeclaration(statement))
            throw new Error(
                `${file}: write only \`export { … } from '…'\` and \`export type\` here`
            );
        const { exportClause, isTypeOnly } = statement;
        if (!exportClause || !ts.isNamedExports(exportClause))
            throw new Error(`${file}: \`export *\` is not allowed, name the exports`);
        return exportClause.elements.map((element) => ({
            name: element.name.text,
            isValue: !isTypeOnly && !element.isTypeOnly
        }));
    });

/** Whether an import or export statement still stands once the types are gone. */
const bringsValues = (statement: ts.ImportDeclaration | ts.ExportDeclaration): boolean => {
    if (ts.isExportDeclaration(statement)) {
        const { exportClause, isTypeOnly } = statement;
        if (isTypeOnly) return false;
        return !(
            exportClause &&
            ts.isNamedExports(exportClause) &&
            exportClause.elements.every((element) => element.isTypeOnly)
        );
    }
    const { importClause } = statement;
    if (!importClause) return true;
    if (importClause.phaseModifier === ts.SyntaxKind.TypeKeyword) return false;
    const { name, namedBindings } = importClause;
    return !(
        !name &&
        namedBindings &&
        ts.isNamedImports(namedBindings) &&
        namedBindings.elements.every((element) => element.isTypeOnly)
    );
};

/** The other component folders one file takes a value from. */
const importedFolders = (root: string, file: string): string[] =>
    parse(file).statements.flatMap((statement) => {
        if (!ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) return [];
        const { moduleSpecifier } = statement;
        if (!moduleSpecifier || !ts.isStringLiteral(moduleSpecifier)) return [];
        const { text } = moduleSpecifier;
        if (!text.startsWith('.') || TABLE_IMPORT.test(text) || !bringsValues(statement)) return [];
        const target = path.relative(root, path.resolve(path.dirname(file), text));
        const [folder] = target.split(path.sep);
        return folder === '..' || folder === path.basename(path.dirname(file)) ? [] : [folder];
    });

/**
 * The css-ui folders an options file names for a class it writes that is not its own folder's:
 * `export const styles = ['highlight-border'] as const;`
 */
const namedStyles = (file: string, cssUiFolders: ReadonlySet<string>): string[] =>
    parse(file)
        .statements.filter((statement) => ts.isVariableStatement(statement))
        .flatMap(({ declarationList }) => [...declarationList.declarations])
        .filter(({ name }) => ts.isIdentifier(name) && name.text === 'styles')
        .flatMap(({ initializer }) => {
            const list =
                initializer && ts.isAsExpression(initializer)
                    ? initializer.expression
                    : initializer;
            if (!list || !ts.isArrayLiteralExpression(list))
                throw new Error(`${file}: write \`styles\` as a list of texts`);
            return list.elements.map((element) => {
                const name = ts.isStringLiteral(element) ? element.text : '';
                if (!cssUiFolders.has(name))
                    throw new Error(
                        `${file}: \`styles\` names "${name}", which is not a css-ui folder`
                    );
                return name;
            });
        });

/** Reads one folder, and refuses one that breaks the layout every folder has. */
const readFolder = (root: string, folder: string, cssUiFolders: ReadonlySet<string>): Read => {
    const at = path.join(root, folder);
    const index = path.join(at, 'index.ts');
    if (!existsSync(index)) throw new Error(`${at} has no index.ts`);

    const exported = readIndex(index);
    const components = exported
        .filter(({ name, isValue }) => isValue && name.startsWith('Ui'))
        .map(({ name }) => name)
        .toSorted();
    if (components.length === 0)
        throw new Error(`${index} exports no component: no value named Ui…`);
    for (const name of components)
        if (!existsSync(path.join(at, `${name}.options.ts`)))
            throw new Error(`${at} exports ${name} but has no ${name}.options.ts`);

    const files = readdirSync(at).filter((file) => /\.tsx?$/.test(file));
    return {
        names: exported.map(({ name }) => name),
        components,
        imports: [
            ...files.flatMap((file) => importedFolders(root, path.join(at, file))),
            ...files
                .filter((file) => file.endsWith('.options.ts'))
                .flatMap((file) => namedStyles(path.join(at, file), cssUiFolders))
        ]
    };
};

/** A folder and everything it leads to. */
const follow = (folders: Map<string, Read>, start: string): string[] => {
    const reached = new Set<string>();
    const visit = (folder: string): void => {
        if (reached.has(folder)) return;
        reached.add(folder);
        for (const next of folders.get(folder)?.imports ?? []) visit(next);
    };
    visit(start);
    return [...reached].toSorted();
};

/**
 * Reads every component folder.
 *
 * @param root - `src/components`; a missing one has no component
 * @param cssUiFolders - the folder names css-ui has
 * @returns the folders, sorted by name
 */
export const readComponents = (
    root: string,
    cssUiFolders: ReadonlySet<string>
): ComponentFolder[] => {
    const names = existsSync(root)
        ? readdirSync(root, { withFileTypes: true })
              .filter((entry) => entry.isDirectory())
              .map(({ name }) => name)
              .toSorted()
        : [];
    const folders = new Map<string, Read>();
    const owners = new Map<string, string>();
    for (const folder of names) {
        if (!cssUiFolders.has(folder))
            throw new Error(`${path.join(root, folder)} is not a css-ui folder`);
        const read = readFolder(root, folder, cssUiFolders);
        for (const name of read.names) {
            const other = owners.get(name);
            if (other) throw new Error(`${other} and ${folder} both export ${name}`);
            owners.set(name, folder);
        }
        folders.set(folder, read);
    }
    return [...folders].map(([folder, { components }]) => ({
        folder,
        components,
        styles: follow(folders, folder)
    }));
};
