/**
 * @module
 * `<Api name="button" />`: the tables of a page, as Markdown, so that the outline and the search see
 * them. Nobody writes a row by hand.
 */
import type {
    ApiComponent,
    ApiEntry,
    ApiFile,
    ApiProp,
    ApiType,
    ApiVariable
} from '../../../../scripts/docs/api/types.ts';
import { cssUiPage } from '../../../../scripts/docs/sources.ts';
import type { OptionRow } from '../../../../src/internal/option-table.ts';
import { findFolder, type PageContext } from './context.ts';
import { type Rows, shareRows } from './shared-rows.ts';
import type { TagAttributes } from './tags.ts';

/** Text outside code: what Vue or html would read as something else. */
const escapeText = (text: string): string =>
    text
        .split(/(`[^`]*`)/)
        .map((part, index) =>
            index % 2 === 1
                ? part
                : part
                      .replaceAll('&', '&amp;')
                      .replaceAll('<', '&lt;')
                      .replaceAll('{{', '&#123;&#123;')
        )
        .join('');

/** Text as code; an empty one is a dash. */
const code = (text: string): string => {
    if (text === '') return '–';
    return text.includes('`') ? `\`\` ${text} \`\`` : `\`${text}\``;
};

/** A table, or `''` without a row. A `|` would end a cell, inside code too. */
const table = (head: string[], rows: string[][]): string =>
    rows.length === 0
        ? ''
        : [head, head.map(() => '---'), ...rows]
              .map(
                  (cells) =>
                      `| ${cells.map((cell) => cell.replaceAll('|', String.raw`\|`)).join(' | ')} |`
              )
              .join('\n');

/** Paragraphs and tables, without the empty ones. */
const blocks = (...parts: (string | false)[]): string => parts.filter(Boolean).join('\n\n');

/** A table with a class of its own: on a phone each row becomes a block (`site.css`). */
const framed = (text: string): string =>
    text === '' ? '' : `<div class="api-table">\n\n${text}\n\n</div>`;

/** The anchor of a type under "Types". */
const typeAnchor = (name: string): string => `type-${name.toLowerCase()}`;

/** A type as code, linked to the first type of ours it names. */
const typeCell = (type: string, types: ApiType[]): string => {
    const known = types.find(({ name }) => new RegExp(String.raw`\b${name}\b`).test(type));
    // The class lets a long union break; a name never does.
    return known
        ? `[${code(type)}{.api-type}](#${typeAnchor(known.name)})`
        : `${code(type)}{.api-type}`;
};

/** The table of slots or of events; without a type in it, without the column. */
const entryTable = (
    [what, given]: ['Slot', 'Slot props'] | ['Event', 'Sends'],
    entries: ApiEntry[],
    types: ApiType[]
): string => {
    const hasTypes = entries.some(({ type }) => type !== '' && type !== '[]');
    return table(
        [what, ...(hasTypes ? [given] : []), 'Description'],
        entries.map(({ name, type, description }) => [
            code(name),
            ...(hasTypes ? [type === '' || type === '[]' ? '–' : typeCell(type, types)] : []),
            escapeText(description)
        ])
    );
};

/** What a prop does when it is left out: a value it takes as code, a word such as `runs` as text. */
const defaultCell = ({ required, default: start, unset, values }: ApiProp): string => {
    if (required) return 'required';
    if (start !== undefined) return code(start);
    if (unset === undefined) return 'none';
    return !values || values.map(String).includes(unset) ? code(unset) : unset;
};

/** The table of props. */
const propTable = ({ props }: ApiComponent, types: ApiType[]): string =>
    table(
        ['Prop', 'Type', 'Default', 'Description'],
        props.map((prop) => [
            code(prop.name),
            prop.kind === 'vars' ? 'see [Variables](#variables)' : typeCell(prop.type, types),
            defaultCell(prop),
            escapeText(prop.description)
        ])
    );

/** The types the tables name, each with its fields. */
const typeBlocks = (types: ApiType[]): string =>
    types.length === 0
        ? ''
        : blocks(
              '### Types',
              ...types.map((type) =>
                  blocks(
                      `#### ${type.name} {#${typeAnchor(type.name)}}`,
                      escapeText(type.description),
                      type.type !== undefined &&
                          typeCell(
                              type.type,
                              types.filter((one) => one !== type)
                          ),
                      type.extends !== undefined &&
                          `It also takes every field of ${code(type.extends)}.`,
                      framed(
                          table(
                              ['Field', 'Type', 'Default', 'Description'],
                              type.fields.map(({ name, type: field, required, description }) => [
                                  code(name),
                                  typeCell(field, types),
                                  required ? 'required' : 'none',
                                  escapeText(description)
                              ])
                          )
                      )
                  )
              )
          );

/** The key of a `border` row as a reader writes it: `{ side: 'left', when: 'hover' }`. */
const borderValue = (key: string): string => {
    const [side, when] = key.split('-', 2);
    return side === 'all' ? `{ when: '${when}' }` : `{ side: '${side}', when: '${when}' }`;
};

/** The rows of an option table. */
const optionRows = (rows: OptionRow[], borders: ReadonlySet<string>): string[][] =>
    rows.map(({ option, value, classes }) => [
        code(option),
        code(borders.has(option) ? borderValue(value) : value),
        classes.map((name) => code(name)).join(' ') || 'the default, no class'
    ]);

const OPTION_HEAD = ['Option', 'Value', 'Class'];

/** `highlight-rollup` to `highlightRollupHostClass`: the function a folder with host classes has. */
const hostFunction = (folder: string): string =>
    `${folder.replaceAll(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())}HostClass`;

/** The rows of the three tables of classes. */
const classRows = ({ classes, props, parts, hostClasses }: ApiComponent): Rows => {
    const hasRole = props.some(({ name }) => name === 'color');
    const borders = new Set(
        props.filter(({ type }) => type.includes('CardBorder')).map(({ name }) => name)
    );
    return {
        options: [
            ...optionRows(classes, borders),
            ...(hasRole ? [[code('color'), 'a colour role', code('use-<color>')]] : [])
        ],
        always: parts.map((part) => [code(part.part), code(part.class)]),
        around: optionRows(hostClasses, new Set())
    };
};

/** Their tables. */
const classTables = ({ options = [], always = [], around = [] }: Rows, folder: string): string =>
    blocks(
        framed(table(OPTION_HEAD, options)),
        always.length > 0 && 'Always there:',
        framed(table(['Part', 'Class'], always)),
        around.length > 0 &&
            `On an element of yours around it, written by ${code(hostFunction(folder))}:`,
        framed(table(OPTION_HEAD, around))
    );

/** What a variable takes, in plain words. */
const TAKES: Record<ApiVariable['type'], string> = {
    css: 'any css value',
    number: 'a number',
    triplet: 'three numbers, `0 188 212`',
    color: 'any css colour'
};

/** The unit of a value css-ui calculates with, by what stands in its default. */
const UNITS: readonly (readonly [RegExp, string])[] = [
    [/duration|\dm?s\b/, 'one time'],
    [/\ddeg\b/, 'one angle'],
    [/`-?[\d.]+%/, 'one length or percentage'],
    [/`[\d.]+ \/ [\d.]+`/, 'one ratio']
];

/** What one variable takes: a single value where css-ui calculates with it. */
const takesOf = ({ name, type, single, freedBy, share, start = '' }: ApiVariable): string => {
    if (!single) return TAKES[type];
    if (share) return 'one percentage';
    const one = UNITS.find(([unit]) => unit.test(`${start} ${name}`))?.[1] ?? 'one length';
    return freedBy === undefined ? one : `${one}; several values: set ${code(freedBy)} too`;
};

/** With more variables than this, the ones for special cases are folded. */
const MANY = 30;

/** Whether a variable only refines another one of the list: its opacity, or its engaged value. */
const isRare = ({ name }: ApiVariable, names: ReadonlySet<string>): boolean =>
    (name.endsWith('-opacity') && names.has(name.slice(0, -'-opacity'.length))) ||
    (/(?:^|-)active-/.test(name) && names.has(name.replace(/(^|-)active-/, '$1')));

/** The row of one variable. */
const variableRow = (variable: ApiVariable): string[] => [
    code(variable.name),
    escapeText(variable.description),
    takesOf(variable),
    variable.start === undefined ? '–' : escapeText(variable.start)
];

/** The rows of the two tables of variables: those in sight, and the folded ones. */
const variableRows = ({ variables }: ApiComponent): Rows => {
    const names = new Set(variables.map(({ name }) => name));
    const isFolded = (variable: ApiVariable): boolean =>
        variables.length > MANY && isRare(variable, names);
    return {
        shown: variables
            .filter((variable) => !isFolded(variable))
            .map((variable) => variableRow(variable)),
        folded: variables
            .filter((variable) => isFolded(variable))
            .map((variable) => variableRow(variable))
    };
};

const VARIABLE_HEAD = ['Name', 'Description', 'Takes', 'Default'];

/** Their tables. */
const variableTables = ({ shown = [], folded = [] }: Rows): string =>
    blocks(
        framed(table(VARIABLE_HEAD, shown)),
        folded.length > 0 &&
            blocks(
                `::: details ${folded.length} more: opacities, and values while hovered, focused or active`,
                framed(table(VARIABLE_HEAD, folded)),
                ':::'
            )
    );

/** What stands above the variables. */
const variableIntro = ({ components }: ApiFile): string => {
    const [{ name, css }] = components.flatMap(({ variables }) => variables);
    return `Keys of the prop ${code('vars')}. In css each name starts with ${code(css.slice(0, -name.length))}.`;
};

/** One heading of the page and what stands under it for one component. */
interface Section {
    title: string;
    write: (component: ApiComponent) => string;
    /** Under all components of the folder. */
    foot?: string;
}

/** A section whose rows are often the same for all the components of a folder. */
interface SharedSection {
    title: string;
    rowsOf: (component: ApiComponent) => Rows;
    /** The tables. */
    draw: (rows: Rows) => string;
    /** Above and under the tables. */
    intro?: string;
    foot?: string | false;
}

/** From here on a page prints once what most of its components share. */
const FAMILY = 4;

/** "`UiA`, `UiB`, and `UiC`". */
const listOf = (names: string[]): string =>
    new Intl.ListFormat('en').format(names.map((name) => code(name)));

/** "On all seven", "On all but `UiB`", or the names. */
const coverText = (covered: string[], all: string[]): string => {
    const others = all.filter((name) => !covered.includes(name));
    if (others.length === 0) return `On all ${COUNTS[all.length] ?? all.length}:`;
    return others.length < 3 ? `On all but ${listOf(others)}:` : `On ${listOf(covered)}:`;
};

/** The numbers in words, for "On all seven". */
const COUNTS: Partial<Record<number, string>> = {
    4: 'four',
    5: 'five',
    6: 'six',
    7: 'seven',
    8: 'eight',
    9: 'nine'
};

/** Such a section of a large folder: what most share, then what is each one's own. */
const writeFamily = (
    { rowsOf, draw, intro = '', foot = '' }: SharedSection,
    components: ApiComponent[]
): string => {
    const { shared, own } = shareRows(
        components.map((component): [string, Rows] => [component.name, rowsOf(component)])
    );
    const all = components.map(({ name }) => name);
    return blocks(
        intro,
        ...shared.map(({ names, rows }) => blocks(coverText(names, all), draw(rows))),
        ...own.map(([name, rows]) => blocks(`### ${name}`, draw(rows) || 'Nothing of its own.')),
        foot
    );
};

/** Such a section of any other folder: whole, one component after the other. */
const writeEach = ({ title, rowsOf, draw, intro = '', foot = '' }: SharedSection): Section => ({
    title,
    write: (component) => {
        const tables = draw(rowsOf(component));
        return tables && blocks(intro, tables, foot);
    }
});

/** The two sections about the look. The search reads no classes: nobody writes them. */
const lookSections = (api: ApiFile, { isSearch }: PageContext): SharedSection[] => {
    const page = cssUiPage(api.folder);
    return [
        ...(isSearch
            ? []
            : [
                  {
                      title: 'Classes',
                      rowsOf: classRows,
                      draw: (rows: Rows) => classTables(rows, api.folder)
                  }
              ]),
        ...(api.components.some(({ variables }) => variables.length > 0)
            ? [
                  {
                      title: 'Variables',
                      rowsOf: variableRows,
                      draw: variableTables,
                      intro: variableIntro(api),
                      foot:
                          page !== undefined &&
                          `The defaults are [css-ui's own](${page}#variables).`
                  }
              ]
            : [])
    ];
};

/** The three sections of what a reader writes, in the order of the page. */
const sectionsOf = ({ types }: ApiFile): Section[] => [
    {
        title: 'Props',
        write: (component) => framed(propTable(component, types)),
        foot: typeBlocks(types)
    },
    {
        title: 'Slots',
        write: ({ slots }) => framed(entryTable(['Slot', 'Slot props'], slots, types))
    },
    {
        title: 'Events',
        write: ({ events }) => framed(entryTable(['Event', 'Sends'], events, types))
    }
];

/**
 * The tables of a folder. A section without a row is left out, its heading too.
 *
 * @param attributes - of the tag
 * @param context - of the page
 */
export const expandApi = ({ name }: TagAttributes, context: PageContext): string => {
    const { folder } = findFolder(String(name), context.sources);
    const api = context.sources.readApi(folder);
    const { components } = api;
    const isFamily = components.length >= FAMILY;
    const looks = lookSections(api, context);
    const writeSection = ({ title, write, foot = '' }: Section): string => {
        const written = components
            .map((component) => ({ component, text: write(component) }))
            .filter(({ text }) => text !== '');
        if (written.length === 0) return '';
        return blocks(
            `## ${title}`,
            ...written.map(({ component, text }) =>
                blocks(components.length > 1 && `### ${component.name}`, text)
            ),
            foot
        );
    };
    return blocks(
        ...sectionsOf(api).map((section) => writeSection(section)),
        ...looks.map((section) =>
            isFamily
                ? blocks(`## ${section.title}`, writeFamily(section, components))
                : writeSection(writeEach(section))
        )
    );
};
