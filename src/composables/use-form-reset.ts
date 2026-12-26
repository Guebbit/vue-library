/**
 * @module
 * What a form's reset does to a held value. The browser resets its own boxes and tells Vue
 * nothing: alone, box and `v-model` disagree afterwards.
 */
import { onActivated, onBeforeUnmount, onDeactivated, onMounted, type Ref } from 'vue';

/** A list is copied, so that nobody changes the first value by accident. */
const copy = <T>(value: T): T => (Array.isArray(value) ? ([...value] as T) : value);

/** Whether two held values are equal, lists item by item. */
const isSame = (one: unknown, other: unknown): boolean =>
    Array.isArray(one) && Array.isArray(other)
        ? one.length === other.length && one.every((item, index) => Object.is(item, other[index]))
        : Object.is(one, other);

/**
 * On a reset of the form around it, by a button or by script, gives a control the value it had at
 * its first render, in the box and in the model alike. Later changes by the app do not move that
 * value. `@reset.prevent` stops it, as it stops the browser's own.
 *
 * Call it once per held value, in the component that calls `useModel`: a group once, its members
 * never.
 *
 * @param element - a native control of the component when it has one, for a group too: only that
 *   knows `form="id"`. Else its root. Asked anew at each reset.
 * @param model - what `useModel` returned
 * @param write - puts a value into the native controls, as their default and as their state.
 *   Without native controls there is nothing to do.
 *
 * @example
 * useFormReset(() => control.value, model, (value) => {
 *     if (control.value) control.value.value = control.value.defaultValue = value ?? '';
 * });
 */
export const useFormReset = <T>(
    element: () => HTMLElement | null | undefined,
    model: Ref<T>,
    write: (value: T) => void
): void => {
    const first = copy(model.value);

    let root: Node | undefined;

    let timer: ReturnType<typeof setTimeout> | undefined;

    /** The form it belongs to now. */
    const currentForm = (): HTMLFormElement | null | undefined => {
        const control = element();
        return (
            (control as Partial<HTMLInputElement> | null | undefined)?.form ??
            control?.closest('form')
        );
    };

    /** Runs after the app's own listeners and before the browser resets. */
    const restore = (event: Event): void => {
        if (event.defaultPrevented) return;
        write(copy(first));
        if (!isSame(model.value, first)) model.value = copy(first);
        // The app may hold another value than was asked for: the box shows what it holds. Not
        // `nextTick`: after a click that runs before the browser resets.
        clearTimeout(timer);
        timer = setTimeout(() => {
            write(model.value);
        }, 0);
    };

    /**
     * Hears each reset of the page first, and only then listens on the form itself: so it comes
     * after every listener of the app, and `@reset.stop` cannot hide the event.
     */
    const listen = (event: Event): void => {
        const form = currentForm();
        if (form && event.target === form) form.addEventListener('reset', restore, { once: true });
    };

    const start = (): void => {
        root = element()?.getRootNode();
        root?.addEventListener('reset', listen, true);
    };

    const stop = (): void => {
        root?.removeEventListener('reset', listen, true);
        clearTimeout(timer);
    };

    onMounted(start);

    // In a KeepAlive this comes after `onMounted` too, and the same listener counts once.
    onActivated(start);

    onDeactivated(stop);

    onBeforeUnmount(stop);
};
