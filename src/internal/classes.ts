/**
 * @module
 * The one door for class names: every `class` of a render goes through `uiClass` or
 * `classProp`, and its names come from the component's option table and parts.
 */
import type { Color } from './color';
import type { BorderKey, CardBorder, OptionTable, OptionValues } from './option-table';

/** What the class functions take: a name, nothing, or a list of both, nested as it comes. */
export type ClassName = string | false | null | undefined | readonly ClassName[];

/** The names that are set, in one flat list. */
const flatten = (names: readonly ClassName[]): string[] =>
    names.flatMap((name) => (typeof name === 'object' && name ? flatten(name) : name || []));

/**
 * Joins class names. Gives `undefined`, never `''`, when nothing is left: css-ui has rules for
 * elements without the attribute.
 *
 * @example class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
 */
export const uiClass = (...names: ClassName[]): string | undefined =>
    flatten(names).join(' ') || undefined;

/**
 * The same as a prop to spread, for an element that may end without any class: Vue's server
 * renderer writes `class=""` for `class={undefined}`.
 *
 * @example <li {...classProp(isActive && parts.active)}>
 */
export const classProp = (...names: ClassName[]): { class?: string } => {
    const name = uiClass(...names);
    return name === undefined ? {} : { class: name };
};

/**
 * The classes of the values that are set, in table order. Unset, `false`, `null` rows and words
 * the table does not have give none.
 */
export const optionClasses = <const Table extends OptionTable>(
    table: Table,
    values: OptionValues<Table>
): string[] => {
    const set = values as Readonly<Record<string, unknown>>;
    return Object.entries(table).flatMap(([option, words = {}]) =>
        [set[option]].flat().flatMap((value) => {
            const word = String(value);
            // Own rows only: `constructor` is a key of every object.
            return (Object.hasOwn(words, word) && words[word]) || [];
        })
    );
};

/**
 * `use-<key>` for any colour, an app's own included: the one class name that is built.
 *
 * @example roleClass('primary') // 'use-primary'
 */
export const roleClass = (color: Color | undefined): string | undefined =>
    color ? `use-${color}` : undefined;

/**
 * The table keys of a `border` prop, for `optionClasses`, in the order given. An entry that is not
 * there yet draws nothing.
 *
 * @example borderKeys({ side: 'left', when: 'hover' }) // ['left-hover']
 */
export const borderKeys = (
    border: CardBorder | readonly (CardBorder | null | undefined)[] | null | undefined
): readonly BorderKey[] =>
    [border]
        .flat()
        .flatMap((line): BorderKey[] => (line ? [`${line.side ?? 'all'}-${line.when}`] : []));
