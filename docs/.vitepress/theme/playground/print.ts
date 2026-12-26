/**
 * @module
 * The code of a playground: its example file with the values in use written as attributes. It runs
 * in the browser at every change, and on the server for the first picture.
 */
import type { ApiComponent, ApiProp } from '../../../../scripts/docs/api/types.ts';
import { layOut, literalOf } from './literal.ts';

/** An import of the file: `type UiButtonProps` keeps its `type`. */
export interface NamedImport {
    from: string;
    names: string[];
}

/** An example file taken apart, by the Markdown step. */
export interface PlaygroundSource {
    imports: NamedImport[];
    /** The type of `values`, its type argument included: `UiInputSelectProps<City>`. */
    propsType: string;
    /** Its own script, without the imports and the `defineProps` line. */
    script: string;
    /** From the end of the script to the place of `v-bind="values"`. */
    before: string;
    after: string;
    /** Prop, name of the sample, code: a function as it stands in the `controls` file. */
    functions: Partial<Record<string, Partial<Record<string, string>>>>;
    /** The css files of each component of ours it may import. */
    styles: Partial<Record<string, string[]>>;
    /** The types of ours an app can import, `CardBorder`: a value too long for a tag has one. */
    types: string[];
}

/** The present state of the controls. */
export interface PlaygroundState {
    values: Readonly<Record<string, unknown>>;
    /** Of the `controls` file. */
    samples: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
    /** The address of the site: the pictures of the samples stand under it, a reader's do not. */
    base?: string;
    /** Components of ours the file does not import, and its template uses. */
    components?: string[];
}

/** Where our components are imported from. */
const PACKAGE = '@guebbit/vue-ui';

/** The longest line: what a block of code shows without scrolling. */
const LINE = 72;

/** A sample with such a name is a component, printed by its name. */
const COMPONENT_NAME = /^Ui[A-Z]/;

/** `iconOnly` to `icon-only`. */
const kebab = (name: string): string =>
    name.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** Takes the address of the site off the pictures in a value: what `base-pictures.ts` has put there. */
const withoutBase = (value: unknown, base = '/'): unknown => {
    if (base === '/') return value;
    if (typeof value === 'string')
        // At the start, in `url(…)`, or as one of a `srcset`.
        return value.replaceAll(/(?<=^|["'(\s,])\/[^\s"'),]*/g, (address) =>
            address.startsWith(base) ? address.slice(base.length - 1) : address
        );
    if (Array.isArray(value)) return value.map((item) => withoutBase(item, base));
    return value !== null &&
        typeof value === 'object' &&
        Object.getPrototypeOf(value) === Object.prototype
        ? Object.fromEntries(
              Object.entries(value).map(([key, item]) => [key, withoutBase(item, base)])
          )
        : value;
};

/** Code or text inside double quotes. */
const inQuotes = (text: string): string => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

/**
 * The props the component gives back through `update:…`.
 *
 * @param component - its API
 */
export const modelsOf = ({ props, events }: Pick<ApiComponent, 'props' | 'events'>): ApiProp[] =>
    props.filter(({ name }) => events.some((event) => event.name === `update:${name}`));

/**
 * The name of the `ref` behind a model.
 *
 * @param prop - the model
 */
export const refName = (prop: string): string => (prop === 'modelValue' ? 'value' : prop);

/** The sample a value came from. */
const sampleName = (value: unknown, samples: Readonly<Record<string, unknown>> = {}) =>
    Object.entries(samples).find(([, sample]) => sample === value)?.[0];

/** One attribute, and what it needs in the script. */
interface Attribute {
    text: string;
    /** A component for the import. */
    component?: string;
    /** A line of the script: a list or an object too long for the tag. */
    constant?: string;
    /** The types that line names. */
    types?: string[];
}

/**
 * Gives a constant a name that nothing else in the script has.
 *
 * @param source - the example file, with a script and imports of its own
 * @param references - the names of the `ref`s behind the models in use
 */
const namer = ({ script, imports }: PlaygroundSource, references: string[]) => {
    const taken = [script, ...imports.flatMap(({ names }) => names), ...references].join(' ');
    return (name: string): string =>
        new RegExp(String.raw`\b${name}\b`).test(taken) ? `${name}Prop` : name;
};

/** The types of ours that a piece of code names. */
const typesIn = (code: string, { types }: PlaygroundSource): string[] => [
    ...new Set((code.match(/\b[A-Z]\w*/g) ?? []).filter((name) => types.includes(name)))
];

/** An arrow function as a constant, its body on a line of its own where one line is too short. */
const functionOf = (name: string, code: string): string => {
    const line = `const ${name} = ${code};`;
    if (line.length <= LINE) return line;
    const [head, body] = line.split(/ => (.*)/s, 2);
    // Prettier's brackets around a choice are for one line only.
    const bare = /^\(([^()?]*\?[^()]*)\);$/.exec(body)?.[1];
    return `${head} =>\n    ${bare === undefined ? body : `${bare};`}`;
};

/**
 * A list or an object as a constant. It has a type, but where the component reads the type of its
 * model from it, as from `readonly ChoiceOption<T>[]`: a type written there would no longer fit the
 * `ref` beside it.
 */
const constantOf = (
    { name, type }: Pick<ApiProp, 'name' | 'type'>,
    value: object,
    source: PlaygroundSource,
    freeName: ReturnType<typeof namer>
): Pick<Required<Attribute>, 'constant' | 'types'> & { name: string } => {
    if (type.includes('<T>')) {
        const free = freeName(name);
        const line = `const ${free} = `;
        return { name: free, constant: `${line}${layOut(value, LINE, line.length)};`, types: [] };
    }
    const named = type.match(/\b[A-Z]\w*/g) ?? [];
    const isImportable =
        named.length > 0 &&
        named.every((one) => source.types.includes(one)) &&
        // The type of one, or of a list: what the value is decides.
        !type.includes(' | ');
    const own = freeName(name);
    const written = isImportable ? type : `${source.propsType}['${name}']`;
    const start = `const ${own}: ${written} = `;
    return {
        name: own,
        constant: `${start}${layOut(value, LINE, start.length)};`,
        types: isImportable ? [...new Set(named)] : [/^\w+/.exec(source.propsType)![0]]
    };
};

/** The indentation of an attribute on a line of its own. */
const indentOf = ({ before }: PlaygroundSource): string =>
    `${/^\s*/.exec(before.slice(before.lastIndexOf('\n') + 1))![0]}    `;

/** Writes one prop as an attribute; `undefined` when there is nothing to write. */
const attributeOf = (
    prop: Pick<ApiProp, 'name' | 'type'>,
    given: unknown,
    source: PlaygroundSource,
    {
        samples,
        base,
        freeName
    }: Pick<PlaygroundState, 'samples' | 'base'> & { freeName: ReturnType<typeof namer> }
): Attribute | undefined => {
    const { name } = prop;
    const value = withoutBase(given, base);
    const attribute = kebab(name);
    if (value === true) return { text: attribute };
    if (typeof value === 'string') {
        const text = `${attribute}="${inQuotes(value)}"`;
        const isWide = indentOf(source).length + text.length > LINE && /\s/.test(value.trim());
        if (!isWide) return { text };
        const own = freeName(name);
        const constant = `const ${own} = `;
        return {
            text: `:${attribute}="${own}"`,
            constant: `${constant}${layOut(value, LINE, constant.length)};`.replace('= \n', '=\n')
        };
    }
    const sample = sampleName(given, samples[name]);
    if (sample !== undefined && COMPONENT_NAME.test(sample) && value !== null)
        return { text: `:${attribute}="${sample}"`, component: sample };
    const written = sample === undefined ? undefined : source.functions[name]?.[sample];
    const code = written ?? literalOf(value);
    if (code === undefined) return undefined;
    const text = `:${attribute}="${inQuotes(code)}"`;
    const fits = indentOf(source).length + text.length <= LINE;
    if (written !== undefined) {
        const types = typesIn(written, source);
        if (fits) return { text, types };
        const own = freeName(name);
        return { text: `:${attribute}="${own}"`, constant: functionOf(own, written), types };
    }
    // An empty list alone would say that it never holds anything.
    const isEmpty = code === '[]' && typesIn(prop.type, source).length > 0;
    if (/^[^[{]/.test(code) || (fits && !isEmpty)) return { text };
    const { name: own, ...rest } = constantOf(prop, value as object, source, freeName);
    return { text: `:${attribute}="${own}"`, ...rest };
};

/** The attributes an example writes itself after `v-bind="values"`, up to the end of the tag. */
const OWN_ATTRIBUTES = /^(?:\s*[^\s"'<>/=]+(?:="[^"]*")?)+/;

/** One of them. */
const OWN_ATTRIBUTE = /[^\s"'<>/=]+(?:="[^"]*")?/g;

/** A tag's end, a text on the same line and the closing tag. */
const TEXT = /^>([^\n<]+)(<\/[\w-]+>)/;

/** Puts the attributes where `v-bind="values"` was: on its line, or one per line. */
const place = ({ before, after }: PlaygroundSource, attributes: string[]): string => {
    const line = before.slice(before.lastIndexOf('\n') + 1);
    const indent = /^\s*/.exec(line)![0];
    const together = [line, ...attributes].join(' ');
    // The example's own attributes, on lines of their own, keep the others off the tag's line.
    const isShort =
        !/^\n\s*[^\s<>/]/.test(after) && `${together}${after.split('\n', 1)[0]}`.length <= LINE;
    if (attributes.length === 0 && (isShort || !TEXT.test(after))) return `${before}${after}`;
    if (!/^\s*</.test(line)) return `${before} ${attributes.join(' ')}${after}`;
    if (isShort) return `${before} ${attributes.join(' ')}${after}`;
    const [, text, end] = TEXT.exec(after) ?? [];
    // The tag alone fits: only its text goes on a line of its own.
    if (text && `${together}>`.length <= LINE)
        return `${[before, ...attributes].join(' ')}>\n${indent}    ${text.trim()}\n${indent}${end}${after.slice(`>${text}${end}`.length)}`;
    const own = OWN_ATTRIBUTES.exec(after)?.[0] ?? '';
    const rows = [...attributes, ...(own.match(OWN_ATTRIBUTE) ?? [])]
        .map((attribute) => `\n${indent}    ${attribute}`)
        .join('');
    const rest = after.slice(own.length).trimStart();
    return `${before}${rows}\n${indent}${rest.replace(TEXT, (_, inside: string, tag: string) => `>\n${indent}    ${inside.trim()}\n${indent}${tag}`)}`;
};

/**
 * One import, a name per line where it is too long for one.
 *
 * @param start - `import`, or `import type`
 * @param names - what is imported
 * @param from - the package
 */
export const importLine = (start: string, names: string[], from: string): string => {
    const line = `${start} { ${names.join(', ')} } from '${from}';`;
    return line.length <= LINE
        ? line
        : `${start} {\n${names.map((name) => `    ${name}`).join(',\n')}\n} from '${from}';`;
};

/** The import lines, `ref` and the components of samples included. */
const importLines = (
    { imports, propsType }: PlaygroundSource,
    components: string[],
    { usesRef, types }: { usesRef: boolean; types: string[] }
): string[] => {
    const typeName = `type ${/^\w+/.exec(propsType)?.[0] ?? ''}`;
    const lines = imports.map(({ from, names }) => ({
        from,
        names: names.filter((name) => name !== typeName)
    }));
    const add = (from: string, names: string[], put: 'push' | 'unshift'): void => {
        if (names.length === 0) return;
        const line = lines.find((candidate) => candidate.from === from);
        if (line) line.names = [...new Set([...names, ...line.names])];
        else lines[put]({ from, names });
    };
    add('vue', usesRef ? ['ref'] : [], 'unshift');
    add(PACKAGE, components, 'push');
    const ours = lines.find(({ from }) => from === PACKAGE);
    // As the examples are written. A file that imports them itself has them in order.
    if (ours && components.length > 0) ours.names.sort();
    if (ours) ours.names = [...new Set([...ours.names, ...types.map((name) => `type ${name}`)])];
    return lines
        .filter(({ names }) => names.length > 0)
        .map(({ from, names }) =>
            names.every((name) => name.startsWith('type '))
                ? importLine(
                      'import type',
                      names.map((name) => name.slice(5)),
                      from
                  )
                : importLine('import', names, from)
        );
};

/** The css of the components in use, as a comment: an app with the resolver has no such line. */
const styleLines = ({ imports, styles }: PlaygroundSource, components: string[]): string[] => {
    const names = [...imports.flatMap(({ names: own }) => own), ...components];
    const files = [...new Set(names.flatMap((name) => styles[name] ?? []))];
    return files.length === 0
        ? []
        : [
              '// The look, unless the resolver brings it:',
              ...files.map((file) => `// import '${file}';`)
          ];
};

/** The type of a model's value, or of the items of a list; without one, the type its API names. */
const heldType = ({ type }: ApiProp, values: unknown[]): string => {
    const own = [...new Set(values.map((value) => typeof value))].join(' | ');
    if (own !== '') return own;
    return /\bFile\b/.test(type) ? 'File' : 'string';
};

/** A value that is told by the app's own choices: `T | null`. */
const CHOICE = /\bT\b/;

/** The type for the `ref` of a model; `''` where its value says it, `undefined` to name the prop. */
const refType = (model: ApiProp, value: unknown): string | undefined => {
    if (typeof value === 'boolean') return '';
    if (model.kind !== 'other') return undefined;
    if (Array.isArray(value)) {
        // A list says its type by its items: `multiple` changes what the prop takes.
        const isWritable = value.every((item) => typeof item !== 'object');
        const type = heldType(model, isWritable ? value : []);
        return type.includes(' ') ? `(${type})[]` : `${type}[]`;
    }
    const isPlain = ['string', 'number'].includes(typeof value) || value === null;
    return CHOICE.test(model.type) && isPlain
        ? `${heldType(model, value === null ? [] : [value])} | null`
        : undefined;
};

/** The `ref` behind a model, opened at the present value. */
const refLine = (model: ApiProp, value: unknown, propsType: string): string => {
    const type = refType(model, value) ?? `${propsType}['${model.name}']`;
    const start = `const ${refName(model.name)} = ref${type && `<${type}>`}(`;
    // Without a literal, as for files, it starts empty.
    const line = `${start}${literalOf(value) ?? (Array.isArray(value) ? '[]' : 'null')});`;
    if (line.length <= LINE) return line;
    if (typeof value !== 'string') return `${start}${layOut(value, LINE, start.length)});`;
    // A text in pieces stands inside the brackets, the first one alone on the left.
    const [first, ...pieces] = layOut(value, LINE - 4, start.length)
        .trimStart()
        .split('\n');
    return [start, `    ${first}`, ...pieces.map((piece) => `    ${piece}`), ');'].join('\n');
};

/**
 * Prints the code that draws what the reader sees now.
 *
 * @param source - the example file
 * @param component - the API of the component
 * @param state - what the controls hold
 */
export const printPlayground = (
    source: PlaygroundSource,
    component: Pick<ApiComponent, 'props' | 'events'>,
    state: PlaygroundState
): string => {
    const { values, samples, base } = state;
    const models = modelsOf(component);
    const known = component.props.map(({ name }) => name).filter((name) => name in values);
    const others = Object.keys(values).filter(
        (name) => !known.includes(name) && !name.startsWith('onUpdate:')
    );
    const names = [...known, ...others].filter((name) => values[name] !== undefined);
    const used = models.filter(({ name }) => names.includes(name));
    const freeName = namer(
        source,
        used.map(({ name }) => refName(name))
    );
    const attributes = names
        .map((name): Attribute | undefined => {
            if (models.every((model) => model.name !== name))
                return attributeOf(
                    component.props.find((prop) => prop.name === name) ?? { name, type: '' },
                    values[name],
                    source,
                    { samples, base, freeName }
                );
            const directive = name === 'modelValue' ? 'v-model' : `v-model:${name}`;
            return { text: `${directive}="${refName(name)}"` };
        })
        .filter((attribute) => attribute !== undefined);

    const components = [
        ...(state.components ?? []),
        ...attributes.flatMap((attribute) => attribute.component ?? [])
    ];
    const lines = importLines(source, components, {
        usesRef: used.length > 0,
        types: [
            ...new Set([
                ...(used.some((model) => refType(model, values[model.name]) === undefined)
                    ? [/^\w+/.exec(source.propsType)![0]]
                    : []),
                ...attributes.flatMap(({ types = [] }) => types)
            ])
        ]
    });
    const blocks = [
        [...lines, ...styleLines(source, components)].join('\n'),
        attributes.flatMap(({ constant = [] }) => constant).join('\n\n'),
        used
            .map((model) => refLine(model, withoutBase(values[model.name], base), source.propsType))
            .join('\n'),
        source.script
    ].filter(Boolean);
    const template = place(
        source,
        attributes.map(({ text }) => text)
    );
    return `<script setup lang="ts">\n${blocks.join('\n\n')}\n</script>${template}`;
};
