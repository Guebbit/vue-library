/**
 * @module
 * Arrow keys for an open list of links and buttons. The list stays a
 * list for a screen reader: no `role="menu"`, which would promise more than these keys.
 */
import { onBeforeUnmount, onDeactivated, onMounted, type Ref } from 'vue';
import { findPopoverButtons, isOpenedFrom } from './popover-buttons';
import { isPopoverOpen } from './popover-state';

/** What to spread on the list, together with the listeners of `usePopoverOpen`. */
export interface MenuKeysListeners {
    onBeforetoggle: (event: ToggleEvent) => void;
    onToggle: (event: ToggleEvent) => void;
    onKeydown: (event: KeyboardEvent) => void;
}

/** With one of these the key is the browser's, or the app's. */
const hasModifier = (event: KeyboardEvent): boolean =>
    event.ctrlKey || event.altKey || event.metaKey || event.shiftKey;

/** Moves the focus where the key says. At an end there is nowhere to go, and the page stays too. */
const go = (event: KeyboardEvent, places: Record<string, HTMLElement | undefined>): void => {
    if (!Object.hasOwn(places, event.key) || event.defaultPrevented || hasModifier(event)) return;
    event.preventDefault();
    places[event.key]?.focus();
};

/**
 * While the list is open: Down and Up go from its button to the first and the last entry; Down, Up,
 * Home and End move in it; Tab out closes it, also out of a popover that an entry has opened. A
 * disabled entry is passed over.
 *
 * @param root - the list, as a template ref
 * @param item - the class of an entry
 */
export const useMenuKeys = (
    root: Readonly<Ref<HTMLElement | null>>,
    item: string
): MenuKeysListeners => {
    /** The list while it is open; never in jsdom or a browser without popovers. */
    const findOpen = (): HTMLElement | undefined =>
        isPopoverOpen(root.value) ? root.value : undefined;

    /** The entries that can take the focus: of this list, not of one inside it. */
    const findEntries = (): HTMLElement[] =>
        [
            ...(root.value?.querySelectorAll<HTMLElement>(`.${item}:is(a[href], button:enabled)`) ??
                [])
        ].filter((entry) => entry.closest('[popover]') === root.value);

    /** Whether something is, or is in, a button that opens this list. */
    const isInOpener = (target: EventTarget | null): boolean =>
        target instanceof Node &&
        root.value !== null &&
        findPopoverButtons(root.value).some((button) => button.contains(target));

    /** The focus is still on the button, outside the list. */
    const onPageKeydown = (event: KeyboardEvent): void => {
        if (!findOpen() || !isInOpener(event.target)) return;
        const entries = findEntries();
        go(event, { ArrowDown: entries[0], ArrowUp: entries.at(-1) });
    };

    /** Tab went on, out of the list or out of a box one of its entries has opened. */
    const onPageFocusout = ({ target, relatedTarget }: FocusEvent): void => {
        const box = findOpen();
        // Nothing took the focus: a press on the ground of the page, or another window.
        if (!box || box.popover === 'manual' || !(relatedTarget instanceof Element)) return;
        /** In the list, or in a box it has opened: with the list the browser closes that one too. */
        const isWithin = (element: Element): boolean =>
            box.contains(element) || isOpenedFrom(element, box);
        if (
            !(target instanceof Element && isWithin(target)) ||
            isWithin(relatedTarget) ||
            isInOpener(relatedTarget)
        )
            return;
        // It would lie over what has the focus now.
        box.hidePopover();
    };

    /** The page, or the shadow root an app is mounted in: outside that no focus in it is told. */
    let page: Node | undefined;

    const stopListening = (): void => {
        document.removeEventListener('keydown', onPageKeydown, { capture: true });
        page?.removeEventListener('focusout', onPageFocusout as EventListener);
        page = undefined;
    };

    // Keys in the capture phase: where the button is an entry of another list, this comes before the
    // keys of that list.
    const listen = (): void => {
        stopListening();
        document.addEventListener('keydown', onPageKeydown, { capture: true });
        page = root.value?.getRootNode();
        page?.addEventListener('focusout', onPageFocusout as EventListener);
    };

    onMounted(() => {
        // Opened by the user before the page's script ran.
        if (findOpen()) listen();
    });

    onDeactivated(stopListening);

    onBeforeUnmount(stopListening);

    return {
        onBeforetoggle: ({ newState }) => {
            // `toggle` comes later: a quick key after the opening would be lost.
            if (newState === 'open') listen();
        },
        onToggle: ({ newState }) => {
            if (newState === 'closed') stopListening();
        },
        onKeydown: (event) => {
            const entries = findEntries();
            const at = entries.indexOf(event.target as HTMLElement);
            if (at === -1) return;
            go(event, {
                ArrowDown: entries[at + 1],
                ArrowUp: at === 0 ? undefined : entries[at - 1],
                Home: entries[0],
                End: entries.at(-1)
            });
        }
    };
};
