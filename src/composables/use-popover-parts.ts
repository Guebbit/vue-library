/**
 * @module
 * What stands inside css-ui's popovers: a heading, the text, the actions. A few words alone stand in
 * the box by themselves.
 */
import {
    Comment,
    Fragment,
    h,
    type HTMLAttributes,
    isVNode,
    mergeProps,
    Text,
    type VNode,
    type VNodeChild
} from 'vue';
import { uiClass } from '../internal/classes';
import { type HeadingLevel, headingTag } from '../internal/shared-props';
import { hasContent, inPlaces, orText } from '../internal/slot-class';

/** The props it reads. A component declares them with these names. */
export interface PopoverPartsProps {
    title?: string;
    headingLevel: HeadingLevel;
    contentAttrs?: HTMLAttributes;
}

/** The slots it draws. */
export interface PopoverPartsSlots {
    title?: () => VNodeChild;
    default?: () => VNodeChild;
    actions?: () => VNodeChild;
}

/** What a component tells `usePopoverParts` about itself. */
export interface PopoverPartsSettings {
    /** The component's own list of parts. */
    parts: Readonly<Record<'title' | 'content' | 'footer', string>>;
    /** Whether a few words alone may stand in the box without the part around them. */
    textIsBare: () => boolean;
}

/** In letters. Longer words run out of a box that has no part to scroll. */
const FEW_WORDS = 120;

/** How long a text is, in letters. `Infinity` with an element or a component in it. */
const lengthOf = (content: VNodeChild | VNode[]): number => {
    if (Array.isArray(content)) {
        let sum = 0;
        for (const child of content) sum += lengthOf(child);
        return sum;
    }
    if (!isVNode(content))
        return typeof content === 'string' || typeof content === 'number'
            ? String(content).length
            : 0;
    if (content.type === Comment) return 0;
    return content.type === Text || content.type === Fragment
        ? lengthOf(content.children as VNodeChild)
        : Infinity;
};

/**
 * Draws the parts that have something in them.
 *
 * @param component - the component's Vue name
 * @param props - the component's props
 * @param slots - its slots
 * @param settings - its classes, and when a text needs no part
 * @returns call it in the render
 */
export const usePopoverParts =
    (
        component: string,
        props: Readonly<PopoverPartsProps>,
        slots: Readonly<PopoverPartsSlots>,
        { parts, textIsBare }: PopoverPartsSettings
    ): (() => VNodeChild[]) =>
    () => {
        const title = orText(slots.title?.(), props.title);
        const content = slots.default?.();
        const actions = slots.actions?.();

        // Attributes for the part need the part.
        const isAlone = !hasContent(title) && !hasContent(actions) && !props.contentAttrs;
        if (isAlone && textIsBare() && lengthOf(content) <= FEW_WORDS) return [content];

        return inPlaces([
            hasContent(title) &&
                h(
                    headingTag(props.headingLevel, component),
                    { key: 'title', class: uiClass(parts.title) },
                    [title]
                ),
            hasContent(content) &&
                h(
                    'div',
                    mergeProps(
                        { key: 'content', class: uiClass(parts.content) },
                        { ...props.contentAttrs }
                    ),
                    [content]
                ),
            hasContent(actions) &&
                h('div', { key: 'footer', class: uiClass(parts.footer) }, [actions])
        ]);
    };
