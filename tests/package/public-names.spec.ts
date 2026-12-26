/**
 * The public names, frozen in `public-names.json`: what each entry of the packed library exports,
 * read from its types. A name that goes, comes, or moves to another entry breaks or binds an app, so
 * it turns this red until someone accepts it: `npm run test:package -- -u`.
 *
 * One line per name, with its entry, so that a red run says both.
 */
import path from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { packedEntries, UNPACKED } from './unpacked';

/** The entries with types, and the file of each. */
const entries = packedEntries().flatMap(({ specifier, targets }) => {
    const types = targets.find((target) => target.endsWith('.d.ts'));
    return types ? [{ specifier, types: path.join(UNPACKED, types) }] : [];
});

/** Every public name: `@guebbit/vue-ui/button UiButton`, and `… type UiButtonProps`. */
const publicNames = (): string[] => {
    const program = ts.createProgram(
        entries.map(({ types }) => types),
        {
            module: ts.ModuleKind.ESNext,
            moduleResolution: ts.ModuleResolutionKind.Bundler,
            target: ts.ScriptTarget.ESNext,
            types: []
        }
    );
    const checker = program.getTypeChecker();
    return entries.flatMap(({ specifier, types }) => {
        const module = checker.getSymbolAtLocation(program.getSourceFile(types)!);
        return (module ? checker.getExportsOfModule(module) : [])
            .map((symbol) => {
                const { flags } =
                    symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
                return `${specifier} ${flags & ts.SymbolFlags.Value ? '' : 'type '}${symbol.name}`;
            })
            .toSorted((a, b) => a.localeCompare(b, 'en'));
    });
};

describe('the public names', () => {
    const names = publicNames();

    it('are read from every entry that has some', () => {
        const silent = entries.filter(({ specifier }) =>
            names.every((name) => !name.startsWith(`${specifier} `))
        );

        // These two only declare: the components for a template, and the slots of TSX.
        expect(silent.map(({ specifier }) => specifier).toSorted()).toEqual([
            '@guebbit/vue-ui/global',
            '@guebbit/vue-ui/jsx-slots'
        ]);
    });

    it('are the frozen ones', async () => {
        await expect(`${JSON.stringify(names, null, 4)}\n`).toMatchFileSnapshot(
            'public-names.json'
        );
    });
});
