/**
 * @module
 * The root of every dropdown: a popover that holds a list of entries. State, place and focus are
 * those of `usePopoverOpen`; this adds the arrow keys, what the entries need to know, and the
 * attributes of a list.
 */
import { inject, type InjectionKey, mergeProps, provide, type Ref } from 'vue';
import { useMenuKeys } from './use-menu-keys';
import { type PopoverOpenProps, usePopoverOpen } from './use-popover-open';

/** What a dropdown tells its groups and entries. */
export interface DropdownContext {
    /** The element the entry stands in. */
    tag: () => string;
    /** An entry was used: closes this list and every one around it. */
    close: () => void;
}

/** The key an entry or a group looks its dropdown up with. */
export const dropdownKey: InjectionKey<DropdownContext> = Symbol('UiDropdown');

/** The props it reads. A component declares them with these names. */
export interface DropdownProps extends PopoverOpenProps {
    /** `ul`, `div` or `nav`; `null` is unset. */
    as?: string | null;
    label?: string;
}

/** What `useDropdown` gives back. */
export interface Dropdown {
    /** The element, `ul` where nothing is asked for. Call it in the render. */
    tag: () => string;
    /** The root's attributes and listeners but `class`, `style` and `ref`. Call it in the render. */
    attrs: () => Record<string, unknown>;
}

/**
 * Makes the root of a dropdown.
 *
 * @param component - the component's Vue name
 * @param props - the component's props
 * @param root - the list, as a template ref
 * @param item - the class of an entry
 *
 * @example
 * const { tag, attrs } = useDropdown('UiDropdown', props, root, itemParts.item);
 * return () => h(tag(), { ...attrs(), ref: root, class: … }, [slots.default?.()]);
 */
export const useDropdown = (
    component: string,
    props: Readonly<DropdownProps>,
    root: Readonly<Ref<HTMLElement | null>>,
    item: string
): Dropdown => {
    const { listeners: opening, kind } = usePopoverOpen(component, props, root);

    // Both listen to `toggle`: a plain spread would lose one.
    const listeners = mergeProps({ ...opening }, { ...useMenuKeys(root, item) });

    const tag = (): string => props.as ?? 'ul';

    const parent = inject(dropdownKey, undefined);

    provide(dropdownKey, {
        tag,
        close: () => {
            // The outer one first: it gives the focus back to its button.
            parent?.close();
            if (!props.inPage) (root.value as Partial<HTMLElement> | null)?.hidePopover?.();
        }
    });

    /** `list`, because Safari forgets it for a `ul` without bullets. A name needs a role too. */
    const roleOf = (): { role?: string } => {
        if (tag() === 'ul') return { role: 'list' };
        return tag() === 'div' && props.label ? { role: 'group' } : {};
    };

    return {
        tag,
        attrs: () => ({
            ...(!props.inPage && { popover: kind.value, ...listeners }),
            ...roleOf(),
            ...(props.label && { 'aria-label': props.label }),
            ...(props.id && { id: props.id })
        })
    };
};
