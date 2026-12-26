/**
 * @module
 * Reads the example files of `docs/examples`: what kind each is, its regions, its style. The docs'
 * code tabs, the region loader (`plugin.ts`) and every comparison with css-ui go through here, so
 * all of them agree on what an example is.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'vue/compiler-sfc';
import { type CssUiLevel, cssUiLevels } from '../../../src/generated/css-ui-levels.ts';
import { ROOT } from '../repo-references.ts';

/** Where the examples are. */
export const EXAMPLES = path.join(ROOT, 'docs/examples');

/** What an example is for: `compared` reproduces a css-ui file, the others say it by their name. */
export type ExampleKind = 'compared' | 'ours' | 'vue' | 'playground';

/** One example file. */
export interface ExampleFile {
    /** `button`. */
    folder: string;
    /** `button-tonal-default`. */
    file: string;
    kind: ExampleKind;
    /**
     * In source order. One with the name `''` stands for a file without regions. `caption` is what
     * the docs write under it: its name, unless the region gives another.
     */
    regions: { name: string; caption: string; template: string }[];
    /** The whole file without its region comments. */
    source: string;
    /** The css of its `<style>`, or `''`. */
    style: string;
}

/** Example folders css-ui has no component for: the private fixture and the recipes. */
const OWN_FOLDERS: Partial<Record<string, CssUiLevel>> = {
    fixture: 'atoms',
    'account-settings': 'organisms',
    'button-social': 'molecules',
    'card-stats-team': 'organisms',
    'ticket-shop': 'organisms',
    'trip-form': 'organisms'
};

/** Every example folder there may be, with its level. */
const LEVELS: Partial<Record<string, CssUiLevel>> = { ...cssUiLevels, ...OWN_FOLDERS };

/** One region with its two comments: its name, the caption after a colon, its content. */
const REGION =
    /<!-- #region (?<name>[^\s:]+)(?:: (?<caption>[^\n[\]]+?))? -->(?<text>[\s\S]*?)<!-- #endregion \1 -->/g;

/** A line that holds a region comment and nothing else. */
const REGION_LINE = /^[ \t]*<!-- #(?:end)?region .*-->[ \t]*\n/gm;

/** The template of an example file and its regions, by their place in the text. */
export interface ExampleTemplate {
    start: number;
    end: number;
    /** `text` is the region as it stands in the file, line breaks around it included. */
    regions: { name: string; caption: string; text: string }[];
    /** Each `<style>` block, tags included, and its css. */
    styles: { start: number; end: number; css: string }[];
}

/**
 * The css-ui folder an example folder reproduces: its own, but for the fixture, which draws
 * css-ui's `button`.
 *
 * @param folder - a folder of `docs/examples`
 */
export const referenceFolder = (folder: string): string =>
    folder === 'fixture' ? 'button' : folder;

/**
 * The level of an example folder.
 *
 * @param folder - a folder of `docs/examples`
 * @throws {Error} when neither css-ui nor this repo has a folder of that name
 */
export const levelOf = (folder: string): CssUiLevel => {
    const level = LEVELS[folder];
    if (!level) throw new Error(`docs/examples/${folder}: css-ui has no component "${folder}"`);
    return level;
};

/**
 * The folder a css-ui example file belongs to: the longest folder name its own name starts with.
 *
 * @param file - the file's name without `.html`
 */
export const folderOf = (file: string): string | undefined =>
    Object.keys(LEVELS)
        .filter((folder) => file.startsWith(folder))
        .toSorted((a, b) => b.length - a.length)
        .at(0);

/** What the name of a file says it is. */
const kindOf = (file: string): ExampleKind => {
    if (/^vue-playground(?:-|$)/.test(file)) return 'playground';
    if (file.startsWith('vue-')) return 'vue';
    return file.startsWith('ours-') ? 'ours' : 'compared';
};

/** Takes the indentation all lines share off a text, and the empty lines around it. */
const unindent = (text: string): string => {
    const lines = text
        .replace(/^(?:[ \t]*\n)+/, '')
        .trimEnd()
        .split('\n');
    const depth = Math.min(
        ...lines.filter((line) => line.trim() !== '').map((line) => line.search(/\S/))
    );
    return lines.map((line) => line.slice(depth)).join('\n');
};

/**
 * Finds the template, the regions and the styles in the text of an example file.
 *
 * @param source - the file's text
 * @param name - its path, for the messages
 * @throws {Error} when the file breaks a rule of the examples
 */
export const parseExample = (source: string, name: string): ExampleTemplate => {
    const { descriptor, errors } = parse(source, { filename: name });
    const [error] = errors;
    if (errors.length > 0) throw new AggregateError(errors, `${name}: ${error.message}`);
    const { template, styles } = descriptor;
    if (!template) throw new Error(`${name} has no <template>`);
    if (styles.some(({ scoped, lang, src }) => [scoped, lang, src].some(Boolean)))
        throw new Error(`${name}: its <style> must be plain css, neither \`scoped\` nor \`lang\``);

    const { start, end } = template.loc;
    const text = source.slice(start.offset, end.offset);
    const regions = [...text.matchAll(REGION)].map(({ groups }) => {
        const { name, caption = name, text: content } = groups as Record<string, string>;
        return { name, caption, text: content };
    });
    const outside = text.replaceAll(REGION, '').trim();
    if (outside.includes('#region') || outside.includes('#endregion'))
        throw new Error(`${name}: a region comment has no partner of the same name`);
    if (regions.length > 0 && outside !== '')
        throw new Error(`${name} has markup outside its regions: ${outside.slice(0, 60)}`);
    return {
        start: start.offset,
        end: end.offset,
        regions,
        styles: styles.map(({ loc, content }) => ({
            start: source.lastIndexOf('<style', loc.start.offset),
            end: source.indexOf('>', loc.end.offset) + 1,
            css: content
        }))
    };
};

/**
 * Reads one example file.
 *
 * @param file - its path
 * @throws {Error} when it breaks a rule of the examples
 */
export const readExample = (file: string): ExampleFile => {
    const source = readFileSync(file, 'utf8');
    const { start, end, regions, styles } = parseExample(source, file);
    const name = path.basename(file, '.vue');
    return {
        folder: path.basename(path.dirname(file)),
        file: name,
        kind: kindOf(name),
        regions: (regions.length > 0
            ? regions
            : [{ name: '', caption: '', text: source.slice(start, end) }]
        ).map(({ name: region, caption, text }) => ({
            name: region,
            caption,
            template: unindent(text)
        })),
        source: source.replaceAll(REGION_LINE, ''),
        style: styles.map(({ css }) => css.trim()).join('\n')
    };
};

/**
 * Every example file, sorted by folder and name.
 *
 * @param folder - only this folder's
 */
export const listExamples = (folder?: string): ExampleFile[] =>
    readdirSync(EXAMPLES, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && (folder === undefined || entry.name === folder))
        .map(({ name }) => name)
        .toSorted()
        .flatMap((name) =>
            readdirSync(path.join(EXAMPLES, name))
                .filter((file) => file.endsWith('.vue'))
                .toSorted()
                .map((file) => readExample(path.join(EXAMPLES, name, file)))
        );

/**
 * The name of a drawing, the same in every runner: `button/button-tonal-default#icon`, and without
 * `#…` for a whole file.
 *
 * @param example - its file
 * @param region - the region, or `''`
 */
export const titleOf = ({ folder, file }: Pick<ExampleFile, 'folder' | 'file'>, region: string) =>
    `${folder}/${file}${region && `#${region}`}`;
