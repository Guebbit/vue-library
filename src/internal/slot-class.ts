/**
 * @module
 * What the components do with the content of a slot: put a css-ui class on it, or find out that
 * there is none, and draw a prop instead. css-ui sizes an icon or a picture only when that element itself carries the class,
 * and allows no wrapper around it.
 */
import {
    cloneVNode,
    Comment,
    createVNode,
    Fragment,
    h,
    isVNode,
    Text,
    type VNode,
    type VNodeChild
} from 'vue';

/** What a slot returns: one value, or the list a typed slot gives. */
type SlotContent = VNodeChild | VNode[];

/** The names of `className` an element does not carry yet. Vue keeps an element's class as text. */
const missingNames = (element: VNode, className: string): string[] => {
    const present = new Set(String(element.props?.class ?? '').split(/\s+/));
    return className.split(' ').filter((name) => !present.has(name));
};

/**
 * Adds a css-ui class to the top elements of a slot. `v-if` and `v-for` content is reached, a
 * component gets the class through its single root, and a class already there is not doubled. Text
 * and comments are returned as they are, and the app's own nodes are never changed.
 *
 * @param content - what the slot returned
 * @param className - the class, or a function that chooses it per element, `undefined` for none
 *
 * @example {slotClass(slots.icon?.(), parts.icon)}
 * @example {slotClass(slots.icon?.(), (el) => (el.type === 'img' ? parts.picture : parts.icon))}
 */
export const slotClass = (
    content: SlotContent,
    className: string | ((element: VNode) => string | undefined)
): SlotContent => {
    if (Array.isArray(content)) return content.map((child) => slotClass(child, className));
    if (!isVNode(content)) return content;
    if (content.type === Fragment) {
        const copy = cloneVNode(content);
        copy.children = slotClass(content.children as VNodeChild, className) as VNode['children'];
        return copy;
    }
    // Text, comments and pre-rendered html have a symbol for a type, and no attributes.
    if (typeof content.type === 'symbol') return content;
    const name = typeof className === 'function' ? className(content) : className;
    const missing = name ? missingNames(content, name) : [];
    return missing.length === 0 ? content : cloneVNode(content, { class: missing.join(' ') });
};

/**
 * Whether slot content draws anything: `false` for no slot, only comments (a `v-if` that is false)
 * and only blank text. A component leaves out the part around a slot when this is `false`.
 *
 * @example
 * const icon = slots.icon?.();
 * {hasContent(icon) && <span class={uiClass(parts.icon)}>{icon}</span>}
 */
export const hasContent = (content: SlotContent): boolean => {
    if (Array.isArray(content)) return content.some((child) => hasContent(child));
    if (typeof content === 'string') return content.trim() !== '';
    if (!isVNode(content)) return typeof content === 'number';
    if (content.type === Comment) return false;
    if (content.type === Text || content.type === Fragment)
        return hasContent(content.children as VNodeChild);
    return true;
};

/**
 * What a slot draws, or the prop that stands for it where the slot draws nothing: a slot wins over
 * its prop, and one whose `v-if` is false does not.
 *
 * @example const title = orText(slots.title?.(), props.title);
 */
export const orText = (content: SlotContent, text: string | null | undefined): SlotContent =>
    hasContent(content) ? content : text;

/** The node of one place: what stands there, or an empty comment, with the key of the place. */
const inPlace = (part: SlotContent, key: string): VNode => {
    if (Array.isArray(part)) return h(Fragment, { key }, part as VNode[]);
    if (isVNode(part)) return part.key === null ? cloneVNode(part, { key }) : part;
    return typeof part === 'string' || typeof part === 'number'
        ? createVNode(Text, { key }, String(part))
        : createVNode(Comment, { key });
};

/**
 * The parts of a component, some of them empty, as children of one element: each place gets a key,
 * the empty ones too. Without keys Vue takes one empty place, or one slot, for another when two
 * parts change together, and what an app put in a third loses its focus or is made anew.
 *
 * A key a part has already stays, so never hand it a list that went through it before: two parts
 * would have the same key. It draws the same html as the bare list.
 *
 * @param parts - one entry per place, in a fixed order; `undefined`, `null` and `false` are empty
 *
 * @example h('div', { class }, inPlaces([hasContent(title) && <h3>{title}</h3>, slots.default?.()]))
 */
export const inPlaces = (parts: readonly SlotContent[]): VNode[] =>
    parts.map((part, index) => inPlace(part, `place ${index}`));
