/**
 * @module
 * The ids of the library: the app's, or Vue's own, which are equal on server and browser.
 */
import { computed, type ComputedRef, type MaybeRefOrGetter, toValue, useId } from 'vue';

/**
 * The given id, else one from Vue. No component makes an id in another way.
 *
 * @example const id = useUiId(() => props.id);
 */
export const useUiId = (id?: MaybeRefOrGetter<string | undefined>): ComputedRef<string> => {
    const ownId = useId();

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- Vue 3.5.0, the oldest we take, types it as possibly missing; inside `setup` it never is.
    return computed(() => toValue(id) || (ownId ?? ''));
};
