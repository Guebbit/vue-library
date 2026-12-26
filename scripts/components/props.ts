#!/usr/bin/env tsx
/**
 * `npm run gen:props`: writes the public `Ui…Props` as flat interfaces, `src/generated/props.ts`,
 * and the type test that holds them. With `--check` (`npm run check:props`) it writes nothing and
 * exits 1 when one is out of date.
 *
 * Why: Vue's compiler reads the type of `defineProps<UiButtonProps>()` itself, without TypeScript,
 * and cannot work out `Omit<InstanceType<typeof UiButtonRaw>['$props'], …>`, which is what a
 * component's own props type is. https://vuejs.org/guide/typescript/composition-api.html#syntax-limitations
 *
 * The types come from the compiler; order, words and comments from `docs/generated/api`, so this
 * runs after `gen:api`. `npm run gen` then reads the API once more: the cast of a new generic
 * component names an interface that is written only here.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { componentMap } from '../../src/generated/component-map';
import type { ApiComponent, ApiFile } from '../docs/api/types';
import { commentOf, componentOptions, valueOf } from '../docs/api/declarations';
import { finish, type GeneratedFiles, objectKey } from '../generated-files';

/** Where the interfaces go. */
const PROPS_FILE = 'src/generated/props.ts';

/** Where their test goes. */
const TEST_FILE = 'tests/types/generated/props.test-d.ts';

const HEADER = '// Written by `npm run gen:props`. Do not edit.';

const TYPE_FLAGS: ts.TypeFormatFlags =
    ts.TypeFormatFlags.NoTruncation |
    ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope |
    ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType;

/** One line of an interface. */
interface Line {
    name: string;
    isOptional: boolean;
    type: string;
    comment: string;
}

/** A name in a type's text that is no text in quotes, no key, and no part of another word. */
const NAMES = /(?<![\w.'-])[A-Z]\w*\b(?!'?\??:)/g;

/** A comment above a line. */
const commentLines = (comment: string, indent: string): string[] =>
    comment ? [`${indent}/** ${comment.replaceAll('*/', '*\\/')} */`] : [];

const printLines = (lines: Line[], indent: string, before = ''): string[] =>
    lines.flatMap(({ name, isOptional, type, comment }) => [
        ...commentLines(comment, indent),
        `${indent}${before}${objectKey(name)}${isOptional ? '?' : ''}: ${type};`
    ]);

/** The keys of a component's `props`, each with its declaration, those of a spread included. */
const declaredProps = (
    file: ts.SourceFile,
    name: string,
    checker: ts.TypeChecker
): Map<string, ts.Declaration> => {
    const props = valueOf(componentOptions(file, `${name}Raw`), 'props');
    return new Map(
        props
            ? checker
                  .getTypeAtLocation(props)
                  .getProperties()
                  .flatMap((symbol) =>
                      symbol.valueDeclaration ? [[symbol.name, symbol.valueDeclaration]] : []
                  )
            : []
    );
};

/** The name in `type: … as PropType<Color>`; `undefined` for anything longer. */
const namedPropType = (declaration: ts.Declaration | undefined): string | undefined => {
    if (!declaration || !ts.isPropertyAssignment(declaration)) return undefined;
    const { initializer } = declaration;
    if (!ts.isObjectLiteralExpression(initializer)) return undefined;
    const type = initializer.properties.find(
        (property) => ts.isPropertyAssignment(property) && property.name.getText() === 'type'
    );
    const written = type && ts.isPropertyAssignment(type) && type.initializer;
    if (!written || !ts.isAsExpression(written) || !ts.isTypeReferenceNode(written.type))
        return undefined;
    const argument = written.type.typeArguments?.at(0);
    return argument && ts.isTypeReferenceNode(argument) && !argument.typeArguments
        ? argument.typeName.getText()
        : undefined;
};

/** The module `vue`, as a file of ours imports it. */
const vueModule = (program: ts.Program, checker: ts.TypeChecker, file: string): ts.Symbol =>
    program
        .getSourceFile(file)!
        .statements.filter((statement) => ts.isImportDeclaration(statement))
        .map(({ moduleSpecifier }) => moduleSpecifier)
        .filter((specifier) => ts.isStringLiteral(specifier) && specifier.text === 'vue')
        .map((specifier) => checker.getSymbolAtLocation(specifier)!)[0];

/** A union of words in the order the tables print them. */
const sortWords = (text: string, values: readonly unknown[] | undefined): string => {
    const words = text.split(' | ');
    if (!values || words.some((word) => !/^'[^']*'$|^\d+$/.test(word))) return text;
    const position = (word: string): number =>
        values
            .map((value) => (typeof value === 'string' ? `'${value}'` : String(value)))
            .indexOf(word);
    return words.toSorted((a, b) => position(a) - position(b)).join(' | ');
};

/** Two lines with the same key say the same. */
const keyOf = ({ name, isOptional, type }: Line): string =>
    `${name}${isOptional ? '?' : ''}${type}`;

/** Writes every `Ui…Props`. */
const createWriter = (root: string) => {
    const configFile = path.join(root, 'tsconfig.src.json');
    const read = ts.readConfigFile(configFile, (file) => ts.sys.readFile(file));
    const { fileNames, options, errors } = ts.parseJsonConfigFileContent(read.config, ts.sys, root);
    const problems = [...(read.error ? [read.error] : []), ...errors];
    // With the default options the props would come out looser, and nobody would be told.
    if (problems.length > 0)
        throw new Error(
            `${configFile}: ${problems.map(({ messageText }) => ts.flattenDiagnosticMessageText(messageText, ' ')).join('; ')}`
        );
    const program = ts.createProgram(fileNames, { ...options, noEmit: true });
    const checker = program.getTypeChecker();

    /** What the root entry exports: a type of a prop has to be there, or no app could name it. */
    const entry = program.getSourceFile(path.join(root, 'src/index.ts'))!;
    const entryNames = new Set(
        checker.getExportsOfModule(checker.getSymbolAtLocation(entry)!).map(({ name }) => name)
    );

    /** What Vue exports, */
    const vue = new Set(
        checker
            .getExportsOfModule(
                vueModule(program, checker, path.join(root, 'src/internal/component-types.ts'))
            )
            .map(({ name }) => name)
    );

    /** What is imported, by the module it comes from. */
    const imports = new Map<string, Set<string>>();

    /** Names no import can bring. */
    const unknown = new Set<string>();

    /** Notes the import of each name of a type. */
    const importNames = (type: string, folder: string, own: ReadonlySet<string>): void => {
        const inferred = new Set([...type.matchAll(/\binfer (\w+)/g)].map(([, name]) => name));
        for (const [name] of type.replaceAll(/'[^']*'/g, "''").matchAll(NAMES)) {
            // One of these interfaces needs no import.
            if (own.has(name) || inferred.has(name) || /^Ui\w+Props$/.test(name)) continue;
            const from = entryNames.has(name) ? '../index' : vue.has(name) ? 'vue' : undefined;
            if (from) imports.set(from, (imports.get(from) ?? new Set()).add(name));
            else if (!globals.has(name)) unknown.add(`${name} (${folder})`);
        }
    };

    const globals = new Set(
        checker.getSymbolsInScope(entry, ts.SymbolFlags.Type).map(({ name }) => name)
    );
    const textOf = (type: ts.Type): string => checker.typeToString(type, undefined, TYPE_FLAGS);

    /** Without the `undefined` that the question mark says already. */
    const textOfProp = (type: ts.Type, isOptional: boolean): string => {
        const text = textOf(type);
        return isOptional ? text.replace(/ \| undefined$/, '') : text;
    };

    const writeComponent = (
        api: ApiComponent,
        folder: string
    ): { text: string } & Omit<Row, 'name' | 'folder'> => {
        const { name } = api;
        const file = program.getSourceFile(
            path.join(root, 'src/components', folder, `${name}.tsx`)
        )!;
        const own = checker.getExportsOfModule(checker.getSymbolAtLocation(file)!);
        // A generic component calls its type `Ui…OwnProps`: its cast names the interface written here.
        const symbol = [`${name}OwnProps`, `${name}Props`]
            .map((one) => own.find((candidate) => candidate.name === one))
            .find((one) => one !== undefined);
        if (!symbol) throw new Error(`${file.fileName} exports no type ${name}Props`);
        const declaration = symbol.declarations![0] as ts.TypeAliasDeclaration;
        const written = declaration.typeParameters ?? ts.factory.createNodeArray();
        const parameters =
            written.length > 0 ? `<${written.map((one) => one.getText()).join(', ')}>` : '';
        const names = written.map((one) => one.name.text);
        const items = new Set(names);
        importNames(parameters, folder, items);
        const declared = declaredProps(file, name, checker);

        const commentFor = (key: string): string => {
            const event = /^on[A-Z]/.test(key) && key.slice(2, 3).toLowerCase() + key.slice(3);
            const from = event ? api.events : api.props;
            return from.find((entry) => entry.name === (event || key))?.description ?? '';
        };

        const varsText = (type: ts.Type): string => {
            const lines = checker
                .getNonNullableType(type)
                .getProperties()
                .map((variable) => ({
                    name: variable.name,
                    isOptional: true,
                    type: textOfProp(checker.getTypeOfSymbol(variable), true),
                    comment:
                        api.variables.find((one) => one.name === variable.name)?.description ?? ''
                }));
            return ['{', ...printLines(lines, '        ', 'readonly '), '    }'].join('\n');
        };

        const lineOf = (prop: ts.Symbol): Line => {
            const isOptional = Boolean(prop.flags & ts.SymbolFlags.Optional);
            const type = checker.getTypeOfSymbol(prop);
            const entry = api.props.find((one) => one.name === prop.name);
            const word = namedPropType(declared.get(prop.name));
            const evaluated = textOfProp(type, isOptional);
            // `To` is worked out from the app's own router: only its name may be written.
            const text =
                prop.name === 'vars'
                    ? varsText(type)
                    : word === 'To'
                      ? word
                      : sortWords(evaluated, entry?.values);
            importNames(text.replaceAll(/\/\*\*.*?\*\//g, ''), folder, items);
            return { name: prop.name, isOptional, type: text, comment: commentFor(prop.name) };
        };

        const order = api.props.map((one) => one.name);
        const position = (key: string): number =>
            order.includes(key) ? order.indexOf(key) : order.length;
        const linesOf = (type: ts.Type): Line[] =>
            checker
                .getPropertiesOfType(type)
                .map((prop) => lineOf(prop))
                .toSorted((a, b) => position(a.name) - position(b.name));

        const declaredType = checker.getDeclaredTypeOfSymbol(symbol);
        const about = commentLines(
            commentOf(symbol, checker) || `What \`${name}\` takes.`,
            ''
        ).join('\n');
        if (!declaredType.isUnion())
            return {
                parameters: names.join(', '),
                declared: parameters,
                own: symbol.name,
                text: [
                    about,
                    `export interface ${name}Props${parameters} {`,
                    ...printLines(linesOf(declaredType), '    '),
                    '}'
                ].join('\n')
            };

        // A rule across props: what all branches have alike in an interface, the rest in each branch.
        const branches = declaredType.types.map((type) => linesOf(type));
        const isShared = (line: Line): boolean =>
            branches.every((lines) => lines.some((other) => keyOf(other) === keyOf(line)));
        const shared = branches[0].filter((line) => isShared(line));
        const base = `${name}SharedProps`;
        const isUsedInBase = names.filter((one) =>
            shared.some(({ type }) => new RegExp(String.raw`\b${one}\b`).test(type))
        );
        if (isUsedInBase.length > 0)
            throw new Error(
                `${name}: a shared prop has the type of an item, which is not written yet`
            );
        return {
            parameters: names.join(', '),
            declared: parameters,
            own: symbol.name,
            text: [
                `/** The props of \`${name}\` that follow no rule. */`,
                `export interface ${base} {`,
                ...printLines(shared, '    '),
                '}',
                about,
                `export type ${name}Props${parameters} = ${base} & (`,
                ...branches.flatMap((lines) => [
                    '    | {',
                    ...printLines(
                        lines.filter((line) => !isShared(line)),
                        '          '
                    ),
                    '      }'
                ]),
                ');'
            ].join('\n')
        };
    };

    return { writeComponent, imports, unknown };
};

/** One component, as the test needs it. */
interface Row {
    name: string;
    folder: string;
    /** `<T extends ChoiceValue = ChoiceValue>`, or `''`. */
    declared: string;
    /** `T`, or `''`. */
    parameters: string;
    /** The name of the component's own type. */
    own: string;
}

/** The type test: the interfaces are the components' own props, and `h()` takes them. */
const testFile = (rows: Row[]): string => {
    const generic = rows.filter(({ parameters }) => parameters !== '');
    const own = new Set(generic.flatMap(({ parameters }) => parameters.split(', ')));
    const needed = [
        ...new Set(generic.flatMap(({ declared }) => declared.match(NAMES) ?? []))
    ].filter((name) => !own.has(name) && !/^Ui\w+Props$/.test(name));
    return `${[
        HEADER,
        '/**',
        ' * The written-out props of every component are those of the component itself, both ways and key by',
        ' * key, and `h()` takes a whole object of them.',
        ' */',
        "import { h } from 'vue';",
        ...rows.map(
            ({ name, folder, own }) =>
                `import type { ${own} as Own${name} } from '../../../src/components/${folder}/${name}';`
        ),
        ...(needed.length > 0
            ? [`import type { ${needed.toSorted().join(', ')} } from '@guebbit/vue-ui';`]
            : []),
        'import {',
        ...rows.map(({ name }) => `    ${name},\n    type ${name}Props,`),
        "} from '@guebbit/vue-ui';",
        '',
        '/** The keys of every branch of a union. */',
        'type Keys<T> = T extends unknown ? keyof T : never;',
        '',
        '/** `true` for two types that take the same objects and name the same keys. */',
        'type Same<A, B> = [A, B, Keys<A>, Keys<B>] extends [B, A, Keys<B>, Keys<A>] ? true : false;',
        '',
        'export const same: { [Name in keyof Pairs]: Same<Pairs[Name][0], Pairs[Name][1]> } = {',
        ...rows.map(({ name }) => `    ${name}: true,`),
        '};',
        '',
        '/** The own type, and the written-out one. */',
        'interface Pairs {',
        ...rows.map(({ name }) => `    ${name}: [Own${name}, ${name}Props];`),
        '}',
        '',
        '/** The same while the type of an item is still open. */',
        ...generic.map(
            ({ name, declared, parameters }) =>
                `export const open${name} = ${declared.replace(/>$/, ',>')}(own: Own${name}<${parameters}>, flat: ${name}Props<${parameters}>): [${name}Props<${parameters}>, Own${name}<${parameters}>] => [own, flat];`
        ),
        '',
        'export const drawn = (props: { [Name in keyof Pairs]: Pairs[Name][1] }) => [',
        ...rows.map(({ name }) => `    h(${name}, props.${name}),`),
        '];'
    ].join('\n')}\n`;
};

/**
 * Both files.
 *
 * @param root - the repo root
 */
export const propsFiles = (root: string): GeneratedFiles => {
    const { writeComponent, imports, unknown } = createWriter(root);
    const rows = Object.entries(componentMap).map(([name, { folder }]) => {
        const api = JSON.parse(
            readFileSync(path.join(root, `docs/generated/api/${folder}.json`), 'utf8')
        ) as ApiFile;
        const component = api.components.find((one) => one.name === name);
        if (!component) throw new Error(`${folder}.json has no ${name}: run npm run gen:api`);
        return { name, folder, ...writeComponent(component, folder) };
    });
    if (unknown.size > 0)
        throw new Error(
            `these types of props are private, export each from the index.ts of its folder, or from src/index.ts: ${[...unknown].join(', ')}`
        );
    return {
        [PROPS_FILE]: `${[
            HEADER,
            '/**',
            ' * @module',
            " * The props of every component, written out so that Vue's compiler can read them in",
            ' * `defineProps<UiButtonProps>()`. They are the same as those of the component itself.',
            ' */',
            ...[...imports]
                .toSorted(([a], [b]) => (a < b ? -1 : 1))
                .map(
                    ([from, names]) =>
                        `import type { ${[...names].toSorted().join(', ')} } from '${from}';`
                ),
            ...rows.map(({ text }) => `\n${text}`)
        ].join('\n')}\n`,
        [TEST_FILE]: testFile(rows)
    };
};

// Runs only as the entry point: a test imports the function above.
if (process.argv[1] === import.meta.filename) {
    const repo = path.resolve(import.meta.dirname, '../..');
    const files = propsFiles(repo);
    finish(repo, files);
}
