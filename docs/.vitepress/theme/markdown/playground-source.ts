/**
 * @module
 * Takes the example file of a playground apart, so that the browser can write it again with other
 * values. It also refuses a file whose printed code would not be right.
 */
import ts from 'typescript';
import { parse } from 'vue/compiler-sfc';
import type { ApiComponent } from '../../../../scripts/docs/api/types.ts';
import { modelsOf, type NamedImport, type PlaygroundSource, refName } from '../playground/print.ts';

/** What stands for the values in an example file. */
const BINDING = 'v-bind="values"';

/** Reads `import { a, type B } from '…'`. */
const readImport = (statement: ts.ImportDeclaration, file: ts.SourceFile): NamedImport => {
    const { importClause, moduleSpecifier } = statement;
    const bindings = importClause?.namedBindings;
    if (!bindings || importClause.name || !ts.isNamedImports(bindings))
        throw new Error(`write named imports only, not \`${statement.getText(file)}\``);
    const isType = importClause.phaseModifier === ts.SyntaxKind.TypeKeyword;
    return {
        from: (moduleSpecifier as ts.StringLiteral).text,
        names: bindings.elements.map((element) =>
            isType ? `type ${element.getText(file)}` : element.getText(file)
        )
    };
};

/** The type of `values` in `defineProps<{ values: … }>()`; `undefined` for any other statement. */
const readPropsType = (statement: ts.Statement, file: ts.SourceFile): string | undefined => {
    if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression))
        return undefined;
    const { expression, typeArguments } = statement.expression;
    const shape = typeArguments?.at(0);
    if (expression.getText(file) !== 'defineProps' || !shape || !ts.isTypeLiteralNode(shape))
        return undefined;
    const [member, ...more] = shape.members;
    return more.length === 0 &&
        ts.isPropertySignature(member) &&
        member.name.getText(file) === 'values'
        ? member.type?.getText(file)
        : undefined;
};

/** The names a script declares at its top, imports included. */
const declaredNames = (statements: readonly ts.Statement[], imports: NamedImport[]): string[] => [
    ...imports.flatMap(({ names }) => names.map((name) => name.split(' ').at(-1)!)),
    ...statements.flatMap((statement) => {
        if (ts.isVariableStatement(statement))
            return statement.declarationList.declarations.flatMap(({ name }) =>
                ts.isIdentifier(name)
                    ? [name.text]
                    : name.elements.flatMap((element) =>
                          ts.isBindingElement(element) && ts.isIdentifier(element.name)
                              ? [element.name.text]
                              : []
                      )
            );
        return ts.isFunctionDeclaration(statement) && statement.name ? [statement.name.text] : [];
    })
];

/** One key of an object literal, by its name. */
const keyOf = (node: ts.Node | undefined, key: string): ts.Expression | undefined => {
    if (!node || !ts.isObjectLiteralExpression(node)) return undefined;
    const found = node.properties.find(
        (property): property is ts.PropertyAssignment =>
            ts.isPropertyAssignment(property) &&
            (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) &&
            property.name.text === key
    );
    return found?.initializer;
};

/**
 * The code of the functions among the samples of a component in a `controls` file: a built page has
 * them only minified.
 */
const readFunctions = (text: string, component: string): PlaygroundSource['functions'] => {
    const file = ts.createSourceFile('controls.ts', text, ts.ScriptTarget.Latest, true);
    const exported = file.statements.find((statement) => ts.isExportAssignment(statement));
    let value = exported?.expression;
    while (value && (ts.isSatisfiesExpression(value) || ts.isAsExpression(value)))
        value = value.expression;
    const samples = keyOf(keyOf(value, component), 'samples');
    if (!samples || !ts.isObjectLiteralExpression(samples)) return {};
    return Object.fromEntries(
        samples.properties
            .filter((property) => ts.isPropertyAssignment(property))
            .filter(({ initializer }) => ts.isObjectLiteralExpression(initializer))
            .map(({ name, initializer }) => [
                (name as ts.Identifier | ts.StringLiteral).text,
                Object.fromEntries(
                    (initializer as ts.ObjectLiteralExpression).properties
                        .filter((property) => ts.isPropertyAssignment(property))
                        .filter(
                            (sample) =>
                                ts.isArrowFunction(sample.initializer) ||
                                ts.isFunctionExpression(sample.initializer)
                        )
                        .map((sample) => [
                            (sample.name as ts.Identifier | ts.StringLiteral).text,
                            sample.initializer.getText(file).replaceAll(/\s*\n\s*/g, ' ')
                        ])
                )
            ])
    );
};

/**
 * Reads the example file of a playground.
 *
 * @param text - the file
 * @param component - the API of the component it shows
 * @param controls - the text of the `controls` file beside it
 * @throws {Error} when code printed from it would not be right
 */
export const readPlayground = (
    text: string,
    component: Pick<ApiComponent, 'name' | 'props' | 'events'>,
    controls = ''
): Omit<PlaygroundSource, 'styles' | 'types'> => {
    const { scriptSetup } = parse(text).descriptor;
    if (!scriptSetup) throw new Error('it has no <script setup lang="ts">');
    const file = ts.createSourceFile(
        'playground.ts',
        scriptSetup.content,
        ts.ScriptTarget.Latest,
        true
    );
    const imports = file.statements
        .filter((statement) => ts.isImportDeclaration(statement))
        .map((statement) => readImport(statement, file));
    const rest = file.statements.filter((statement) => !ts.isImportDeclaration(statement));
    const own = rest.filter((statement) => readPropsType(statement, file) === undefined);
    const propsType = rest
        .map((statement) => readPropsType(statement, file))
        .find((type) => type !== undefined);
    if (propsType === undefined)
        throw new Error(`it has no line defineProps<{ values: ${component.name}Props }>();`);

    const markup = text.slice(text.indexOf('</script>', scriptSetup.loc.end.offset) + 9);
    const sides = markup.split(BINDING);
    if (sides.length !== 2) throw new Error(`write ${BINDING} once, on the component it shows`);
    const [before, after] = sides;

    const declared = new Set(declaredNames(own, imports));
    const clash = modelsOf(component)
        .map(({ name }) => refName(name))
        .find((name) => declared.has(name));
    if (clash)
        throw new Error(
            `the name "${clash}" is needed for the v-model in the printed code: rename yours`
        );
    return {
        imports,
        propsType,
        script: own.map((statement) => statement.getFullText(file).trim()).join('\n'),
        before: before.trimEnd(),
        after,
        functions: readFunctions(controls, component.name)
    };
};
