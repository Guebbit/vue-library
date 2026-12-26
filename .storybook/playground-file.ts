/**
 * @module
 * The playground file of a component as a story: the same file, with its component drawn through
 * `StorySubject`, which takes the content of each slot as a text.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'vue/compiler-sfc';
import type { ApiComponent, ApiFile, PropGroup } from '../scripts/docs/api/types.ts';
import { ROOT } from '../scripts/docs/repo-references.ts';
import { listFolders, playgroundFile } from '../scripts/docs/sources.ts';
import { groupsOf, readPlaygroundOf } from '../docs/.vitepress/theme/markdown/playground.ts';
import type { PlaygroundSource } from '../docs/.vitepress/theme/playground/print.ts';

/** What the browser needs of a playground. */
export interface PlaygroundData {
    component: ApiComponent;
    /** The group of each prop. */
    groups: Record<string, PropGroup>;
    source: PlaygroundSource;
    /** Slot, then the content the file gives it. */
    slots: Record<string, string>;
    /** What `source.after` holds before and after those contents. */
    frame: { open: string; close: string };
}

/** A node of a parsed template: only what is read here. */
interface Node {
    type: number;
    tag?: string;
    isSelfClosing?: boolean;
    loc: { start: { offset: number }; end: { offset: number }; source: string };
    props?: {
        type: number;
        name: string;
        rawName?: string;
        exp?: { content: string };
        loc: { source: string };
        arg?: { content: string };
    }[];
    children?: Node[];
}

/** Takes the indentation all lines share off a text. */
const unindent = (text: string): string => {
    const lines = text
        .replace(/^(?:[ \t]*\n)+/, '')
        .trimEnd()
        .split('\n');
    const depths = lines.filter((line) => line.trim()).map((line) => line.search(/\S/));
    // The first line may stand on the line of the tag.
    const depth = Math.min(...(depths.length > 1 && depths[0] === 0 ? depths.slice(1) : depths));
    return lines
        .map((line) => line.slice(Math.min(depth, line.search(/\S|$/))))
        .join('\n')
        .trim();
};

/** The element with `v-bind="values"`. */
const findSubject = (nodes: Node[]): Node | undefined => {
    for (const node of nodes) {
        const isIt = node.props?.some(
            (prop) =>
                prop.type === 7 &&
                prop.name === 'bind' &&
                !prop.arg &&
                prop.exp?.content === 'values'
        );
        const found = isIt ? node : findSubject(node.children ?? []);
        if (found) return found;
    }
    return undefined;
};

/** The file taken apart at its component. */
const dissect = (text: string) => {
    const { descriptor } = parse(text, { sourceMap: false });
    const subject = findSubject(descriptor.template!.ast!.children as Node[])!;
    const children = subject.children ?? [];
    const slots: Record<string, string> = {};
    const rest: string[] = [];
    for (const child of children) {
        const slot = child.props?.find((prop) => prop.type === 7 && prop.name === 'slot');
        if (child.tag === 'template' && slot)
            slots[slot.arg?.content ?? 'default'] = unindent(
                (child.children ?? []).map((one) => one.loc.source).join('')
            );
        else rest.push(child.loc.source);
    }
    const own = unindent(rest.join(''));
    if (own) slots.default = own;
    return { descriptor, subject, children, slots };
};

/** Where the components are, and their API data. */
const site = {
    folders: listFolders(),
    readApi: (folder: string): ApiFile =>
        JSON.parse(
            readFileSync(path.join(ROOT, `docs/generated/api/${folder}.json`), 'utf8')
        ) as ApiFile
};

/** The name of the component a playground file shows. */
const componentOf = (folder: string, file: string): string =>
    site.folders
        .find((one) => one.folder === folder)!
        .components.map(({ name }) => name)
        .find((name) => playgroundFile(folder, name) === file)!;

/** What the browser gets beside the file. */
export const readPlaygroundData = (file: string): PlaygroundData => {
    const folder = path.basename(path.dirname(file));
    const api = site.readApi(folder);
    const name = componentOf(folder, path.basename(file, '.vue'));
    const source = readPlaygroundOf(api, name);
    const { subject, children, slots } = dissect(readFileSync(file, 'utf8'));
    const { after } = source;
    // `after` starts behind `v-bind="values"`; the children end where the closing tag starts.
    const text = subject.loc.source;
    const inTag = text.slice(text.indexOf('v-bind="values"') + 'v-bind="values"'.length);
    const first = children.at(0)?.loc.start.offset;
    const openLength =
        first === undefined
            ? inTag.search(/\s*\/?>/)
            : first - (subject.loc.end.offset - inTag.length);
    const component = api.components.find((one) => one.name === name)!;
    return {
        component,
        groups: groupsOf(component, site),
        source,
        slots,
        frame: {
            open: after.slice(0, openLength).trimEnd().replace(/>$/, ''),
            close: after.slice(inTag.length)
        }
    };
};

/** The component file of the story. */
export const storyView = (file: string, runtime: string): string => {
    const text = readFileSync(file, 'utf8');
    const { descriptor, subject } = dissect(text);
    const { start, end } = subject.loc;
    const tag = subject.tag!;
    const attributes = subject.props!.map((prop) => prop.loc.source).join(' ');
    const drawn = `<StorySubject :of="${tag}" :texts="slotTexts" ${attributes} />`;
    const script = descriptor.scriptSetup!;
    const edited = `import { StorySubject } from ${JSON.stringify(runtime)};\n${script.content.replace(/defineProps<\{\s*values:/, 'defineProps<{ slotTexts: Record<string, string>; values:')}`;
    return `${text.slice(0, script.loc.start.offset)}${edited}${text.slice(script.loc.end.offset, start.offset)}${drawn}${text.slice(end.offset)}`;
};
