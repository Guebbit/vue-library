/**
 * @module
 * Reading a page's Markdown apart from its blocks of code.
 */

import { createFenceReader } from '../../../../scripts/docs/fence-reader.ts';

/**
 * A page without its blocks of code.
 *
 * @param source - the Markdown
 */
export const stripFences = (source: string): string => {
    const isCode = createFenceReader();
    return source
        .split('\n')
        .filter((line) => !isCode(line))
        .join('\n');
};

/** The library's word for three states at once. */
const ENGAGED = /\bengaged\b(?! \()/i;

/**
 * Says what "engaged" means where a page first writes it: in its text, not in code or a tag.
 *
 * @param source - the Markdown, its tags expanded
 */
export const explainEngaged = (source: string): string => {
    const isCode = createFenceReader();
    let isTold = false;
    return source
        .split('\n')
        .map((line) => {
            if (isTold || isCode(line) || line.startsWith('<')) return line;
            return line
                .split(/(`[^`]*`)/)
                .map((part, index) => {
                    if (isTold || index % 2 === 1 || !ENGAGED.test(part)) return part;
                    isTold = true;
                    return part.replace(ENGAGED, (word) => `${word} (hovered, focused or active)`);
                })
                .join('');
        })
        .join('\n');
};
