/**
 * @module
 * The stories of a page: one for each `<Demo>` and `<Playground>`, under the name of the heading
 * above it. The docs link to these ids and Storybook is built from them: this is the one place that
 * makes them.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { storyNameFromExport, toId } from 'storybook/internal/csf';
import { EXAMPLES, readExample } from '../../../../scripts/docs/examples/read.ts';
import { kebab, listFolders, playgroundFile } from '../../../../scripts/docs/sources.ts';
import { type PageTag, readTags } from '../markdown/tags.ts';

/** One story. */
export interface PageStory {
    /** `button--tonal`. */
    id: string;
    exportName: string;
    /** What the sidebar calls it. */
    label: string;
    kind: 'demo' | 'playground';
    /** The example file. */
    file: string;
    /** The regions a demo asks for; all of them without it. */
    only: string[] | undefined;
    /** The component of a playground. */
    of: string | undefined;
    min: string | undefined;
    wide: boolean;
}

/** The pages that have stories: `components/button`. */
const PAGE = /(?:^|\/)(components|recipes|guide)\/([a-z\d-]+)\.md$/;

/** One page. */
export interface StoryPage {
    group: string;
    name: string;
    /** The first half of its stories' ids: `button`, `guide-forms`. */
    metaId: string;
    /** Where the site has it: `components/button`. */
    address: string;
}

/**
 * The page behind a path.
 *
 * @param file - `components/button.md`, or a longer path to it
 */
export const pageOf = (file: string): StoryPage | undefined => {
    const [, group, name] = PAGE.exec(file.replaceAll('\\', '/')) ?? [];
    if (!name) return undefined;
    const metaId = group === 'components' ? name : `${group.replace(/s$/, '')}-${name}`;
    return { group, name, metaId, address: `${group}/${name}` };
};

const singular = (word: string): string => word.toLowerCase().replace(/s$/, '');

/** What a name says of a file, not of what is seen. */
const FILE_WORDS = new Set(
    'default example look more our regular simple state variant vue'.split(' ')
);

/** The words of a name or a caption that its heading does not say yet. */
const newWords = (text: string, heading: string): string => {
    const said = new Set(heading.split(' ').map((word) => singular(word)));
    const words = text.split(/[ -]/);
    const isNew = (word: string): boolean =>
        !said.has(singular(word)) && !FILE_WORDS.has(singular(word)) && !/^\d*$/.test(word);
    // A caption is a sentence: it stays whole.
    if (text.includes(' ')) return words.some((word) => isNew(word)) ? text : '';
    return words.filter((word) => isNew(word)).join(' ');
};

/** A story before it has a name. */
type Unnamed = Omit<PageStory, 'label'>;

/**
 * What tells a story from the others under its heading: `sizes-icons` under "Sizes" says "icons". A
 * demo of some regions, and one whose name says nothing, is told by the first region that does.
 */
const secondHalf = ({ kind, file, only }: Unnamed, slug: string, heading: string): string => {
    const shown = kind === 'demo' && existsSync(file) ? readExample(file).regions : [];
    const captions = shown
        .filter(({ name }) => !only || only.includes(name))
        .toSorted((one, other) => (only ? only.indexOf(one.name) - only.indexOf(other.name) : 0))
        .map(({ caption }) => caption);
    const names = only ? [...captions, slug] : [slug, ...captions];
    return names.map((name) => newWords(name, heading)).find((words) => words !== '') ?? '';
};

const camel = (slug: string): string =>
    slug.replaceAll(/-+(\w)/g, (_, letter: string) => letter.toUpperCase());

/** `button/button-tonal-default` on the page `button` to `tonal`. */
const slugOf = (example: string, page: string): string => {
    const file = example.split('/', 2)[1].replace(/-default$/, '');
    if (file === page) return 'example';
    return file.startsWith(`${page}-`) ? file.slice(page.length + 1) : file;
};

/** What a tag shows: its example, a first slug and the name of the heading. */
const subjectOf = ({ name, attributes, heading }: PageTag, page: string) => {
    const { name: example = '', of = '' } = attributes as Record<string, string | undefined>;
    if (name === 'Demo')
        return {
            kind: 'demo' as const,
            example,
            own: slugOf(example, page),
            heading: heading || 'Overview'
        };
    const folder =
        listFolders().find(({ components }) => components.some((one) => one.name === of))?.folder ??
        '';
    return {
        kind: 'playground' as const,
        example: `${folder}/${playgroundFile(folder, of)}`,
        own: `playground-${kebab(of.slice(2))}`,
        heading: `Playground: ${of}`
    };
};

/**
 * The stories of a page, in its order.
 *
 * @param file - its path
 * @param source - its Markdown
 */
export const storiesOf = (file: string, source: string): PageStory[] => {
    const page = pageOf(file);
    if (!page) return [];
    const used = new Map<string, number>();
    const stories = readTags(source)
        .filter(({ name }) => name !== 'Api')
        .map((tag) => {
            const { kind, example, own, heading } = subjectOf(tag, page.name);
            const { of, only, min, wide } = tag.attributes as Record<string, string | undefined>;
            const times = (used.get(own) ?? 0) + 1;
            used.set(own, times);
            const slug = times > 1 ? `${own}-${times}` : own;
            const exportName = camel(slug);
            return {
                own,
                exportName,
                heading,
                id: toId(page.metaId, storyNameFromExport(exportName)),
                kind,
                file: path.posix.join(EXAMPLES, `${example}.vue`),
                only: only?.split(',').map((part) => part.trim()),
                of,
                min,
                wide: Boolean(wide)
            };
        });
    return stories.map(({ heading, own, ...story }) => {
        const isAlone = stories.filter((other) => other.heading === heading).length === 1;
        // `group` under "Group" is the one the heading speaks of.
        const said = new Set(heading.split(' ').map((word) => singular(word)));
        const isPlain = !story.only && own.split('-').every((word) => said.has(singular(word)));
        const half = isAlone || isPlain ? '' : secondHalf(story, own, heading);
        return { ...story, label: half === '' ? heading : `${heading}: ${half}` };
    });
};
