/**
 * @module
 * Whether the examples of a folder draw every class its options can write, and draw it in the right
 * kind of file.
 */
import { optionRows, type OptionTable } from '../../../src/internal/option-table';

/** A folder's option table, `options` or `hostOptions`, with the name a message gives it. */
export interface NamedTable {
    name: string;
    table: OptionTable;
}

/** The classes drawn by the examples of a folder. */
export interface DrawnClasses {
    compared: ReadonlySet<string>;
    ours: ReadonlySet<string>;
    /** Those in css-ui's own examples of the folder, each with a file that has it. */
    reference: ReadonlyMap<string, string>;
}

/**
 * The class names in a piece of html.
 *
 * @param html - rendered or written
 */
export const classesIn = (html: string): string[] =>
    [...html.matchAll(/\sclass="([^"]*)"/g)].flatMap(([, names]) =>
        names.split(/\s+/).filter(Boolean)
    );

/**
 * Checks each class of the tables.
 *
 * @param tables - the folder's option tables
 * @param drawn - the classes its examples draw
 * @returns what is missing or in the wrong file, in words
 */
export const checkCoverage = (tables: NamedTable[], drawn: DrawnClasses): string[] =>
    tables.flatMap(({ name, table }) =>
        optionRows(table).flatMap(({ option, value, classes }) =>
            classes.flatMap((className) => {
                const said = `${name} · ${option} "${value}" writes the class "${className}"`;
                if (drawn.compared.has(className)) return [];
                const file = drawn.reference.get(className);
                if (file !== undefined)
                    return [
                        `${said}, which css-ui draws in ${file}: reproduce that file, or another that has it`
                    ];
                return drawn.ours.has(className)
                    ? []
                    : [`${said}, and no example draws it: add an \`ours-\` file`];
            })
        )
    );
