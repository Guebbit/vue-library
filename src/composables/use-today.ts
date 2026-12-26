/**
 * @module
 * Today, known only in the browser.
 */
import { computed, type MaybeRefOrGetter, onMounted, type Ref, shallowRef, toValue } from 'vue';
import { type DateParts, dateParts, type DateSettings } from '../internal/dates';
import { useComponentName } from './use-component-name';

/**
 * Today in the given zone and language. `undefined` on the server and in the first render, so both
 * write the same html. It follows changed settings, and does not tick at midnight.
 *
 * To see whether a date is today, compare `day`, `month` and `year` made with the same settings;
 * `datetime` holds the moment of mounting.
 */
export const useToday = (
    settings: MaybeRefOrGetter<DateSettings>
): Readonly<Ref<DateParts | undefined>> => {
    const component = useComponentName();

    const now = shallowRef<number>();

    onMounted(() => {
        now.value = Date.now();
    });

    return computed(() =>
        now.value === undefined ? undefined : dateParts(now.value, toValue(settings), component)
    );
};
