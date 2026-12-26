/**
 * @module
 * Reads the API of the components of a folder: props, slots and events from the types, classes and
 * variables from the options file, comments from the source.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type ts from 'typescript';
import { type ComponentMeta, createChecker, type PropertyMeta } from 'vue-component-meta';
import { optionRows, type OptionTable, type PartList } from '../../../src/internal/option-table.ts';
import type { VarTable } from '../../../src/internal/variables.ts';
import type { SiteComponent, SiteFolder } from '../sources.ts';
import { type Calculated, readCalculated } from './calculated.ts';
import {
    commentOf,
    componentOptions,
    constantOf,
    interfaceKeys,
    isGenericType,
    type Member,
    membersOf,
    valueOf
} from './declarations.ts';
import { cleanType, kindOf, typeText } from './kinds.ts';
import { createTypeReader } from './named-types.ts';
import { readStarts } from './starts.ts';
import type {
    ApiComponent,
    ApiEntry,
    ApiFile,
    ApiProp,
    ApiValue,
    ApiVariable,
    PropGroup
} from './types.ts';

/** What an options file exports. */
interface OptionsFile {
    options: OptionTable;
    parts: PartList;
    vars?: VarTable;
    hostOptions?: OptionTable;
}

/** Where the colour roles are declared: the order of the words of `color`. */
const COLOR_FILE = 'src/internal/color.ts';

/** Vue's own, and what the cast adds. */
const NOT_PROPS = new Set(['key', 'ref', 'v-slots']);

/** Everything that is read about one component before it is put together. */
interface Sources {
    name: string;
    /** Before the cast: its own props alone. */
    raw: ComponentMeta;
    /** After the cast, for a generic component only: the item type is there. */
    typed: ComponentMeta | undefined;
    file: ts.SourceFile;
    tables: OptionsFile;
    /** Of the `props`, the `emits` and the names of `vars`, as written. */
    members: Record<'props' | 'emits' | 'vars', Member[]>;
    /** The words of `color`. */
    roles: string[];
    /** Where css-ui starts each variable, by its full name. */
    starts: ReadonlyMap<string, string>;
    /** The variables css-ui calculates with, by their full names. */
    calculated: Calculated;
}

/** Puts words in the order of the table, of the roles, or of the source. */
const sortValues = (values: ApiValue[], option: string, { tables, roles, file }: Sources) => {
    const known = option === 'color' ? roles : Object.keys(tables.options[option] ?? {});
    const text = file.getFullText();
    const position = (value: ApiValue): number => {
        const listed = known.indexOf(String(value));
        if (listed !== -1) return listed;
        const found = text.indexOf(`'${value}'`);
        return known.length + (found === -1 ? text.length : found);
    };
    return values.toSorted((a, b) => position(a) - position(b));
};

/** A default as a reader sees it: the value behind a constant of the file, `'Pause animation'`. */
const defaultText = (written: string, file: ts.SourceFile): string =>
    cleanType(constantOf(file, written)?.getText(file) ?? written);

/** What `@docGroup` may say. */
const GROUP_NAMES: readonly PropGroup[] = ['look', 'state', 'content', 'behaviour'];

/** The group a comment names. */
const readGroup = (word: string | undefined, prop: string): { group?: PropGroup } => {
    if (word === undefined) return {};
    const group = GROUP_NAMES.find((known) => known === word);
    if (!group)
        throw new Error(
            `@docGroup of "${prop}": "${word}" is no group, write one of ${GROUP_NAMES.join(', ')}`
        );
    return { group };
};

/** One prop. */
const readProp = (prop: PropertyMeta, sources: Sources): ApiProp => {
    const { name, required, tags } = prop;
    const typed = sources.typed?.props.find((candidate) => candidate.name === name) ?? prop;
    const found = kindOf(typed);
    const kind = found.values
        ? { ...found, values: sortValues(found.values, name, sources) }
        : found;
    const tagged = (tagName: string): string | undefined =>
        tags.find((tag) => tag.name === tagName)?.text?.trim();
    const written = tagged('docType');
    const unset = tagged('docDefault');
    // Vue turns a yes/no that declares no default into `false`; an explicit `undefined` stays unset.
    const isDeclared = prop.default !== undefined;
    const isYesNo =
        kind.kind === 'boolean' || [true, false].every((value) => kind.values?.includes(value));
    const start = isDeclared || required || !isYesNo ? prop.default : 'false';
    return {
        name,
        type:
            written ??
            (name === 'vars' ? `${sources.name}Props['vars']` : typeText(kind, typed.type)),
        ...kind,
        required,
        ...(start !== undefined &&
            start !== 'undefined' && { default: defaultText(start, sources.file) }),
        ...(unset !== undefined && { unset }),
        ...readGroup(tagged('docGroup'), name),
        description:
            sources.members.props.find((member) => member.name === name)?.comment ||
            typed.description.replaceAll(/\s+/g, ' ').trim()
    };
};

/** The props, in the order they are written. */
const readProps = (sources: Sources): ApiProp[] => {
    const order = sources.members.props.map(({ name }) => name);
    const position = (name: string): number => {
        const found = order.indexOf(name);
        return found === -1 ? order.length : found;
    };
    return sources.raw.props
        .filter(({ name, global }) => !global && !NOT_PROPS.has(name) && !/^on[A-Z]/.test(name))
        .toSorted((a, b) => position(a.name) - position(b.name))
        .map((prop) => readProp(prop, sources));
};

/** The slots. A slot that gives nothing has the type `any` there, and none here. */
const readSlots = ({ raw, typed }: Sources): ApiEntry[] =>
    (typed ?? raw).slots.map(({ name, type, description }) => ({
        name,
        type: type === 'any' ? '' : cleanType(type),
        description: description.replaceAll(/\s+/g, ' ').trim()
    }));

/** The events: their types from the reader, their comments from the source. */
const readEvents = ({ raw, typed, members }: Sources): ApiEntry[] =>
    raw.events.map(({ name, type }) => {
        const member = members.emits.find((candidate) => candidate.name === name);
        const read = cleanType(typed?.events.find((event) => event.name === name)?.type ?? type);
        return {
            name,
            // `_value`: the underscore only tells the lint that the check does not read it.
            type: member?.docType ?? read.replaceAll(/(?<=[[,] ?)_(?=\w+:)/g, ''),
            description: member?.comment ?? ''
        };
    });

/** The variables, in the order of the table. */
const readVariables = ({ tables, members, starts, calculated }: Sources): ApiVariable[] =>
    Object.entries(tables.vars?.names ?? {}).map(([name, type], _, all) => {
        const css = `--${tables.vars!.prefix}-${name}`;
        const start = starts.get(css);
        const other = calculated.fallbacks.get(css);
        // Of use only where the component takes that one too.
        const [freedBy] = all.find(([one]) => `--${tables.vars!.prefix}-${one}` === other) ?? [];
        return {
            name,
            css,
            type,
            ...(type === 'css' &&
                calculated.names.has(css) && {
                    single: true as const,
                    ...(freedBy !== undefined && { freedBy }),
                    ...(calculated.shares.has(css) && { share: true as const })
                }),
            ...(start !== undefined && { start }),
            description: members.vars.find((member) => member.name === name)?.comment ?? ''
        };
    });

/** The names of what has no comment, for the message. */
const silentOnes = ({ props, slots, events, variables }: ApiComponent): string[] =>
    Object.entries({ prop: props, slot: slots, event: events, variable: variables }).flatMap(
        ([what, entries]) =>
            entries
                .filter(({ description }) => description === '')
                .map(({ name }) => `${what} "${name}"`)
    );

/** Reads folders, one after the other, with one compiler. */
export interface ApiReader {
    /**
     * Reads one folder.
     *
     * @throws {Error} when something a table shows has no comment
     */
    read(folder: SiteFolder): Promise<ApiFile>;
}

/**
 * Starts the compiler.
 *
 * @param root - the repo root; every path of a folder is from there
 * @param project - the `tsconfig` that holds the components
 */
export const createApiReader = (
    root: string,
    project: string = path.join(root, 'tsconfig.src.json')
): ApiReader => {
    const reader = createChecker(project, { schema: true });
    const calculated = readCalculated(root);

    /** One file of the program. */
    const fileOf = (file: string): ts.SourceFile => {
        const found = reader.getProgram()?.getSourceFile(path.join(root, file));
        if (!found) throw new Error(`${file} is not there, or not in ${path.basename(project)}`);
        return found;
    };

    const readComponent = async (
        { name, source, options }: SiteComponent,
        starts: ReadonlyMap<string, string>
    ): Promise<ApiComponent> => {
        const at = path.join(root, source);
        const [file, optionsFile] = [fileOf(source), fileOf(options)];
        const checker = reader.getProgram()!.getTypeChecker();
        const own = componentOptions(file, `${name}Raw`);
        if (!own) throw new Error(`${source} has no ${name}Raw = defineComponent({ … })`);
        const membersIn = (expression: ts.Expression | undefined): Member[] =>
            expression ? membersOf(expression, checker) : [];
        const emits = valueOf(own, 'emits');
        if (emits && checker.isArrayType(checker.getTypeAtLocation(emits)))
            throw new Error(`${source}: write the emits of ${name} as an object, with comments`);

        const sources: Sources = {
            name,
            raw: reader.getComponentMeta(at, `${name}Raw`),
            typed: isGenericType(file, `${name}OwnProps`)
                ? reader.getComponentMeta(at, name)
                : undefined,
            file,
            tables: (await import(
                /* @vite-ignore */ pathToFileURL(path.join(root, options)).href
            )) as OptionsFile,
            members: {
                props: membersIn(valueOf(own, 'props')),
                emits: membersIn(emits),
                vars: membersIn(valueOf(constantOf(optionsFile, 'vars'), 'names'))
            },
            roles: interfaceKeys(
                reader.getProgram()?.getSourceFile(path.join(root, COLOR_FILE)),
                'ColorMap'
            ),
            starts,
            calculated
        };
        const { parts, hostOptions } = sources.tables;
        const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(file)!);
        const component: ApiComponent = {
            name,
            description: commentOf(
                symbols.find((symbol) => symbol.name === name),
                checker
            ),
            props: readProps(sources),
            slots: readSlots(sources),
            events: readEvents(sources),
            classes: optionRows(sources.tables.options),
            parts: Object.entries(parts)
                .filter((entry): entry is [string, string] => entry[1] !== undefined)
                .map(([part, className]) => ({ part, class: className })),
            hostClasses: optionRows(hostOptions ?? {}),
            variables: readVariables(sources)
        };
        const silent = silentOnes(component);
        if (silent.length > 0)
            throw new Error(
                `${source}: ${name} has no comment above ${silent.join(', ')}. Write a /** … */ there: it is the text of the docs`
            );
        return component;
    };

    return {
        read: async ({ folder, level, components }) => {
            const starts = readStarts(root, `${level}s`, folder);
            const read: ApiComponent[] = [];
            for (const component of components) read.push(await readComponent(component, starts));
            const typesIn = createTypeReader(reader.getProgram()!, root);
            const shown = read.flatMap(({ props, slots, events }) =>
                [...props.filter(({ kind }) => kind !== 'vars'), ...slots, ...events].map(
                    ({ type }) => type
                )
            );
            return { folder, level, components: read, types: typesIn(shown) };
        }
    };
};
