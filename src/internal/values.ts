/**
 * @module
 * What a component with `v-model` holds and sends.
 *
 * - `undefined` is no `v-model`; `null` is nothing chosen, or an empty number. Never `''` for a number.
 * - The option's own value is sent, with its type: the number `1` never comes back as `'1'`.
 * - A list is always a new array, the newly chosen value last; the app's array is never changed.
 */

/** What an option may be worth: a native control sends text in a form, and an object has none. */
export type ChoiceValue = string | number;

/** `true` for a union of several members. */
type IsUnion<T, TAll = T> = T extends unknown ? ([TAll] extends [T] ? false : true) : never;

/**
 * `T`, but one single literal is widened to its kind: `model-value="golden"` beside a list of
 * `string` values compiles. A union of words stays exact. For the list, the slots and the event of
 * a generic choice component.
 *
 * @example items: readonly Item<Bound<T>>[]
 */
export type Bound<T extends ChoiceValue> =
    true extends IsUnion<T> ? T : T extends string ? string : T extends number ? number : T;

/**
 * What a list of choices may hold. `T` stands beside {@link Bound}, which TypeScript cannot work out
 * while `T` is still open: inside a generic component of an app the list has the type `T` itself.
 * `NoInfer`: what is held decides the type, or a wrong option would only widen it.
 *
 * @example options: readonly ChoiceOption<Offered<T>>[]
 */
export type Offered<T extends ChoiceValue> = NoInfer<T> | Bound<T>;

/** What an event sends for such a list: always a `T`, for the same open `T`. */
export type Told<T extends ChoiceValue> = NoInfer<T> & Bound<T>;

/**
 * One value, or a list with `multiple`.
 *
 * The list may be `readonly`, as a store gives it: the library never changes the app's list.
 *
 * @example Held<'a' | 'b', true> // readonly ('a' | 'b')[]
 */
export type Held<T, TMultiple extends boolean | undefined = false> = TMultiple extends true
    ? readonly T[]
    : T | null;

/**
 * What `update:modelValue` sends where the user cannot undo a choice: never `null`, or `v-model` on
 * `ref('left')` is a type error. The prop still takes {@link Held}.
 */
export type Sent<T, TMultiple extends boolean | undefined = false> = TMultiple extends true
    ? T[]
    : T;

/** The types `UiInput` accepts. Checkbox, radio, file, range and buttons are other components or not offered. */
export type InputType =
    | 'text'
    | 'email'
    | 'password'
    | 'search'
    | 'tel'
    | 'url'
    | 'number'
    | 'date'
    | 'datetime-local'
    | 'month'
    | 'week'
    | 'time'
    | 'color';

/** What `UiInput` holds. Dates and times stay the browser's own text. */
export type InputValue<Type extends InputType = 'text'> = Type extends 'number'
    ? number | null
    : string;

/** `modelValue` per component. `TMultiple` is the component's `multiple` prop. */
export interface HeldValues<
    T extends ChoiceValue,
    TMultiple extends boolean = false,
    Type extends InputType = 'text'
> {
    UiButtonGroup: Held<T, TMultiple>;
    UiInput: InputValue<Type>;
    UiInputTextarea: string;
    /** A list when the app binds a list: `value` is added or taken away. */
    UiInputChoiceCheckbox: boolean | readonly T[];
    UiInputChoiceSwitch: boolean;
    /** `type="checkbox"`: as Checkbox. `type="radio"`: one of many. */
    UiInputChoiceCard: boolean | readonly T[] | T | null;
    /** Used alone, with its own `v-model`. Inside a group the group holds the value. */
    UiInputChoiceRadio: T | null;
    UiInputChoiceRadioGroup: T | null;
    UiInputChoiceSegmented: Held<T, TMultiple>;
    UiInputChoiceRating: number | null;
    UiInputSelect: T | null;
    UiInputSelectList: Held<T, TMultiple>;
    UiInputSelectTags: readonly string[];
    /** Unset `multiple` means `true` here, and only here. */
    UiInputSelectChips: Held<T, TMultiple>;
    UiInputUpload: Held<File, TMultiple>;
    UiInputUploadZone: Held<File, TMultiple>;
    UiInputUploadAvatar: File | null;
    UiCardChooseOption: Held<T, TMultiple>;
    /** Only with `mode="choice"`. */
    UiPanelStrips: T | null;
}

/** One entry of a component that takes `options`. */
export interface ChoiceOption<T extends ChoiceValue = ChoiceValue> {
    value: T;
    label: string;
    /** Second, quieter text. */
    note?: string;
    disabled?: boolean;
}

/** Options under a heading. The select family takes a mix of both shapes in `options`. */
export interface ChoiceOptionGroup<T extends ChoiceValue = ChoiceValue> {
    label: string;
    options: readonly ChoiceOption<T>[];
}
