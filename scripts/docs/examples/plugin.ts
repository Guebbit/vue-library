/**
 * @module
 * The region loader: a Vite plugin that turns one region of an example file into a component. It
 * runs in Vite 8 (the tests, the browser page) and in VitePress's Vite 5.
 *
 * It only answers the region's source; whoever compiles it sets `whitespace: 'preserve'`, or
 * neighbours on separate lines lose the gap between them.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { EXAMPLES, listExamples, parseExample, titleOf } from './read.ts';

/** The module that lists every example. */
const VIRTUAL = 'virtual:vue-ui-examples';

/** Its resolved id: the leading zero byte keeps other plugins away. https://vite.dev/guide/api-plugin.html#virtual-modules-convention */
const RESOLVED = `\0${VIRTUAL}`;

/** An example file, or one region of it: the third group. */
const EXAMPLE_PATH = /^(.*\/docs\/examples\/[^/]+\/[^/.]+)(?:\.([^/.]+))?\.vue$/;

/** An example file and the region a path asks for. */
interface Asked {
    file: string;
    region: string | undefined;
}

/** How the loader treats an example's own `<style>`. */
export interface ExampleRegionsOptions {
    /** `keep` (default): a `<style>` stays in the component. `apart`: only in the virtual list. */
    style?: 'keep' | 'apart';
}

/** Reads a path; `undefined` when it leads to no example file that exists. */
const readPath = (id: string): Asked | undefined => {
    const match = EXAMPLE_PATH.exec(id) as (string | undefined)[] | null;
    if (!match) return undefined;
    const file = `${match[1]}.vue`;
    return existsSync(file) ? { file, region: match[2] } : undefined;
};

/** The file with one region in its template, and without its styles if they are kept apart. */
const regionSource = ({ file, region }: Asked, style: 'keep' | 'apart'): string => {
    const source = readFileSync(file, 'utf8');
    const { start, end, regions, styles } = parseExample(source, file);
    const found = regions.find(({ name }) => name === region);
    if (region !== undefined && !found) {
        const names = regions.map(({ name }) => name).join(', ') || 'none';
        throw new Error(`${file} has no region "${region}". Its regions: ${names}`);
    }
    // From the end of the file to its start, so that no cut moves the next one.
    return [
        ...(style === 'apart' ? styles.map((block) => ({ ...block, text: '' })) : []),
        ...(found ? [{ start, end, text: found.text }] : [])
    ]
        .toSorted((a, b) => b.start - a.start)
        .reduce((text, cut) => text.slice(0, cut.start) + cut.text + text.slice(cut.end), source);
};

/** The source of the virtual module. */
const listSource = (): string => {
    const entries = listExamples().flatMap((example) => {
        const at = path.posix.join(EXAMPLES, example.folder, example.file);
        const named = example.regions.map(({ name }) => name).filter((name) => name !== '');
        return ['', ...named].map(
            (region) =>
                `${JSON.stringify(titleOf(example, region))}: { style: ${JSON.stringify(example.style)}, load: () => import(${JSON.stringify(`${at}${region && `.${region}`}.vue`)}) }`
        );
    });
    return `export const examples = {\n${entries.join(',\n')}\n};\n`;
};

/**
 * Answers `docs/examples/<folder>/<file>.<region>.vue` and `virtual:vue-ui-examples`. An unknown
 * region stops the build. A new example file needs a restart of a running dev server.
 *
 * @param options - what happens to an example's own style
 */
export const exampleRegions = ({ style = 'keep' }: ExampleRegionsOptions = {}): Plugin => {
    let root = '';

    return {
        name: 'vue-ui:example-regions',
        // Before the Vue plugin and Vite's own file lookup: a region is no file.
        enforce: 'pre',

        configResolved(config) {
            ({ root } = config);
        },

        resolveId(id, importer) {
            if (id === VIRTUAL) return RESOLVED;
            const [plain, query] = id.split('?', 2) as [string, string | undefined];
            // A path as written, as the dev server sends it to the browser, or relative.
            const candidates = plain.startsWith('.')
                ? importer
                    ? [path.resolve(path.dirname(importer.split('?', 1)[0]), plain)]
                    : []
                : [plain.replace(/^\/@fs(?=\/)/, ''), path.join(root, plain)];
            const found = candidates.find((candidate) => readPath(candidate)?.region !== undefined);
            return found && (query === undefined ? found : `${found}?${query}`);
        },

        load(id) {
            if (id === RESOLVED) return listSource();
            const asked = readPath(id);
            if (!asked || (asked.region === undefined && style === 'keep')) return undefined;
            this.addWatchFile(asked.file);
            return regionSource(asked, style);
        },

        handleHotUpdate({ file, server }) {
            if (!EXAMPLE_PATH.test(file)) return undefined;
            const shown = [...server.moduleGraph.idToModuleMap]
                .filter(([id]) => id === RESOLVED || readPath(id.split('?', 1)[0])?.file === file)
                .map(([, module]) => module);
            // The whole file alone: the Vue plugin updates that one in place.
            if (shown.every(({ id }) => id?.split('?', 1)[0] === file)) return undefined;
            for (const module of shown) server.moduleGraph.invalidateModule(module);
            server.ws.send({ type: 'full-reload' });
            return [];
        }
    };
};
