/**
 * @module
 * Colours for the code a playground prints. VitePress colours code while the site is built; this
 * code changes in the browser, and it holds only what `print.ts` writes and a small example file.
 */

/** A piece of code and the colours VitePress gives its kind, light and dark. */
export interface CodePiece {
    text: string;
    colors?: readonly [light: string, dark: string];
}

/** The colours of GitHub's two themes, which VitePress uses. */
const COLORS = {
    comment: ['#6A737D', '#6A737D'],
    string: ['#032F62', '#9ECBFF'],
    keyword: ['#D73A49', '#F97583'],
    tag: ['#22863A', '#85E89D'],
    attribute: ['#6F42C1', '#B392F0'],
    constant: ['#005CC5', '#79B8FF']
} as const satisfies Record<string, readonly [string, string]>;

/** What each group of a match is. */
type Kind = keyof typeof COLORS;

/** TypeScript, as far as an example writes it. */
const SCRIPT =
    /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<string>'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(?<keyword>\b(?:import|from|type|const|let|new|return|if|else|function|as|satisfies)\b)|(?<constant>\b(?:true|false|null|undefined|\d+(?:\.\d+)?)\b)/g;

/** Markup: comments, the name of a tag, an attribute, a value in quotes. */
const MARKUP =
    /(?<comment><!--[\s\S]*?-->)|(?<=<\/?)(?<tag>[a-z][\w-]*)|(?<=\s)(?<attribute>[\w:@#.-]+)(?=[=\s/>])|(?<==)(?<string>"[^"]*")/gi;

/** Cuts a text where a pattern finds something with a colour. */
const cut = (text: string, pattern: RegExp): CodePiece[] => {
    const pieces: CodePiece[] = [];
    let at = 0;
    for (const match of text.matchAll(pattern)) {
        const groups: Partial<Record<string, string>> = match.groups!;
        const [kind] = Object.entries(groups).find(([, found]) => found !== undefined)!;
        if (match.index > at) pieces.push({ text: text.slice(at, match.index) });
        pieces.push({ text: match[0], colors: COLORS[kind as Kind] });
        at = match.index + match[0].length;
    }
    if (at < text.length) pieces.push({ text: text.slice(at) });
    return pieces;
};

/** A tag, from its bracket to the other one: text between tags has no colour. */
const TAG = /<!--[\s\S]*?-->|<\/?[a-z](?:"[^"]*"|[^">])*>/gi;

/** Colours markup: only inside its tags. */
const cutMarkup = (text: string): CodePiece[] => {
    const pieces: CodePiece[] = [];
    let at = 0;
    for (const { index, 0: tag } of text.matchAll(TAG)) {
        if (index > at) pieces.push({ text: text.slice(at, index) });
        pieces.push(...cut(tag, MARKUP));
        at = index + tag.length;
    }
    if (at < text.length) pieces.push({ text: text.slice(at) });
    return pieces;
};

/**
 * Cuts the code of a `.vue` file into pieces with their colours. Together they are the code again.
 *
 * @param code - the file
 */
export const highlight = (code: string): CodePiece[] =>
    code
        .split(/(?<=<script[^>]*>)([\s\S]*?)(?=<\/script>)/)
        .flatMap((part, index) => (index % 2 === 1 ? cut(part, SCRIPT) : cutMarkup(part)));
