/**
 * @module
 * Makes stories from the pages of the docs: the indexer tells Storybook which there are, the Vite
 * plugin serves the module behind each page. Nothing is written to disk.
 * https://storybook.js.org/docs/api/main-config/main-config-indexers
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Indexer } from 'storybook/internal/types';
import type { Plugin } from 'vite';
import { pageOf, type PageStory, storiesOf } from '../docs/.vitepress/theme/demo/stories.ts';
import { sidebarOf } from '../scripts/docs/catalog/navigation.ts';
import { readPages } from '../scripts/docs/catalog/pages.ts';
import type { Catalog } from '../scripts/docs/catalog/types.ts';
import { readExample } from '../scripts/docs/examples/read.ts';
import { ROOT } from '../scripts/docs/repo-references.ts';
import { readPlaygroundData, storyView } from './playground-file.ts';

/** The pages with stories. */
const PAGE = /[\\/]docs[\\/](?:components|recipes|guide)[\\/][a-z\d-]+\.md$/;

/** The `<style>` of a page, as a stylesheet of its own. */
const STYLE = '?page-style&lang.css';

/** Stands for a playground file made ready for a story. No such file exists. */
const VIEW = '.story.vue';

const RUNTIME = path.join(ROOT, '.storybook/runtime');

/** Every page as the docs' own sidebar has it, by its address: the title of its stories. */
const titles = new Map(
    sidebarOf(
        JSON.parse(readFileSync(path.join(ROOT, 'docs/generated/catalog.json'), 'utf8')) as Catalog,
        {
            guide: readPages(path.join(ROOT, 'docs/guide')),
            recipes: readPages(path.join(ROOT, 'docs/recipes')),
            library: []
        }
    ).flatMap(({ text: group, items }) =>
        items.map(({ text, link }) => [link.slice(1), `${group}/${text}`])
    )
);

const titleOf = (address: string): string => titles.get(address) ?? address;

const order = [...titles.values()];

/** The order of the docs' sidebar. In a page the stories stay as they stand there. */
export const compareStories = (first: { title: string }, second: { title: string }): number =>
    order.indexOf(first.title) - order.indexOf(second.title);

/** https://storybook.js.org/docs/api/main-config/main-config-indexers#indexer */
export const pageIndexer: Indexer = {
    test: PAGE,
    // eslint-disable-next-line @typescript-eslint/require-await -- the type asks for a promise
    createIndex: async (file, { makeTitle }) => {
        const page = pageOf(file)!;
        return storiesOf(file, readFileSync(file, 'utf8')).map(({ exportName, label, kind }) => ({
            type: 'story' as const,
            importPath: file,
            exportName,
            name: label,
            title: makeTitle(titleOf(page.address)),
            metaId: page.metaId,
            tags: [kind]
        }));
    }
};

const json = (value: unknown): string => JSON.stringify(value);

/** The script of an example; `''` where it says nothing but the imports. */
const scriptOf = (source: string): string => {
    const script = /<script setup[\s\S]*?<\/script>/.exec(source)?.[0] ?? '';
    return /^<script[^>]*>\s*(?:import[^;]*;\s*)*<\/script>$/.test(script) ? '' : script;
};

/** A demo: its regions as components, each with its code. */
const demoSource = (
    { exportName, label, file, only, min, wide }: PageStory,
    imports: string[]
): string => {
    const { regions, source } = readExample(file);
    const base = file.replace(/\.vue$/, '');
    const shown = only
        ? only.map((name) => regions.find((region) => region.name === name)!)
        : regions;
    const parts = shown.map(({ name, caption, template }, index) => {
        const view = `view_${exportName}_${index}`;
        imports.push(`import ${view} from ${json(`${base}${name && `.${name}`}.vue`)};`);
        return `{ view: ${view}, ...${json({ region: name, caption, template })} }`;
    });
    const records = path.join(path.dirname(file), 'exceptions.ts');
    const exceptions = existsSync(records)
        ? `exceptions_${path.basename(path.dirname(file)).replaceAll('-', '_')}`
        : '[]';
    if (exceptions !== '[]') imports.push(`import ${exceptions} from ${json(records)};`);
    const data = {
        name: label,
        file: path.basename(base),
        source,
        script: scriptOf(source),
        regions: regions.length,
        min,
        wide
    };
    return `demoStory([${parts.join(', ')}], ${json(data)}, ${exceptions})`;
};

/** A playground: its component with a control for each prop, slot and variable. */
const playgroundSource = (
    { exportName, label, file, of }: PageStory,
    imports: string[]
): string => {
    const controls = `controls_${path.basename(path.dirname(file)).replaceAll('-', '_')}`;
    imports.push(
        `import view_${exportName} from ${json(`${file.slice(0, -'.vue'.length)}${VIEW}`)};`,
        `import ${controls} from ${json(path.join(path.dirname(file), 'controls.ts'))};`
    );
    return `playgroundStory(view_${exportName}, ${controls}[${json(of)}], ${json(readPlaygroundData(file))}, ${json(label)})`;
};

/** The module of stories of one page. */
const pageSource = (file: string): string => {
    const page = pageOf(file)!;
    const imports: string[] = [];
    const stories = storiesOf(file, readFileSync(file, 'utf8')).map(
        (story) =>
            `export const ${story.exportName} = ${story.kind === 'demo' ? demoSource(story, imports) : playgroundSource(story, imports)};`
    );
    const meta = {
        id: page.metaId,
        title: titleOf(page.address),
        parameters: { pageClass: `page-${page.name}` }
    };
    return [
        `import ${json(file + STYLE)};`,
        `import { demoStory } from ${json(`${RUNTIME}/demo-story.ts`)};`,
        `import { playgroundStory } from ${json(`${RUNTIME}/playground-story.ts`)};`,
        ...new Set(imports),
        `export default ${json(meta)};`,
        ...stories
    ].join('\n');
};

/** The path of one of our addresses, as Vite writes it. */
const plainPath = (id: string): string => id.replace(/^\/@fs(?=\/)/, '');

/** The playground file behind the address of a story's component. */
const playgroundOf = (id: string): string | undefined => {
    const file = plainPath(id).replace(/\.story\.vue$/, '.vue');
    return id.endsWith(VIEW) && existsSync(file) ? file : undefined;
};

/** Serves the modules the indexer names. Goes before `exampleRegions`. */
export const docsPages = (): Plugin => ({
    name: 'vue-ui:docs-pages',
    enforce: 'pre',
    resolveId(id) {
        if (id.endsWith(STYLE)) return plainPath(id);
        const from = [id, path.join(ROOT, id)].find((one) => playgroundOf(one));
        return from && plainPath(from);
    },
    load(id) {
        if (id.endsWith(STYLE)) {
            const page = readFileSync(id.slice(0, -STYLE.length), 'utf8');
            return /^<style>([\s\S]*?)<\/style>/m.exec(page)?.[1] ?? '';
        }
        if (PAGE.test(id)) {
            const files = storiesOf(id, readFileSync(id, 'utf8')).flatMap(({ file }) => [
                file,
                path.join(path.dirname(file), 'controls.ts')
            ]);
            for (const one of new Set([id, ...files])) if (existsSync(one)) this.addWatchFile(one);
            return pageSource(id);
        }
        const file = playgroundOf(id);
        if (!file) return undefined;
        this.addWatchFile(file);
        return storyView(file, `${RUNTIME}/story-subject.ts`);
    }
});
