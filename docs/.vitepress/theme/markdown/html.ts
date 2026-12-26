/**
 * @module
 * Writing the html a page's tags become: attributes, blocks of code, and the one script with the
 * page's imports.
 */

/** Characters with a meaning in an attribute's value, and the line breaks that would end the html block. */
const ESCAPES = [
    ['&', '&amp;'],
    ['"', '&quot;'],
    ['<', '&lt;'],
    ['>', '&gt;'],
    ['\n', '&#10;']
] as const;

/**
 * Text as the value of an attribute in double quotes.
 *
 * @param text - any text
 */
export const escapeAttribute = (text: string): string => {
    let escaped = text;
    for (const [character, entity] of ESCAPES) escaped = escaped.split(character).join(entity);
    return escaped;
};

/**
 * One bound attribute that holds data: `:labels="[&quot;a&quot;]"`.
 *
 * @param name - the attribute
 * @param data - what JSON can hold
 */
export const dataAttribute = (name: string, data: unknown): string =>
    `:${name}="${escapeAttribute(JSON.stringify(data))}"`;

/**
 * A block of code with a tab's name. Four backticks, so that code may hold three.
 *
 * @param language - for the highlighter
 * @param label - the tab
 * @param code - the text
 */
export const codeBlock = (language: string, label: string, code: string): string =>
    `\`\`\`\`${language} [${label}]\n${code.trimEnd()}\n\`\`\`\``;

/**
 * Tabs of code, VitePress's own.
 * https://vitepress.dev/guide/markdown#code-groups
 *
 * @param blocks - one per tab
 */
export const codeTabs = (blocks: readonly string[]): string =>
    `::: code-group\n\n${blocks.join('\n\n')}\n\n:::`;

/** The imports of one page. */
export interface PageImports {
    /** Asks for the default export of a file; the same file twice is one import. Gives its name. */
    add(file: string): string;
    /** The script block, or `''` when nothing was asked for. */
    toScript(): string;
}

/** Starts the list of a page's imports. */
export const createImports = (): PageImports => {
    const names = new Map<string, string>();
    return {
        add: (file) => {
            const name = names.get(file) ?? `Import${names.size}`;
            names.set(file, name);
            return name;
        },
        toScript: () =>
            names.size === 0
                ? ''
                : [
                      '<script setup lang="ts">',
                      ...[...names].map(([file, name]) => `import ${name} from '${file}';`),
                      '</script>'
                  ].join('\n')
    };
};
