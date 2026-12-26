/**
 * @module
 * Opening and closing a list that hangs on a box, as `<details>` or as a popover. The browser opens
 * it and `useOpenModel` tells the app; this closes it as a native select does: Esc, a press outside,
 * Tab out.
 */
import {
    type ComputedRef,
    onActivated,
    onBeforeUnmount,
    onDeactivated,
    onMounted,
    type Ref,
    watch
} from 'vue';
import { isPopoverOpen, isUnusedEscape, useOpenModel } from '../../composables/index';

/** What it needs to know. */
export interface ListOpeningSettings {
    /** The component's props. */
    props: Readonly<{ open?: boolean; popover: boolean; disabled: boolean }>;
    /** The box around toggle and list: a press inside it is not outside. */
    box: Readonly<Ref<HTMLElement | null>>;
    /** The `<details>`, when it is one. */
    details: Readonly<Ref<HTMLDetailsElement | null>>;
    toggle: Readonly<Ref<HTMLElement | null>>;
    list: Readonly<Ref<HTMLElement | null>>;
    /** The list has just closed. */
    onClosed: () => void;
}

/** What it gives back. */
export interface ListOpening {
    isOpen: ComputedRef<boolean>;
    /** Closes the list, with the focus on the toggle or left where it is. */
    close: (backToToggle: boolean) => void;
    /** For the native `toggle` event of the details, or of the popover. */
    onToggle: () => void;
    /** For the box, as `onFocusout`. */
    onKeydown: (event: KeyboardEvent) => void;
    onFocusout: (event: FocusEvent) => void;
    /** For what lies over the toggle, as `onPointerdown`. */
    onPressStart: () => void;
    /** For the same, as `onClick`: a press on it is a press on the toggle. */
    onPress: () => void;
    /** For each native control that may be `required`. */
    onInvalid: () => void;
}

/**
 * Whether something in a dialog around the open list cuts it, or has to be scrolled to show it all.
 *
 * @param list - the part with the options
 */
export const isCutInDialog = (list: HTMLElement): boolean => {
    const dialog = list.closest('dialog');
    const { top, bottom } = list.getBoundingClientRect();
    let around = list.parentElement;
    while (around && dialog?.contains(around)) {
        const place = around.getBoundingClientRect();
        const isOver = top < place.top - 1 || bottom > place.bottom + 1;
        if (isOver && getComputedStyle(around).overflowY !== 'visible') return true;
        around = around.parentElement;
    }
    return false;
};

/**
 * Keeps the native list and `open` equal, and closes the list where a user expects it.
 *
 * @example
 * const { isOpen, onToggle } = useListOpening({ props, box, details, … });
 * <details ref={details} open={isOpen.value} onToggle={onToggle}>
 */
export const useListOpening = ({
    props,
    box,
    details,
    toggle,
    list,
    onClosed
}: ListOpeningSettings): ListOpening => {
    const isNativeOpen = (): boolean =>
        props.popover ? isPopoverOpen(list.value) : details.value?.open === true;

    const setNative = (isWanted: boolean): void => {
        if (isNativeOpen() === isWanted) return;
        if (!props.popover) {
            if (details.value) details.value.open = isWanted;
        }
        // Out of the page `showPopover` would throw.
        else if (isWanted && list.value?.isConnected)
            (list.value as Partial<HTMLElement>).showPopover?.();
        else if (!isWanted) list.value?.hidePopover();
    };

    const { isOpen, read, write } = useOpenModel(props, {
        // HTML cannot say "a popover, open": it opens after mount.
        drawn: props.open === true && !props.disabled && !props.popover,
        isOpen: isNativeOpen,
        setOpen: setNative,
        isBlocked: () => props.disabled
    });

    const close = (backToToggle: boolean): void => {
        setNative(false);
        // Not only with the event of the browser: that comes later, and not at all when the list
        // opens again before it.
        read();
        if (backToToggle) toggle.value?.focus();
    };

    const isInside = (event: Event): boolean =>
        box.value !== null && event.composedPath().includes(box.value);

    const onClickAnywhere = (event: MouseEvent): void => {
        if (!isInside(event)) close(false);
    };

    const onKeydownAnywhere = (event: KeyboardEvent): void => {
        if (isUnusedEscape(event) && !isInside(event)) close(false);
    };

    const listen = (): void => {
        document.addEventListener('click', onClickAnywhere, { capture: true });
        document.addEventListener('keydown', onKeydownAnywhere, { capture: true });
    };

    const stopListening = (): void => {
        document.removeEventListener('click', onClickAnywhere, { capture: true });
        document.removeEventListener('keydown', onKeydownAnywhere, { capture: true });
    };

    watch(
        isOpen,
        (isNow, wasBefore) => {
            if (isNow) listen();
            else stopListening();
            if (wasBefore && !isNow) onClosed();
        },
        { flush: 'post' }
    );

    watch(() => props.popover, write, { flush: 'post' });

    onMounted(() => {
        if (isOpen.value) listen();
    });

    /** Whether the list was open when the press began: the browser itself closes a popover meanwhile. */
    let wasOpen: boolean | undefined;

    onDeactivated(() => {
        // Out of the page already: the browser closed a popover without an event.
        close(false);
        stopListening();
    });

    onActivated(() => {
        // The app refused the closing.
        write();
        if (isOpen.value) listen();
    });

    onBeforeUnmount(stopListening);

    return {
        isOpen,
        close,
        onToggle: read,
        // One Esc for both forms: a browser's own would only empty a filled filter first.
        onKeydown: (event) => {
            if (!isUnusedEscape(event) || !isNativeOpen()) return;
            // A dialog around the list stays open.
            event.preventDefault();
            close(true);
        },
        onFocusout: ({ relatedTarget }) => {
            if (relatedTarget instanceof Node && !box.value?.contains(relatedTarget)) close(false);
        },
        onPressStart: () => {
            wasOpen = isNativeOpen();
        },
        onPress: () => {
            if (wasOpen ?? isNativeOpen()) close(true);
            else {
                toggle.value?.click();
                toggle.value?.focus();
            }
            wasOpen = undefined;
        },
        onInvalid: () => {
            if (isNativeOpen()) return;
            setNative(true);
            // Without a layout WebKit finds nothing to focus.
            list.value?.getBoundingClientRect();
            // The browser focuses the control after this event, unless the app only asked.
            setTimeout(() => {
                if (!list.value?.contains(document.activeElement)) setNative(false);
            }, 0);
        }
    };
};
