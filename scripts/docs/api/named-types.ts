/**
 * @module
 * The types the tables name, `ImageSource`, with their fields: a reader cannot open the source from
 * a name in a cell.
 */
import path from 'node:path';
import ts from 'typescript';
import { commentOf, longCommentOf } from './declarations.ts';
import { cleanType } from './kinds.ts';
import type { ApiType } from './types.ts';

/** A declaration that gives a type its name. */
type Named = ts.InterfaceDeclaration | ts.TypeAliasDeclaration;

/** Names of types in a text, words in quotes left out. */
const namesIn = (text: string): string[] =>
    text.replaceAll(/'[^']*'/g, '').match(/(?<![\w.])[A-Z]\w*/g) ?? [];

/** The declarations of our own source, by name. One with a type argument has no one shape. */
const declarationsOf = (program: ts.Program, root: string): Map<string, Named> =>
    new Map(
        program
            .getSourceFiles()
            .filter(({ fileName }) => fileName.startsWith(path.join(root, 'src')))
            .flatMap(({ statements }) => [...statements])
            .filter(
                (statement): statement is Named =>
                    ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)
            )
            .filter(({ typeParameters }) => typeParameters === undefined)
            .map((declaration) => [declaration.name.text, declaration])
    );

/** Reads the types behind some names. */
export const createTypeReader = (program: ts.Program, root: string) => {
    const checker = program.getTypeChecker();
    const declarations = declarationsOf(program, root);

    /** What an alias stands for. */
    const meaningOf = (alias: ts.TypeAliasDeclaration): string =>
        cleanType(
            checker.typeToString(
                checker.getTypeAtLocation(alias),
                undefined,
                ts.TypeFormatFlags.InTypeAlias | ts.TypeFormatFlags.NoTruncation
            )
        );

    /** The type of a field as written, but for a name that only stands for words: those are said. */
    const fieldType = (text: string): string =>
        cleanType(text.replaceAll(/\s+/g, ' ')).replaceAll(/(?<![\w.'])[A-Z]\w*/g, (name) => {
            const found = declarations.get(name);
            const meaning = found && ts.isTypeAliasDeclaration(found) ? meaningOf(found) : name;
            return namesIn(meaning).length === 0 ? meaning : name;
        });

    /** One type. */
    const read = (name: string, declaration: Named): ApiType => {
        const symbol = checker.getSymbolAtLocation(declaration.name);
        const description = longCommentOf(symbol, checker);
        if (ts.isTypeAliasDeclaration(declaration))
            return { name, type: meaningOf(declaration), fields: [], description };
        const file = declaration.getSourceFile();
        const bases = (declaration.heritageClauses ?? []).flatMap(({ types }) =>
            types.map((base) => base.getText(file))
        );
        return {
            name,
            ...(bases.length > 0 && { extends: bases.join(', ') }),
            fields: declaration.members
                .filter((member) => ts.isPropertySignature(member))
                .map((member) => ({
                    name: (member.name as ts.Identifier | ts.StringLiteral).text,
                    type: fieldType(member.type?.getText(file) ?? 'any'),
                    required: member.questionToken === undefined,
                    description: commentOf(checker.getSymbolAtLocation(member.name), checker)
                })),
            description
        };
    };

    /**
     * The types some texts name, and those they name in turn, in the order they are met.
     *
     * @param texts - types as the tables print them
     */
    return (texts: string[]): ApiType[] => {
        const found = new Map<string, ApiType>();
        const visit = (text: string): void => {
            for (const name of namesIn(text)) {
                const declaration = declarations.get(name);
                if (!declaration || found.has(name) || /^Ui\w+Props$/.test(name)) continue;
                const type = read(name, declaration);
                found.set(name, type);
                for (const { type: inside } of type.fields) visit(inside);
                visit(type.type ?? '');
            }
        };
        for (const text of texts) visit(text);
        return [...found.values()];
    };
};
