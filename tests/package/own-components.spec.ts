/**
 * What an app builds around our components, on the packed types: its own component takes our props
 * with `defineProps`, and a library exports components made of ours.
 *
 * From the source both would pass whatever we export: there every type file lies open. An app sees
 * only what `exports` of `package.json` names.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import * as library from '@guebbit/vue-ui';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { compileScript, parse, registerTS } from 'vue/compiler-sfc';
import { asStub } from '../support/stub';
import { PACKAGE_NAME, packedEntries, UNPACKED } from './unpacked';

// Without it Vue's compiler follows no import of a type. https://vuejs.org/api/sfc-script-setup.html
// Vue 3.6 has a TypeScript of its own among its types, which is not the installed one to the checker.
registerTS(asStub<Parameters<typeof registerTS>[0]>(() => ts));

/** A component as the packed file holds it: Vue's own declaration of its props. */
interface Packed {
    props?: Record<string, { type?: unknown } | null>;
}

/** Every component of the package, by name. */
const components = Object.entries(asStub<Record<string, Packed>>(library)).filter(([name]) =>
    /^Ui[A-Z]/.test(name)
);

/** Props of two shapes each: TypeScript lets no interface extend a union. The guide says so. */
const UNIONS = new Set(['UiButtonExpressive', 'UiCardCredit', 'UiPanelStrips']);

/**
 * Yes/no props Vue does not read as such: the type of what a choice card holds is open, and without
 * `v-model` it is `undefined`. An app loses `<AppCard model-value>` without a value, nothing else.
 */
const UNREAD: Record<string, string[]> = { UiInputChoiceCard: ['modelValue'] };

/**
 * The props Vue reads from a `<script setup>`.
 *
 * @param code - the script, which may name the type
 * @param type - a type of the package
 * @returns the name of each prop, and whether Vue reads it as a yes/no prop
 */
const propsOf = (code: string, type: string): Map<string, boolean> => {
    const { descriptor } = parse(
        `<script setup lang="ts">
        import type { ${type} } from '${PACKAGE_NAME}';
        ${code}
        </script>`,
        { filename: path.join(import.meta.dirname, 'app-button.vue') }
    );
    const { content } = compileScript(descriptor, { id: 'app-button' });
    return new Map(
        [...content.matchAll(/^\s+"?([\w:-]+)"?: \{ type: (.+?), required:/gm)].map(
            ([, name, types]) => [name, /\bBoolean\b/.test(types)]
        )
    );
};

describe('`defineProps` with the props of a component', () => {
    it.each(components)('%s', (name, { props = {} }) => {
        const type = `${name}Props`;
        const plain = propsOf(`defineProps<${type}>();`, type);
        const names = [...plain.keys()].filter((prop) => !/^on[A-Z]|^aria-/.test(prop));

        // The same props as the component's own, and yes/no where the component says yes/no.
        expect(names.toSorted()).toEqual(Object.keys(props).toSorted());
        expect(names.filter((prop) => plain.get(prop)).toSorted()).toEqual(
            Object.entries(props)
                .filter(([, prop]) => [prop?.type].flat().includes(Boolean))
                .map(([prop]) => prop)
                .filter((prop) => !UNREAD[name]?.includes(prop))
                .toSorted()
        );
        // And in the shapes an app writes.
        expect(propsOf(`defineProps<Partial<${type}>>();`, type)).toEqual(plain);
        expect(
            propsOf(`interface Own extends ${type} { mine?: string }\ndefineProps<Own>();`, type)
        ).toEqual(new Map([...plain, ['mine', false]]));
        expect(propsOf(`defineProps<${type} & { mine?: string }>();`, type)).toEqual(
            new Map([...plain, ['mine', false]])
        );
        // `Pick` with the first one; no component is without props.
        const [first] = names;
        expect([...propsOf(`defineProps<Pick<${type}, '${first}'>>();`, type).keys()]).toEqual([
            first
        ]);
    });
});

/** The entry a component has to itself: `UiCardFanCard` lies in `card-fan`. */
const entryOf = (name: string): string =>
    packedEntries().find(({ specifier, targets }) => {
        const types = targets.find((file) => file.endsWith('.d.ts'));
        return (
            specifier !== PACKAGE_NAME &&
            types !== undefined &&
            types.includes('/components/') &&
            new RegExp(String.raw`\b${name}\b`).test(
                readFileSync(path.join(UNPACKED, types), 'utf8')
            )
        );
    })!.specifier;

/** The files of a library built on ours, by name. */
const FILES: Record<string, string> = {
    'from-the-root.ts': components
        .map(
            ([name]) =>
                `import { ${name} } from '${PACKAGE_NAME}';\nexport const my${name} = { it: ${name} };`
        )
        .join('\n'),
    'from-its-entry.ts': components
        .map(
            ([name]) =>
                `import { ${name} } from '${entryOf(name)}';\nexport const my${name} = { it: ${name} };`
        )
        .join('\n'),
    'with-its-props.ts': components
        .filter(([name]) => !UNIONS.has(name))
        .map(
            ([name]) =>
                `import type { ${name}Props } from '${PACKAGE_NAME}';\nexport interface My${name} extends ${name}Props { mine?: string }`
        )
        .join('\n'),
    // Proof that the check below sees anything at all.
    'wrong.ts': `import { UiButton } from '${PACKAGE_NAME}';\nexport const wrong: number = UiButton;`
};

/** Where the files would lie: the package is found from here. */
const inFolder = (file: string): string => path.join(import.meta.dirname, file);

describe('a library made of ours', () => {
    const options: ts.CompilerOptions = {
        strict: true,
        declaration: true,
        noEmit: true,
        skipLibCheck: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.Preserve,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        types: []
    };
    const host = ts.createCompilerHost(options);
    const { getSourceFile, fileExists, readFile } = host;
    const virtual = new Map(Object.entries(FILES).map(([file, text]) => [inFolder(file), text]));
    host.fileExists = (file) => virtual.has(file) || fileExists(file);
    host.readFile = (file) => virtual.get(file) ?? readFile(file);
    host.getSourceFile = (file, language, ...rest) => {
        const text = virtual.get(file);
        return text === undefined
            ? getSourceFile(file, language, ...rest)
            : ts.createSourceFile(file, text, language);
    };
    const program = ts.createProgram([...virtual.keys()], options, host);

    /** What TypeScript says of one file, the names it cannot write in a type file included. */
    const errorsOf = (file: string): string[] => {
        const source = program.getSourceFile(inFolder(file));
        return [
            ...program.getSemanticDiagnostics(source),
            ...program.getDeclarationDiagnostics(source)
        ].map(({ messageText }) => ts.flattenDiagnosticMessageText(messageText, '\n'));
    };

    it.each(['from-the-root.ts', 'from-its-entry.ts', 'with-its-props.ts'])(
        'exports every component: %s',
        (file) => {
            expect(errorsOf(file)).toEqual([]);
        }
    );

    it('would show a mistake', () => {
        expect(errorsOf('wrong.ts')).toHaveLength(1);
    });
});
