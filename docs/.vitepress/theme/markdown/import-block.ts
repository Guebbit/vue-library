/**
 * @module
 * What the shell writes under the first demo of a component's page: how the component comes into an
 * app, css included. The library imports no css, so a copied import line alone draws nothing.
 */
import type { ApiComponent } from '../../../../scripts/docs/api/types.ts';
import type { SiteFolder } from '../../../../scripts/docs/sources.ts';
import { componentMap } from '../../../../src/generated/component-map.ts';
import { cssUiLevels } from '../../../../src/generated/css-ui-levels.ts';
import { importLine } from '../playground/print.ts';

/** The css files some components need, each once. */
export const cssFilesOf = (names: readonly string[]): string[] => [
    ...new Set(
        names
            .filter((name): name is keyof typeof componentMap => Object.hasOwn(componentMap, name))
            .flatMap((name) => componentMap[name].styles)
            .map((style) => `@guebbit/css-ui/dist/${cssUiLevels[style]}/${style}.css`)
    )
];

/** A component of ours in a piece of code. */
const COMPONENT = /<(Ui[A-Z]\w*)/g;

/** A function of ours for an element of the app: the resolver reads tags, so it does not see one. */
const HOST_FUNCTION = /\b[a-z]\w*HostClass\b/g;

/**
 * The blocks of code under the first demo of a page, up to its next title: what a reader copies
 * together with the import.
 *
 * @param source - the page
 */
export const startCodeOf = (source: string): string => {
    const [start] = source.slice(source.search(/^<Demo /m)).split(/^## /m, 1);
    return [...start.matchAll(/^```vue-html\n(.*?)^```/gms)].map(([, code]) => code).join('\n');
};

/** What `animate` left out means, for a component that moves by itself or stands still. */
const MOTION: Partial<Record<string, string>> = {
    runs: 'Without `animate` it runs for ever.',
    still: 'Without `animate` it stands still.'
};

/** Where the colours of `color` come from. */
const ROLES =
    ' For `color` the app also imports `@guebbit/css-ui/dist/roles.css`, once, and its theme gives each role its colours: `--primary: 0 188 212`.';

/**
 * The lines about motion, then "Import": the import line and the css files. The page goes on with
 * the shortest code.
 *
 * @param folder - of the page
 * @param components - its API data
 * @param code - the code under the block, see {@link startCodeOf}
 */
export const importBlock = (
    { components: members }: SiteFolder,
    components: ApiComponent[],
    code = ''
): string => {
    const names = [
        ...new Set([
            ...members.map(({ name }) => name),
            ...[...code.matchAll(COMPONENT)].map(([, name]) => name)
        ])
    ];
    const functions = [...new Set(code.match(HOST_FUNCTION))];
    const files = cssFilesOf(names);
    // The private fixture: no app can import it.
    if (files.length === 0) return '';
    const motions = components.flatMap(({ props }) =>
        props
            .filter(({ name }) => name === 'animate')
            .map(({ unset = '' }) => MOTION[unset])
            .filter((line) => line !== undefined)
    );
    const hasColor = components.some(({ props }) => props.some(({ name }) => name === 'color'));
    return [
        ...motions,
        '## Import',
        [
            '```ts',
            importLine('import', [...names, ...functions], '@guebbit/vue-ui'),
            ...files.map((file) => `import '${file}';`),
            '```'
        ].join('\n'),
        `[The resolver](/guide/resolver) writes the components and the css for you${
            functions.length > 0
                ? `, but no function: import ${functions.map((name) => `\`${name}\``).join(', ')} yourself`
                : ''
        }.${hasColor ? ROLES : ''}`
    ].join('\n\n');
};
