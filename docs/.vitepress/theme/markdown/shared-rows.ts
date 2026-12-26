/**
 * @module
 * The rows that most components of a large folder have alike, taken out of each one's tables, so
 * that a page prints them once: Input Choice has seven components with nearly the same variables.
 */

/** The rows of a component's tables, by table, each row as its cells. */
export type Rows = Partial<Record<string, string[][]>>;

/** What {@link shareRows} makes of them. */
export interface SharedRows {
    /** What more than half have, those on all of them first. */
    shared: { names: string[]; rows: Rows }[];
    /** What is left of each component that has any row at all. */
    own: [name: string, rows: Rows][];
}

/** One row of one table, as text. */
const keyOf = (table: string, row: string[]): string => JSON.stringify([table, row]);

/** A smaller group stays with its components: a table of two rows saves nobody a way. */
const LEAST = 3;

/**
 * Takes out the rows that more than half of the components have, cell by cell the same. Together
 * the parts still say of each component all it had.
 *
 * @param components - each with its rows
 */
export const shareRows = (components: [name: string, rows: Rows][]): SharedRows => {
    const owners = new Map<string, string[]>();
    for (const [name, rows] of components)
        for (const [table, list] of Object.entries(rows))
            for (const row of list ?? []) {
                const key = keyOf(table, row);
                owners.set(key, [...(owners.get(key) ?? []), name]);
            }

    const groups = new Map<string, { names: string[]; rows: Rows; keys: string[] }>();
    for (const [key, names] of owners) {
        if (names.length * 2 <= components.length) continue;
        const [table, row] = JSON.parse(key) as [string, string[]];
        const group = groups.get(String(names)) ?? { names, rows: {}, keys: [] };
        (group.rows[table] ??= []).push(row);
        group.keys.push(key);
        groups.set(String(names), group);
    }
    const shared = [...groups.values()]
        .filter(({ names, keys }) => names.length === components.length || keys.length >= LEAST)
        .toSorted((a, b) => b.names.length - a.names.length);
    const taken = new Set(shared.flatMap(({ keys }) => keys));

    return {
        shared: shared.map(({ names, rows }) => ({ names, rows })),
        own: components
            .filter(([, rows]) => Object.values(rows).some((list) => list!.length > 0))
            .map(([name, rows]) => [
                name,
                Object.fromEntries(
                    Object.entries(rows).map(([table, list]) => [
                        table,
                        list!.filter((row) => !taken.has(keyOf(table, row)))
                    ])
                )
            ])
    };
};
