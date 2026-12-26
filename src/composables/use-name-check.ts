/**
 * @module
 * Finds a link or a button without a name. A screen reader then says "link" and nothing else.
 */
import type { Ref } from 'vue';
import type { RootState } from '../internal/links';
import { warn } from '../internal/warn';
import { hasNoName, LABEL_ON_PLAIN_ELEMENT } from '../internal/warning-texts';
import { useMisuseCheck } from './use-misuse-check';

/** The attributes that name an element by themselves. */
const NAMING_ATTRIBUTES = ['aria-label', 'aria-labelledby', 'title'];

/** What a component tells `useNameCheck` about itself. */
export interface NameCheckSettings {
    /** The component's prop `label`. Left out where it has none: the advice is then `aria-label`. */
    label?: () => string | undefined;
    /** Whether it has no place for words, so that only a label can name it. */
    isWordless?: boolean;
    /** What gives it a name, where neither words in a slot nor a prop do: a field of an item. */
    remedy?: string;
}

/** Whether an attribute is there and says something. */
const says = (element: Element, attribute: string): boolean =>
    (element.getAttribute(attribute) ?? '').trim() !== '';

/** Whether what stands inside gives a name: a text, a picture's `alt`, an `aria-label`. */
const givesName = (node: Node): boolean => {
    if (node.nodeType === Node.TEXT_NODE) return (node.textContent ?? '').trim() !== '';
    if (!(node instanceof Element) || node.getAttribute('aria-hidden') === 'true') return false;
    return (
        says(node, 'aria-label') ||
        (node.localName === 'img' && says(node, 'alt')) ||
        [...node.childNodes].some((child) => givesName(child))
    );
};

/** Whether a screen reader has a name for the element. */
const hasName = (element: Element): boolean =>
    NAMING_ATTRIBUTES.some((attribute) => says(element, attribute)) ||
    [...element.childNodes].some((child) => givesName(child));

/**
 * Warns when the root is a link or a button and nothing names it, and when a `label` is set on a
 * root that is neither. It reads the page, so a native `aria-label` or `title` counts too.
 *
 * @param component - the component's Vue name
 * @param element - the link or the button, as `useRoot` made it
 * @param root - what `useRoot` decided
 * @param settings - how a name can be given
 *
 * @example useNameCheck('UiText', element, root, { label: () => props.label });
 */
export const useNameCheck = (
    component: string,
    element: Readonly<Ref<HTMLElement | null>>,
    root: Readonly<Ref<RootState>>,
    { label, isWordless = false, remedy }: NameCheckSettings = {}
): void => {
    useMisuseCheck(() => {
        const { control } = root.value;
        if (!control) {
            if (label?.()?.trim()) warn(component, LABEL_ON_PLAIN_ELEMENT);
            return;
        }
        if (!element.value || hasName(element.value)) return;
        const ways = [
            ...(isWordless ? [] : ['write words in it']),
            label ? 'set `label`' : 'set `aria-label`'
        ];
        warn(component, hasNoName(control, remedy ? [remedy] : ways));
    });
};
