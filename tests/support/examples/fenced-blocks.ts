/**
 * @module
 * The blocks of code of a Markdown page, for the tests that compile or measure them.
 */

/** A block of code: its language, and the text between its fences. */
export interface FencedBlock {
    language: string;
    code: string;
}

/**
 * The opening line may say more than the language: `ts{1}`, `ts:line-numbers`, `ts [vite.config.ts]`.
 * A block in a list keeps the list's indentation, and ends at a fence as long as its first.
 */
const BLOCK =
    /^ *(?<fence>`{3,})(?<language>[\w-]+)(?:[^\w\n-][^\n]*)?\n(?<code>.*?)^ *\k<fence> *$/gms;

/**
 * Reads the blocks that name a language.
 *
 * @param page - the Markdown
 * @param languages - only these; without any, all of them
 */
export const fencedBlocks = (page: string, ...languages: string[]): FencedBlock[] =>
    [...page.matchAll(BLOCK)]
        .map(({ groups }) => ({ language: groups!.language, code: groups!.code }))
        .filter(({ language }) => languages.length === 0 || languages.includes(language));
