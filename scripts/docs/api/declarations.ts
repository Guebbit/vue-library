/**
 * @module
 * What `vue-component-meta` does not tell, read from the source with the TypeScript compiler: the
 * comments of events and variables, and the order things are written in.
 * https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API
 */
import ts from 'typescript';

/** One key of an object: its name and the text of its comment, `''` when it has none. */
export interface Member {
    name: string;
    comment: string;
    /** From a `@docType` in the comment. */
    docType?: string;
}

/** One paragraph, and a link to a name as that name. */
const tidy = (text: string): string =>
    text
        .replaceAll(/\{@link(?:code|plain)?\s+([^\s}|]+)(?:[\s|][^}]*)?\}/g, '`$1`')
        .replaceAll(/\s+/g, ' ')
        .trim();

/**
 * The comment above a declaration, as one paragraph.
 *
 * @param symbol - what is declared
 * @param checker - of its program
 */
export const commentOf = (symbol: ts.Symbol | undefined, checker: ts.TypeChecker): string =>
    symbol ? tidy(ts.displayPartsToString(symbol.getDocumentationComment(checker))) : '';

/**
 * The comment above a declaration with its paragraphs and its lists, as Markdown: for a place that
 * is no cell of a table.
 *
 * @param symbol - what is declared
 * @param checker - of its program
 */
export const longCommentOf = (symbol: ts.Symbol | undefined, checker: ts.TypeChecker): string =>
    ts
        .displayPartsToString(symbol?.getDocumentationComment(checker))
        .split(/\n\s*\n/)
        .map((paragraph) =>
            paragraph
                .split(/\n(?=\s*- )/)
                .map((line) => tidy(line))
                .join('\n')
        )
        .join('\n\n');

/** A key as a member. */
const memberOf = (symbol: ts.Symbol, checker: ts.TypeChecker): Member => {
    const tag = symbol.getJsDocTags(checker).find(({ name }) => name === 'docType');
    return {
        name: symbol.name,
        comment: commentOf(symbol, checker),
        ...(tag && { docType: tidy(ts.displayPartsToString(tag.text)) })
    };
};

/** Takes `as const`, `satisfies …` and brackets off. */
const unwrap = (expression: ts.Expression): ts.Expression =>
    ts.isAsExpression(expression) ||
    ts.isSatisfiesExpression(expression) ||
    ts.isParenthesizedExpression(expression)
        ? unwrap(expression.expression)
        : expression;

/** The keys of any object, by its type: declarations are found through a spread or a rest too. */
const membersOfType = (expression: ts.Expression, checker: ts.TypeChecker): Member[] =>
    checker
        .getTypeAtLocation(expression)
        .getProperties()
        .map((symbol) => memberOf(symbol, checker));

/**
 * The keys of an object as written, those of a spread at its place. A key written again keeps the
 * earlier comment, unless it has one of its own.
 *
 * @param expression - the object
 * @param checker - of its program
 */
export const membersOf = (expression: ts.Expression, checker: ts.TypeChecker): Member[] => {
    const object = unwrap(expression);
    if (!ts.isObjectLiteralExpression(object)) return membersOfType(object, checker);
    const found = new Map<string, Member>();
    for (const property of object.properties) {
        const members = ts.isSpreadAssignment(property)
            ? membersOf(property.expression, checker)
            : [property.name]
                  .map((name) => checker.getSymbolAtLocation(name))
                  .filter((symbol) => symbol !== undefined)
                  .map((symbol) => memberOf(symbol, checker));
        for (const member of members)
            found.set(member.name, member.comment ? member : (found.get(member.name) ?? member));
    }
    return [...found.values()];
};

/**
 * The value of an exported constant.
 *
 * @param file - where it is
 * @param name - its name
 */
export const constantOf = (file: ts.SourceFile, name: string): ts.Expression | undefined =>
    file.statements
        .filter((statement) => ts.isVariableStatement(statement))
        .flatMap(({ declarationList }) => [...declarationList.declarations])
        .find((declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === name)
        ?.initializer;

/**
 * One key of an object written in place; `undefined` when the object or the key is not there.
 *
 * @param expression - the object
 * @param key - the key
 */
export const valueOf = (
    expression: ts.Expression | undefined,
    key: string
): ts.Expression | undefined => {
    const object = expression && unwrap(expression);
    if (!object || !ts.isObjectLiteralExpression(object)) return undefined;
    for (const property of object.properties) {
        if (!property.name || !ts.isIdentifier(property.name) || property.name.text !== key)
            continue;
        if (ts.isPropertyAssignment(property)) return unwrap(property.initializer);
        if (ts.isShorthandPropertyAssignment(property)) return property.name;
    }
    return undefined;
};

/**
 * What a component gives to `defineComponent`.
 *
 * @param file - its `.tsx` file
 * @param name - the name before the cast, `UiButtonRaw`
 */
export const componentOptions = (file: ts.SourceFile, name: string): ts.Expression | undefined => {
    const value = constantOf(file, name);
    const call = value && unwrap(value);
    return call && ts.isCallExpression(call) ? call.arguments.at(0) : undefined;
};

/**
 * Whether `Ui<Name>Props` takes an item type: then the component's own types are the ones after the
 * cast.
 *
 * @param file - the component's file
 * @param name - of the props type
 */
export const isGenericType = (file: ts.SourceFile, name: string): boolean =>
    file.statements.some(
        (statement) =>
            (ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) &&
            statement.name.text === name &&
            (statement.typeParameters?.length ?? 0) > 0
    );

/**
 * The keys of an interface, in the order written.
 *
 * @param file - where it is
 * @param name - its name
 */
export const interfaceKeys = (file: ts.SourceFile | undefined, name: string): string[] =>
    [...(file?.statements ?? [])]
        .filter((statement) => ts.isInterfaceDeclaration(statement))
        .filter((statement) => statement.name.text === name)
        .flatMap(({ members }) => members.map((member) => member.name?.getText(file) ?? ''));
