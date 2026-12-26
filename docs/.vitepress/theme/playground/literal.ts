/**
 * @module
 * Values as the code a reader would write.
 */

/** A name that needs no quotes as the key of an object. */
const PLAIN_KEY = /^[a-z_$][\w$]*$/i;

/** Text in single quotes. */
const quoted = (text: string): string =>
    `'${text
        .replaceAll('\\', '\\\\')
        .replaceAll("'", String.raw`\'`)
        .replaceAll('\n', String.raw`\n`)}'`;

/** Whether an object is written with braces: not a `Map`, a `File` or an element. */
const isPlain = (value: object): boolean =>
    [Object.prototype, null].includes(Object.getPrototypeOf(value) as object | null);

/** An entry of an object, its key written. */
const keyOf = (key: string): string => (PLAIN_KEY.test(key) ? key : quoted(key));

/**
 * Writes a value; `undefined` when no code gives it, as for a file the reader chose.
 *
 * @param value - any value
 */
export const literalOf = (value: unknown): string | undefined => {
    if (typeof value === 'string') return quoted(value);
    if (value === null || ['number', 'boolean', 'undefined'].includes(typeof value))
        return String(value);
    if (typeof value !== 'object') return undefined;
    if (value instanceof Date) return `new Date('${value.toISOString()}')`;
    if (Array.isArray(value)) {
        const items = (value as unknown[]).map((item) => literalOf(item));
        return items.includes(undefined) ? undefined : `[${items.join(', ')}]`;
    }
    if (!isPlain(value)) return undefined;
    const entries = Object.entries(value)
        .filter(([, item]) => item !== undefined)
        .map(([key, item]) => [keyOf(key), literalOf(item)]);
    if (entries.some(([, item]) => item === undefined)) return undefined;
    return entries.length === 0
        ? '{}'
        : `{ ${entries.map(([key, item]) => `${key}: ${item}`).join(', ')} }`;
};

/** A long text in pieces joined by `+`, each on a line of its own, the first one too. */
const breakText = (text: string, width: number, indent: string): string => {
    const inner = `${indent}    `;
    // Room for the indent, and for ` +` or a comma.
    const room = width - inner.length - 2;
    const pieces: string[] = [''];
    for (const word of text.match(/\S+\s*|\s+/g) ?? []) {
        const last = pieces.at(-1)!;
        if (last === '' || quoted(`${last}${word}`).length <= room)
            pieces[pieces.length - 1] = `${last}${word}`;
        else pieces.push(word);
    }
    return pieces.map((piece) => `\n${inner}${quoted(piece)}`).join(' +');
};

/**
 * Writes a list, an object or a long text on as many lines as it needs, as Prettier does: whole on
 * one line where it fits, else an entry per line.
 *
 * @param value - what {@link literalOf} can write
 * @param width - the room of a line
 * @param before - how much of the first line is taken
 * @param indent - of the line it starts on
 */
export const layOut = (value: unknown, width: number, before = 0, indent = ''): string => {
    const line = literalOf(value) ?? 'undefined';
    // One more for the comma or the semicolon.
    const fits = indent.length + before + line.length < width;
    if (fits) return line;
    if (typeof value === 'string' && /\s/.test(value.trim()))
        return breakText(value, width, indent);
    if (typeof value !== 'object' || value === null || /^[^[{]/.test(line)) return line;
    const inner = `${indent}    `;
    const [open, close] = Array.isArray(value) ? '[]' : '{}';
    const entries = Array.isArray(value)
        ? (value as unknown[]).map((item) => layOut(item, width, 0, inner))
        : Object.entries(value)
              .filter(([, item]) => item !== undefined)
              .map(([key, item]) => {
                  const name = `${keyOf(key)}: `;
                  // A text over several lines starts on the next one: no blank before it.
                  return `${name}${layOut(item, width, name.length, inner)}`.replace(' \n', '\n');
              });
    return entries.length === 0
        ? line
        : `${open}\n${entries.map((entry) => `${inner}${entry}`).join(',\n')}\n${indent}${close}`;
};
