/**
 * @module
 * The words of a slot, read before they are drawn. `UiButtonCyberpunk` needs them for its name:
 * css-ui draws the second word as generated text, and screen readers add that to the name.
 */
import { Comment, Fragment, isVNode, Text, type VNode } from 'vue';

/** The text of an element; `undefined` when something else than its children decides it. */
const readElement = ({ type, props, children }: VNode): string | undefined => {
    if (
        typeof type !== 'string' ||
        ['innerHTML', 'textContent', 'aria-label'].some((name) => props?.[name] !== undefined)
    )
        return undefined;
    if (type === 'img') return ` ${String(props?.alt ?? '')} `;
    return type === 'br' ? ' ' : read(children);
};

/** The text as it is written, with its white space. */
const read = (content: unknown): string | undefined => {
    if (Array.isArray(content)) {
        const pieces = content.map((piece) => read(piece));
        return pieces.includes(undefined) ? undefined : pieces.join('');
    }
    if (isVNode(content)) {
        const { type, props, children } = content;
        if (type === Comment || String(props?.['aria-hidden']) === 'true') return '';
        return type === Text || type === Fragment ? read(children) : readElement(content);
    }
    if (typeof content === 'string' || typeof content === 'number') return String(content);
    // `null`, `undefined` and yes or no draw nothing; slots of a component are not ours to call.
    return typeof content === 'object' && content !== null ? undefined : '';
};

/**
 * The text a screen reader finds in slot content, white space made single.
 *
 * @param content - what the slot returned
 * @returns `undefined` when there is none, or when it is not known before it is drawn: a component,
 * `v-html`, an element with a name of its own
 */
export const slotText = (content: unknown): string | undefined => {
    const text = read(content)?.replaceAll(/\s+/g, ' ').trim();
    return text === '' ? undefined : text;
};
