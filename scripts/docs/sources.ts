/**
 * @module
 * Which folders the docs show and where their components are. Generator, tables, source tabs and
 * the checks of the pages all ask here.
 */
import { componentMap } from '../../src/generated/component-map.ts';
import {
    type CssUiFolder,
    type CssUiLevel,
    cssUiLevels
} from '../../src/generated/css-ui-levels.ts';
import type { Level } from './api/types.ts';

/** One component and its two files, by their paths from the repo root. */
export interface SiteComponent {
    name: string;
    source: string;
    options: string;
}

/** One css-ui folder we have components for. */
export interface SiteFolder {
    folder: string;
    level: Level;
    /** In the order of the component map. */
    components: SiteComponent[];
}

/** css-ui's word for a level, and ours for one component of it. */
const LEVELS = {
    atoms: 'atom',
    molecules: 'molecule',
    organisms: 'organism'
} as const satisfies Record<CssUiLevel, Level>;

/**
 * The private fixture: the one entry that is not in the component map. It draws css-ui's `button`,
 * so it has that level. Its page is `docs/library/fixture.md`.
 */
export const FIXTURE: SiteFolder = {
    folder: 'fixture',
    level: 'atom',
    components: [
        {
            name: 'UiFixture',
            source: 'src/internal/fixture/UiFixture.tsx',
            options: 'src/internal/fixture/UiFixture.options.ts'
        }
    ]
};

/**
 * Every folder that has a component, sorted, and the fixture first.
 *
 * @param map - the component map; given by tests only
 */
export const listFolders = (
    map: Readonly<Record<string, { folder: CssUiFolder }>> = componentMap
): SiteFolder[] => {
    const folders = new Map<CssUiFolder, SiteComponent[]>();
    for (const [name, { folder }] of Object.entries(map)) {
        const file = `src/components/${folder}/${name}`;
        folders.set(folder, [
            ...(folders.get(folder) ?? []),
            { name, source: `${file}.tsx`, options: `${file}.options.ts` }
        ]);
    }
    return [
        FIXTURE,
        ...[...folders]
            .toSorted(([first], [second]) => (first < second ? -1 : 1))
            .map(([folder, components]) => ({
                folder,
                level: LEVELS[cssUiLevels[folder]],
                components
            }))
    ];
};

/** `card-fan` to `CardFan`. */
const pascal = (text: string): string =>
    text
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('');

/** `RadioGroup` to `radio-group`. */
export const kebab = (text: string): string =>
    text.replaceAll(/(?<=[a-z\d])(?=[A-Z])/g, '-').toLowerCase();

/**
 * The example file behind the controls of a component, without `.vue`: `vue-playground` for the
 * one named after its folder, `vue-playground-switch` for `UiInputChoiceSwitch`.
 *
 * @param folder - its folder
 * @param name - the component
 */
export const playgroundFile = (folder: string, name: string): string => {
    const main = `Ui${pascal(folder)}`;
    const member = name.startsWith(main) ? name.slice(main.length) : name.slice(2);
    return ['vue-playground', kebab(member)].filter(Boolean).join('-');
};

/** The address of css-ui's own page. Its site is not hosted, so this is the file. */
const CSS_UI_PAGES = 'https://github.com/Guebbit/css-ui/blob/main/docs/components';

/**
 * css-ui's page of a folder; `undefined` for the fixture, which css-ui does not have.
 *
 * @param folder - the folder
 */
export const cssUiPage = (folder: string): string | undefined =>
    Object.hasOwn(cssUiLevels, folder)
        ? `${CSS_UI_PAGES}/${cssUiLevels[folder as CssUiFolder]}/${folder}.md`
        : undefined;
