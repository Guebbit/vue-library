/**
 * @module
 * Lists that may still be loading.
 */

/**
 * What is there of a list of objects. Data that has not arrived yet may be `null`, or a list with
 * holes: `null`, `undefined`, or what `isReady && { … }` leaves. Not for a list of values, where
 * `false`, `''` and `0` are values.
 *
 * @example present(props.options).map(({ value, label }) => …)
 */
export const present = <T>(list: readonly T[] | null | undefined): NonNullable<T>[] =>
    (list ?? []).filter((item): item is NonNullable<T> => Boolean(item));
