/**
 * @module
 * Finds the one-line tags of a page, `<Demo …/>`, `<Playground …/>` and `<Api …/>`. A tag that is
 * written another way stops the build: left alone it would be an unknown element, and draw nothing.
 */
import { createFenceReader } from '../../../../scripts/docs/fence-reader.ts';

/** The attributes of a tag as written. One without a value is `true`. */
export type TagAttributes = Partial<Record<string, string | true>>;

/** What replaces a tag, and which attributes it may have. */
export interface TagRule {
    required: readonly string[];
    optional: readonly string[];
    expand: (attributes: TagAttributes) => string;
}

/** A line that starts with one of our tags. */
const TAG_LINE = /^<(Demo|Playground|Api)\b(.*)$/;

/** One attribute, with a value in double quotes or none. */
const ATTRIBUTE = /\s+([a-z]+(?:-[a-z]+)*)(?:="([^"]*)")?/y;

/** Reads `name="a" wide`, and refuses anything else. */
const readAttributes = (text: string): TagAttributes => {
    const attributes: TagAttributes = {};
    const end = text.trimEnd();
    if (!end.endsWith('/>')) throw new Error('write it on one line, ending in />');
    const inside = end.slice(0, -2).trimEnd();
    ATTRIBUTE.lastIndex = 0;
    let at = 0;
    while (at < inside.length) {
        const match = ATTRIBUTE.exec(inside) as [string, string, string | undefined] | null;
        if (!match) throw new Error(`cannot read \`${inside.slice(at).trim()}\``);
        attributes[match[1]] = match[2] ?? true;
        at = ATTRIBUTE.lastIndex;
    }
    return attributes;
};

/** One tag of a page. */
export interface PageTag {
    name: 'Demo' | 'Playground' | 'Api';
    attributes: TagAttributes;
    /** The `##` or `###` above it, without backticks; `''` before the first one. */
    heading: string;
}

/**
 * Lists the tags of a page in their order, those in a block of code left out.
 *
 * @param source - the page's Markdown
 */
export const readTags = (source: string): PageTag[] => {
    const isCode = createFenceReader();
    const tags: PageTag[] = [];
    let heading = '';
    for (const line of source.split('\n')) {
        if (isCode(line)) continue;
        heading = /^#{2,3} (.+)$/.exec(line)?.[1].replaceAll('`', '').trim() ?? heading;
        const [, name, attributes] = TAG_LINE.exec(line) ?? [];
        if (name)
            tags.push({
                name: name as PageTag['name'],
                attributes: readAttributes(attributes),
                heading
            });
    }
    return tags;
};

/** Checks the attributes of one tag and expands it. */
const expandTag = (text: string, { required, optional, expand }: TagRule): string => {
    const attributes = readAttributes(text);
    const missing = required.find((name) => typeof attributes[name] !== 'string');
    if (missing) throw new Error(`needs ${missing}="…"`);
    const known = new Set([...required, ...optional]);
    const unknown = Object.keys(attributes).find((name) => !known.has(name));
    if (unknown) throw new Error(`has no attribute "${unknown}"`);
    return expand(attributes);
};

/**
 * Replaces every tag of a page. Lines inside a block of code are left as they are.
 *
 * @param source - the page's Markdown
 * @param rules - what each tag becomes
 * @throws {Error} with the tag in front, when one cannot be expanded
 */
export const expandTags = (
    source: string,
    rules: Readonly<Record<'Demo' | 'Playground' | 'Api', TagRule>>
): string => {
    const isCode = createFenceReader();
    return source
        .split('\n')
        .map((line) => {
            const tag = isCode(line) ? null : TAG_LINE.exec(line);
            if (!tag) return line;
            const [, name, attributes] = tag;
            try {
                return `\n${expandTag(attributes, rules[name as keyof typeof rules])}\n`;
            } catch (error) {
                throw new Error(`${line.trim()}: ${(error as Error).message}`, { cause: error });
            }
        })
        .join('\n');
};
