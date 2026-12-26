#!/usr/bin/env tsx
/**
 * `npm run gen:llms`: writes `llms.txt`, the whole library in one text for a language model, in the
 * format of llmstxt.org. It is in the package, so an app has the text of the version it uses. With
 * `--check` (`npm run check:llms`) it writes nothing and exits 1 when the file is out of date.
 *
 * The components come from `docs/generated`, the code of the head from the app of the page "Getting
 * started". Only the sentences of the head are written here.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { finish, type GeneratedFiles } from '../generated-files.ts';
import type { ApiComponent, ApiEntry, ApiFile, ApiProp } from './api/types.ts';
import { sidebarOf, type SitePages } from './catalog/navigation.ts';
import { readPages } from './catalog/pages.ts';
import type { Catalog, CatalogItem } from './catalog/types.ts';
import { ROOT } from './repo-references.ts';

/** What the text is made from. */
export interface LlmsSources {
    manifest: {
        name: string;
        description: string;
        homepage: string;
        /** Not published yet. */
        private?: boolean;
    };
    /** The line that installs both packages, as the page "Getting started" writes it. */
    install: string;
    catalog: Catalog;
    /** The API data of each folder of the catalogue. */
    apis: Partial<Record<string, ApiFile>>;
    pages: SitePages;
    /** The files of the getting-started app. */
    app: Record<'main' | 'theme' | 'component' | 'config', string>;
}

/**
 * The props most components share, each with its comment. A component's own line leaves the comment
 * out where it is the same, word for word.
 */
export const SHARED: Readonly<Record<string, string>> = {
    vars: "css-ui's variables of this component, without their prefix. Unset: css-ui's values.",
    active: 'Selected: writes the class `active`, which `animate="active"` answers to. Only a look.',
    to: 'Router address: makes it a link. Wins over `href`.',
    current:
        'The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked.',
    headingLevel: 'Level of the heading, 1 to 6. The size stays the same.',
    disabled: 'Cannot be used and is not sent with a form.',
    color: 'Colour role. Unset takes the colours of the surface.'
};

/** What holds for every component. */
const RULES = [
    'The look is css-ui\'s. Choose it with props, `variant="tonal"`, not with classes. The components import no css.',
    "`color` takes a role: `primary`, `secondary`, `success`, `error`, `surface`, or one of the app's own. Never a colour.",
    'Most components stand still until `animate` says what they answer to.',
    'Attributes a component does not list, `class`, `style`, `id`, `aria-*` and listeners go to its root element, or to the native control of a form field.',
    'With `href` or `to` a component that takes them is an `<a>`. `to` needs vue-router in the app.',
    'A button in a form is `type="button"` unless it says `type="submit"`.',
    'Slots are listed with what they give. An event `update:open` belongs to `v-model:open`, `update:modelValue` to `v-model`.',
    'Import from `@guebbit/vue-ui`, or from the address under the component. The types named here are exported from `@guebbit/vue-ui`.'
];

/** A block of code. */
const code = (language: string, text: string): string =>
    `\`\`\`${language}\n${text.trimEnd()}\n\`\`\``;

/** A text on one line, for a row of a list. */
const oneLine = (text: string): string => text.replaceAll(/\s+/g, ' ').trim();

/**
 * The comment of a prop, short: its first sentence, and those that say what it needs. Whole, the
 * comments make a text of 200 kB, more than a model reads for one question.
 *
 * @param description - the comment
 */
export const shorten = (description: string): string =>
    oneLine(description)
        .split(/(?<=[^\s.]\.)\s+(?=[A-Z`])/)
        .filter((sentence, index) => index === 0 || sentence.startsWith('Needs'))
        .join(' ');

/** One prop. */
const propRow = (prop: ApiProp): string => {
    const { name, type, required, description } = prop;
    const unset = prop.unset ?? prop.default;
    // `false` is what every yes-or-no prop starts with.
    const start =
        unset === undefined || unset === 'false' ? '' : ` Default: \`${oneLine(unset)}\`.`;
    const words = SHARED[name] === description ? '' : ` ${shorten(description)}`;
    return `- \`${name}\`${required ? ' (required)' : ''}: \`${oneLine(type)}\`.${words}${start}`;
};

/** One slot or event. */
const entryRow = ({ name, type, description }: ApiEntry): string =>
    `- \`${name}\`${type ? `: \`${oneLine(type)}\`` : ''}. ${oneLine(description)}`;

/** A list with its name above it, or nothing. */
const listOf = (title: string, rows: string[]): string[] =>
    rows.length > 0 ? [`${title}:\n${rows.join('\n')}`] : [];

/** One component. */
const componentText = (component: ApiComponent, { folder }: CatalogItem, name: string): string =>
    [
        `### ${component.name}`,
        `Import: \`${name}/${folder}\`. ${oneLine(component.description)}`,
        ...listOf(
            'Props',
            component.props.map((prop) => propRow(prop))
        ),
        ...listOf(
            'Slots',
            component.slots.map((slot) => entryRow(slot))
        ),
        ...listOf(
            'Events',
            component.events.map((event) => entryRow(event))
        )
    ].join('\n\n');

/** The head: how an app starts, and what holds everywhere. */
const headText = ({ manifest, install, app }: LlmsSources): string[] => [
    '# vue-ui',
    `> ${manifest.description}`,
    '## Start',
    'Both packages, in one command:',
    code('sh', install),
    ...(manifest.private
        ? [
              `Not on npm yet: until then both are packed from a copy of the repository, see [Getting started](${new URL('guide/getting-started', manifest.homepage).href}).`
          ]
        : []),
    "`src/main.ts`: css-ui, its colour roles, then the app's own theme.",
    code('ts', app.main),
    '`src/theme.css`: each role is three numbers, and `--on-…` is the text on it.',
    code('css', app.theme),
    ...(app.config.includes('cssMinify')
        ? [
              '`vite.config.ts` needs `build: { cssMinify: false }` with Vite 8: it cannot minify the whole of css-ui yet.'
          ]
        : []),
    'A component:',
    code('vue', app.component),
    '## Rules',
    RULES.map((rule) => `- ${rule}`).join('\n'),
    '## Shared props',
    'Below, a prop without a description is one of these. The others have the first sentence of their comment; all of it is in the types of the package and on the page of the component.',
    Object.entries(SHARED)
        .map(([name, description]) => `- \`${name}\`: ${description}`)
        .join('\n')
];

/** The links to the pages of the site, as its sidebar has them. */
const linksText = ({ manifest, catalog, pages }: LlmsSources): string => {
    const address = (link: string): string => new URL(`.${link}`, manifest.homepage).href;
    return sidebarOf(catalog, pages)
        .flatMap(({ items }) => items)
        .map(({ text, link }) => `- [${text}](${address(link)})`)
        .join('\n');
};

/**
 * The file.
 *
 * @param sources - what it is made from
 * @throws {Error} when a component of the catalogue has no API data
 */
export const llmsFiles = (sources: LlmsSources): GeneratedFiles => {
    const components = sources.catalog.items.flatMap((item) => {
        const api = sources.apis[item.folder];
        if (!api) throw new Error(`docs/generated/api/${item.folder}.json is missing`);
        return api.components.map((component) =>
            componentText(component, item, sources.manifest.name)
        );
    });
    const parts = [
        ...headText(sources),
        '## Components',
        ...components,
        '## Pages',
        linksText(sources)
    ];
    return { 'llms.txt': `${parts.join('\n\n')}\n` };
};

/** Reads a file of the repo. */
const read = (file: string): string => readFileSync(path.join(ROOT, file), 'utf8');

/** What the real file is made from. */
export const readSources = (): LlmsSources => {
    const data = 'docs/generated/api';
    const app = 'tests/package/apps/getting-started';
    return {
        manifest: JSON.parse(read('package.json')) as LlmsSources['manifest'],
        install: /^npm install "@guebbit.+$/m.exec(read('docs/guide/getting-started.md'))![0],
        catalog: JSON.parse(read('docs/generated/catalog.json')) as Catalog,
        apis: Object.fromEntries(
            readdirSync(path.join(ROOT, data)).map((file) => [
                path.basename(file, '.json'),
                JSON.parse(read(`${data}/${file}`)) as ApiFile
            ])
        ),
        pages: {
            guide: readPages(path.join(ROOT, 'docs/guide')),
            recipes: readPages(path.join(ROOT, 'docs/recipes')),
            library: readPages(path.join(ROOT, 'docs/library'))
        },
        app: {
            main: read(`${app}/src/main.ts`),
            theme: read(`${app}/src/theme.css`),
            component: read(`${app}/src/App.vue`),
            config: read(`${app}/vite.config.ts`)
        }
    };
};

// Runs only as the entry point: a test imports the functions above.
if (process.argv[1] === import.meta.filename) {
    const files = llmsFiles(readSources());
    finish(ROOT, files);
}
