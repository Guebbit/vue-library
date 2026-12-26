/**
 * @module
 * Keeps an element that opens by itself (`<details>`, `<dialog>`, a popover) and the prop `open`
 * equal. The browser opens and closes it; this tells the app, and undoes what the app refuses.
 *
 * The app may answer a few steps later: `open` that stands in the address changes when the router is
 * done. So it is asked for its answer in the next task, not in the same one.
 */
import { computed, type ComputedRef, onMounted, useModel, watch } from 'vue';

/** How the element's own state is read and set. */
export interface OpenElement {
    /** Whether the first render, so also the server's HTML, draws it open. */
    drawn: boolean;
    /** `false` while there is no element. */
    isOpen: () => boolean;
    /**
     * Does nothing while there is no element. `isRefusal`: the app did not take what the user did, so
     * all is to be as it was before.
     */
    setOpen: (open: boolean, isRefusal: boolean) => void;
    /** Whether it stays closed whatever `open` says, and tells nothing: a disabled field. */
    isBlocked?: () => boolean;
}

/** What `useOpenModel` gives back. */
export interface OpenModel {
    /** Whether it is to be open now. */
    isOpen: ComputedRef<boolean>;
    /** Tells the app what the element is now, and later sets the element to the app's answer. */
    read: () => void;
    /** Sets the element to the model. */
    write: () => void;
}

/**
 * Ties `open` to the element. Call `read` from the native event that says the state has changed.
 *
 * A change of the app's own is never sent back: by the time the event comes, both are equal.
 *
 * @param props - the component's props, with `open` declared as `default: undefined`
 * @param element - the element's own state
 */
export const useOpenModel = (
    props: Readonly<{ open?: boolean }>,
    element: OpenElement
): OpenModel => {
    const model = useModel(props, 'open');

    const isOpen = computed(() => Boolean(model.value) && element.isBlocked?.() !== true);

    const isEqual = (): boolean => element.isOpen() === isOpen.value;

    const write = (): void => {
        if (!isEqual()) element.setOpen(isOpen.value, false);
    };

    /** What the app was told and has not answered yet: it hears each change once. */
    let told: boolean | undefined;

    const read = (): void => {
        const isNow = element.isOpen();
        if (isEqual() || told === isNow) return;
        if (element.isBlocked?.()) {
            write();
            return;
        }
        told = isNow;
        model.value = isNow;
        // A refusal changes nothing that could be watched.
        setTimeout(() => {
            if (told === isNow) told = undefined;
            // Changed once more meanwhile: that has an event of its own.
            if (element.isOpen() === isNow && !isEqual()) element.setOpen(!isNow, true);
        }, 0);
    };

    // After the page is drawn again.
    watch(isOpen, write, { flush: 'post' });

    onMounted(() => {
        // Not as it was drawn: the user was faster than the page's script.
        if (element.isOpen() === element.drawn) write();
        else read();
    });

    return { isOpen, read, write };
};
