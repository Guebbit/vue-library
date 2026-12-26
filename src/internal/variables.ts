/**
 * @module
 * The prop `vars`: css-ui's own variables, by css-ui's own names.
 */
import { getCurrentInstance } from 'vue';
import type { ColorTriplet, CssColor } from './color';
import { warn } from './warn';

/**
 * What a variable takes. A number is written as it is, never with `px`.
 */
export interface VarValues {
    /** Any CSS value as text: `'8px'`, `'0.3s'`, `'10deg'`. */
    css: string;
    /** A plain number, or a variable that holds one: scales, counts. */
    number: number | `var(--${string})`;
    /** Three numbers without commas. */
    triplet: ColorTriplet;
    /** A whole CSS colour. */
    color: CssColor;
}

/**
 * The variables a component offers, exported as `vars` from its options file. Names are css-ui's,
 * in kebab case and without the prefix, so css-ui's own table can be read as it is.
 *
 * @example
 * export const vars = {
 *     prefix: 'button',
 *     names: { padding: 'css', 'main-color': 'triplet' }
 * } as const satisfies VarTable;
 */
export interface VarTable {
    /** The css-ui component name. */
    readonly prefix: string;
    /** Each variable, with what it takes. */
    readonly names: Readonly<Record<string, keyof VarValues>>;
}

/**
 * The type of the prop `vars`, read from the table.
 *
 * @example vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
 */
export type Vars<Table extends VarTable> = {
    readonly [Name in keyof Table['names']]?: VarValues[Table['names'][Name]];
};

/**
 * The values of `vars` that are set and whose name the table has. The types refuse another name in a
 * literal only, so the component that is drawn says which one it leaves out. For a component that
 * hands its `vars` on to another one; the others need `varStyle` alone.
 *
 * In a `computed`: it gives a new object each time, and that alone draws the other one again.
 *
 * @example const ownVars = computed(() => knownVars(vars, props.vars));
 */
export const knownVars = <const Table extends VarTable>(
    table: Table,
    values: Vars<Table> | null | undefined
): Vars<Table> =>
    Object.fromEntries(
        Object.entries(values ?? {}).filter(([name, value]) => {
            if ((value ?? '') === '') return false;
            const isKnown = Object.hasOwn(table.names, name);
            if (!isKnown)
                warn(
                    getCurrentInstance()?.type.name ?? table.prefix,
                    `\`vars\` has no \`${name}\`, so it is not written. The names are css-ui’s, without \`--\` and the prefix.`
                );
            return isKnown;
        })
    ) as Vars<Table>;

/**
 * The one door for variable names: writes `--<prefix>-<name>` for each set value, as a
 * `style` to spread on the css-ui root. With nothing set it gives no key, because Vue's server
 * renderer writes `style=""` for `style={undefined}`.
 *
 * @example <button {...varStyle(vars, props.vars)}> // { style: { '--button-padding': '12px' } }
 */
export const varStyle = <const Table extends VarTable>(
    table: Table,
    values: Vars<Table> | undefined
): { style?: Record<`--${string}`, string | number> } => {
    const set = Object.entries<unknown>(knownVars(table, values)).map(([name, value]) => [
        `--${table.prefix}-${name}`,
        value
    ]);
    return set.length === 0
        ? {}
        : { style: Object.fromEntries(set) as Record<`--${string}`, string | number> };
};
