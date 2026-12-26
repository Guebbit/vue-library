/**
 * @module
 * `open` of a `<details>`: what to spread on it so that it opens by itself and the app knows.
 */
import type { DetailsHTMLAttributes, Ref } from 'vue';
import { useOpenModel } from './use-open-model';

/** The native attributes of a `<details>` root. The oldest Vue we take does not know `name` there. */
export type DetailsAttributes = DetailsHTMLAttributes & { name?: string | undefined };

/** What to spread on the `<details>`. */
export interface DetailsOpenAttributes {
    /** Only the first render's value. A key only when it is drawn open: see `useDetailsOpen`. */
    open?: true;
    onToggle: (event: Event) => void;
}

/**
 * Ties `open` to a `<details>`.
 *
 * The attribute is not bound to the model: Vue would write it again over what the user did. Drawn
 * closed it has no key at all, or Vue warns when the user opens it before hydration.
 *
 * @param props - the component's props
 * @param root - the element that opens, as a template ref
 * @returns the same object for the component's whole life
 *
 * @example
 * const toggle = useDetailsOpen(props, root);
 * return () => <details ref={root} {...toggle}>…</details>;
 */
export const useDetailsOpen = (
    props: Readonly<{ open?: boolean }>,
    root: Readonly<Ref<HTMLDetailsElement | null>>
): DetailsOpenAttributes => {
    // Read once on purpose.
    const isDrawnOpen = props.open === true;

    const { read } = useOpenModel(props, {
        drawn: isDrawnOpen,
        isOpen: () => root.value?.open ?? false,
        setOpen: (open) => {
            if (root.value) root.value.open = open;
        }
    });

    return {
        ...(isDrawnOpen && { open: true }),
        onToggle: (event) => {
            // `toggle` does not bubble by itself, but an app may send one that does.
            if (event.target === root.value) read();
        }
    };
};
