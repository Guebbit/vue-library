/**
 * @module
 * `open` of a native `<dialog>`. The browser shows it over everything, keeps the focus inside, closes
 * it with Escape and gives the focus back. This tells the app, and does what the browser leaves out:
 * an empty `returnValue` at each opening, the focus where the browser cannot give it back, `closedby`
 * where it is unknown.
 */
import {
    type DialogHTMLAttributes,
    onActivated,
    onBeforeUnmount,
    onDeactivated,
    type Ref
} from 'vue';
import { createFocusMemory, focusOpener } from './focus-memory';
import { findWayBack, isFocusLost } from './popover-buttons';
import { hasClosedBy, useDialogClosedby } from './use-dialog-closedby';
import { useOpenModel } from './use-open-model';

/** The native attributes of a dialog root. The oldest Vue we take does not know `cancel` there. */
export type DialogAttributes = DialogHTMLAttributes & {
    onCancel?: ((event: Event) => void) | undefined;
};

/** The props it reads. A component declares them with these names. */
export interface DialogOpenProps {
    open?: boolean;
    nonModal?: boolean;
    closedby?: 'any' | 'closerequest' | 'none';
}

/** What `useDialogOpen` gives back. */
export interface DialogOpen {
    /** To spread on the `<dialog>`. `open` is only the first render's, and only when drawn open. */
    attrs: Readonly<Record<string, unknown>>;
    /** Closes it, as a button inside would. */
    close: () => void;
}

/**
 * A test page without a browser has a `<dialog>` without its methods, and an unguarded call would
 * throw in every app's unit tests.
 */
type MaybeDialog = Pick<HTMLDialogElement, 'open'> &
    Partial<Pick<HTMLDialogElement, 'close' | 'show' | 'showModal'>>;

/**
 * Ties `open` to a `<dialog>`.
 *
 * A closing is read at the event `close`, never at `toggle`: Firefox loses the value of the button
 * when the app refuses the closing and it opens again in between.
 *
 * @param props - the component's props
 * @param root - the element that opens, as a template ref
 * @param settings - `onClose` gets the value of the button that closed it, else an empty text
 *
 * @example
 * const { attrs, close } = useDialogOpen(props, root, { onClose: (value) => emit('close', value) });
 * return () => <dialog ref={root} {...attrs} closedby={props.closedby}>…</dialog>;
 */
export const useDialogOpen = (
    props: Readonly<DialogOpenProps>,
    root: Readonly<Ref<HTMLDialogElement | null>>,
    { onClose }: { onClose: (value: string) => void }
): DialogOpen => {
    // HTML cannot say "modal": such a one opens after mount. Read once on purpose.
    const isDrawnOpen = props.nonModal === true && props.open === true;

    /** What had the focus when it opened. */
    let opener: Element | null = null;

    /** The browser owes the focus to `opener`: it was modal, or held the focus as it closed. */
    let isFocusOwed = false;

    const memory = createFocusMemory();

    let isPressedOutside = false;

    /** It has closed: tells the app. */
    const settle = (): void => {
        const value = root.value?.returnValue ?? '';
        read();
        onClose(value);
    };

    const close = (): void => {
        const dialog: MaybeDialog | null = root.value;
        if (!dialog?.open) return;
        if (dialog.close) {
            // The event `close` comes later, and settles.
            dialog.close();
            return;
        }
        dialog.open = false;
        follow();
        settle();
    };

    /**
     * The browser could not: a second dialog was still open, or the opener stands in a popover that
     * has closed.
     */
    const giveFocusBack = (): void => {
        if (!isFocusOwed || !(opener instanceof HTMLElement)) return;
        isFocusOwed = false;
        if (isFocusLost() && opener.isConnected)
            findWayBack(opener)?.focus({ preventScroll: true });
    };

    /** As the browser: the app's `@cancel.prevent` holds it. */
    const requestClose = (): void => {
        if (root.value?.dispatchEvent(new Event('cancel', { cancelable: true }))) close();
    };

    const { follow } = useDialogClosedby(root, {
        closedby: () => props.closedby,
        close: requestClose
    });

    const show = (dialog: HTMLDialogElement): void => {
        // `showModal` would throw. A browser keeps the last value: "delete", opened again, Escape
        // would be "delete" once more.
        if (!dialog.isConnected) return;
        dialog.returnValue = '';
        const methods: MaybeDialog = dialog;
        if (!methods.showModal || !methods.show) methods.open = true;
        else if (props.nonModal) methods.show();
        else methods.showModal();
        follow();
    };

    const { read, write } = useOpenModel(props, {
        drawn: isDrawnOpen,
        isOpen: () => root.value?.open ?? false,
        setOpen: (open, isRefusal) => {
            if (!open) close();
            else if (root.value) show(root.value);
            if (open && isRefusal) memory.giveBack();
        }
    });

    /** Whether a press hit the layer behind the box: its target is the dialog itself. */
    const isOutside = (event: MouseEvent): boolean => {
        const dialog = root.value;
        if (!dialog || event.target !== dialog) return false;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        return (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
        );
    };

    onActivated(write);

    onDeactivated(() => {
        // Out of the page already, so the browser gives no focus back.
        if (!root.value?.open) return;
        close();
        focusOpener(opener);
    });

    onBeforeUnmount(() => {
        // Still in the page: the browser gives the focus back.
        const dialog: MaybeDialog | null = root.value;
        if (dialog?.open) dialog.close?.();
    });

    return {
        attrs: {
            // No key when closed, or Vue warns when the user opens it before hydration.
            ...(isDrawnOpen && { open: true }),
            onBeforetoggle: (event: ToggleEvent) => {
                const dialog = root.value;
                if (!dialog || event.target !== dialog) return;
                const { activeElement } = document;
                if (event.newState === 'open') {
                    opener = activeElement;
                    memory.forget();
                } else {
                    isFocusOwed = dialog.matches(':modal') || dialog.contains(activeElement);
                    memory.keep(dialog);
                }
            },
            onFocusin: memory.note,
            onToggle: (event: Event) => {
                const dialog = root.value;
                if (!dialog?.open || event.target !== dialog) return;
                // Opened by a button of the app's, without us.
                dialog.returnValue = '';
                follow();
                read();
            },
            onClose: (event: Event) => {
                // Not that of a dialog inside. After `v-if` there is no `root`, but the focus is still
                // to be given back.
                if (event.target !== event.currentTarget) return;
                follow();
                if (root.value) settle();
                giveFocusBack();
            },
            onCancel: (event: Event) => {
                // Not the `cancel` of a file input inside, which bubbles.
                if (event.target === root.value && props.closedby === 'none' && !hasClosedBy())
                    event.preventDefault();
            },
            onPointerdown: (event: PointerEvent) => {
                isPressedOutside = isOutside(event);
            },
            onClick: (event: MouseEvent) => {
                // Both ends of the press: a text selection may end outside.
                const isMeant = isPressedOutside && isOutside(event);
                isPressedOutside = false;
                if (!isMeant || props.closedby !== 'any' || props.nonModal || hasClosedBy()) return;
                requestClose();
            }
        },
        close
    };
};
