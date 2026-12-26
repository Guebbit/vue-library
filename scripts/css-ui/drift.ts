/**
 * @module
 * The rules between the class names our components write and the ones css-ui has.
 */
import type { FolderClasses } from './class-lists';

/** What one component's options file exports. It is read by shape: nothing here comes from `src`. */
export interface ComponentTables {
    /** The component: `UiButton`. */
    name: string;
    options?: Readonly<Record<string, Readonly<Record<string, string | null>>>>;
    parts?: Readonly<Record<string, string>>;
    /** The table of a host-class function. */
    hostOptions?: Readonly<Record<string, Readonly<Record<string, string | null>>>>;
    vars?: { readonly prefix: string; readonly names: Readonly<Record<string, string>> };
}

/** The classes a component writes. An entry with a space holds several, `null` none. */
const writtenClasses = ({ options, parts, hostOptions }: ComponentTables): string[] => {
    const rows = [options, hostOptions].flatMap((table) =>
        Object.values(table ?? {}).flatMap((values) => Object.values(values))
    );
    const entries = [...rows, ...Object.values(parts ?? {})];
    return [...new Set(entries.flatMap((entry) => entry?.split(' ') ?? []))].filter(Boolean);
};

/**
 * Compares one folder of ours with the css-ui component it stands for.
 *
 * @param folder - the css-ui folder
 * @param classes - css-ui's lists for it
 * @param components - the tables of our components in that folder
 * @param leftOut - the folder's `<folder>/left-out.ts`: own class, and why we do not offer it
 * @returns one message per difference
 */
export const classDrift = (
    folder: string,
    classes: FolderClasses,
    components: ComponentTables[],
    leftOut: Readonly<Record<string, string>> = {}
): string[] => {
    const known = new Set([...classes.own, ...classes.inherited, ...classes.shared]);
    const written = new Set(components.flatMap((component) => writtenClasses(component)));
    return [
        ...components.flatMap((component) =>
            writtenClasses(component)
                .filter((name) => !known.has(name))
                .map(
                    (name) =>
                        `${component.name} writes ${name}, which css-ui's ${folder} does not have`
                )
        ),
        ...classes.own
            .filter((name) => !written.has(name) && !Object.hasOwn(leftOut, name))
            .map(
                (name) =>
                    `css-ui's ${folder} has a class we do not use: ${name}. Give it an option or a part, or a reason in left-out.ts`
            ),
        ...Object.entries(leftOut).flatMap(([name, reason]) => [
            ...(written.has(name) || !classes.own.includes(name)
                ? [`left-out.ts: ${name} is not needed`]
                : []),
            ...(reason.trim() === '' ? [`left-out.ts: ${name} has no reason`] : [])
        ]),
        ...components.flatMap(({ name: component, vars }) =>
            Object.keys(vars?.names ?? {})
                .map((name) => `--${vars?.prefix ?? ''}-${name}`)
                .filter((name) => vars?.prefix !== folder || !classes.variables.includes(name))
                .map(
                    (name) => `${component} offers ${name}, which css-ui's ${folder} does not read`
                )
        )
    ];
};
