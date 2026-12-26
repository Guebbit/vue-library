/**
 * @module
 * `<Playground of="UiButton" />`: the live component with a control for each prop.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { EXAMPLES } from '../../../../scripts/docs/examples/read.ts';
import { ROOT } from '../../../../scripts/docs/repo-references.ts';
import { playgroundFile } from '../../../../scripts/docs/sources.ts';
import type { ApiComponent, ApiFile, PropGroup } from '../../../../scripts/docs/api/types.ts';
import { drawnOptions, groupOf } from '../playground/rule.ts';
import type { PageContext, PageSources } from './context.ts';
import { dataAttribute } from './html.ts';
import { cssFilesOf } from './import-block.ts';
import { readPlayground } from './playground-source.ts';
import type { PlaygroundSource } from '../playground/print.ts';
import type { TagAttributes } from './tags.ts';

/** The names `src/index.ts` exports, types among them. */
const exportedNames = (): Set<string> =>
    new Set(readFileSync(path.join(ROOT, 'src/index.ts'), 'utf8').match(/\b[A-Z]\w*/g));

/** Its example file and the `controls` file beside it. */
const filesOf = (folder: string, name: string): string[] =>
    [`${playgroundFile(folder, name)}.vue`, 'controls.ts'].map((entry) =>
        path.posix.join(EXAMPLES, folder, entry)
    );

/**
 * The example file of a component's playground, taken apart.
 *
 * @param api - of its folder
 * @param name - of the component
 * @throws {Error} when a file it needs is missing, or its code cannot be printed
 */
export const readPlaygroundOf = (api: ApiFile, name: string): PlaygroundSource => {
    const { folder, types, components } = api;
    const component = components.find((entry) => entry.name === name)!;
    const [example, controls] = filesOf(folder, name);
    for (const needed of [example, controls])
        if (!existsSync(needed))
            throw new Error(`there is no docs/examples/${folder}/${path.basename(needed)}`);
    const [text, settings] = [example, controls].map((entry) => readFileSync(entry, 'utf8'));
    // Every component either file names: a sample may be one.
    const names = [...new Set<string>(`${text}${settings}`.match(/\bUi[A-Z]\w*/g))];
    try {
        const read = readPlayground(text, component, settings);
        const exported = exportedNames();
        // A generic type has no table under "Types", and a sample may still name it.
        const inSamples = (JSON.stringify(read.functions).match(/\b[A-Z]\w*/g) ?? []).filter(
            (name) => exported.has(name)
        );
        return {
            ...read,
            styles: Object.fromEntries(
                names
                    .map((one): [string, string[]] => [one, cssFilesOf([one])])
                    .filter(([, files]) => files.length > 0)
            ),
            types: [...new Set([...types.map((type) => type.name), ...inSamples])]
        };
    } catch (error) {
        throw new Error(
            `docs/examples/${folder}/${path.basename(example)}: ${(error as Error).message}`,
            {
                cause: error
            }
        );
    }
};

/** The components of a site. */
type SiteApi = Pick<PageSources, 'folders' | 'readApi'>;

/** What each site draws: reading all of its components once is enough for all of its pages. */
const drawnBySite = new WeakMap<SiteApi, ReadonlySet<string>>();

/** The options css-ui draws in any component of the site. */
const drawnOf = (sources: SiteApi): ReadonlySet<string> => {
    const drawn =
        drawnBySite.get(sources) ??
        drawnOptions(sources.folders.flatMap(({ folder }) => sources.readApi(folder).components));
    drawnBySite.set(sources, drawn);
    return drawn;
};

/**
 * The group of each prop of a component.
 *
 * @param component - from the API data
 * @param sources - of the site
 */
export const groupsOf = (component: ApiComponent, sources: SiteApi): Record<string, PropGroup> =>
    Object.fromEntries(
        component.props.map((prop) => [prop.name, groupOf(prop, component, drawnOf(sources))])
    );

/**
 * The playground of one component.
 *
 * @param attributes - of the tag
 * @param context - of the page
 * @throws {Error} when a file it needs is missing, or its code cannot be printed
 */
export const expandPlayground = (
    { of: name }: TagAttributes,
    { sources, imports, isSearch, nextStory }: PageContext
): string => {
    const folder = sources.folders.find(({ components }) =>
        components.some((component) => component.name === name)
    )?.folder;
    if (!folder) throw new Error(`there is no component "${String(name)}"`);
    // Nothing to read in it, and its file need not be opened.
    if (isSearch) return '';

    const api = sources.readApi(folder);
    const component = api.components.find((entry) => entry.name === name)!;
    const [example, controls] = filesOf(folder, component.name);
    const source = readPlaygroundOf(api, component.name);
    return [
        `<LivePlayground :view="${imports.add(example)}"`,
        `:settings="${imports.add(controls)}['${component.name}']"`,
        `story="${nextStory()}"`,
        dataAttribute('component', component),
        dataAttribute('groups', groupsOf(component, sources)),
        `${dataAttribute('source', source)} />`
    ].join(' ');
};
