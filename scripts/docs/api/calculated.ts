/**
 * @module
 * The css variables css-ui calculates with. `padding` may take `16px 32px` in css, but not where
 * css-ui writes `calc(var(--button-padding) * 2)`: two lengths there break the whole declaration.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

/** All of css-ui in one file. */
const CSS = 'node_modules/@guebbit/css-ui/dist/css-ui.css';

/** The start of a function that counts with one value. */
const MATHS = /\b(?:calc|min|max|clamp|hypot)\(/g;

/** A colour mixed by a share, which is a percentage and never a length. */
const MIXES = /\bcolor-mix\(/g;

/** Where the bracket that stands open at `start` closes. */
const endOf = (value: string, start: number): number => {
    let depth = 1;
    let index = start;
    for (; depth > 0 && index < value.length; index++)
        depth += { '(': 1, ')': -1 }[value[index]] ?? 0;
    return index;
};

/** What stands in the brackets of such functions. */
const insideOf = (value: string, functions: RegExp): string[] =>
    [...value.matchAll(functions)].map(({ index, 0: opening }) => {
        const start = index + opening.length;
        return value.slice(start, endOf(value, start));
    });

/** The variables a value reads, each with the one it is the fallback of. */
const readNames = (value: string): { name: string; insteadOf?: string }[] => {
    const read = [...value.matchAll(/var\(\s*(--[\w-]+)/g)].map(({ index, 1: name }) => ({
        name,
        index,
        end: endOf(value, index + 'var('.length)
    }));
    return read.map(({ name, index }) => ({
        name,
        insteadOf: read.findLast((other) => other.index < index && index < other.end)?.name
    }));
};

/** What css-ui does with its variables, by their names in css. */
export interface Calculated {
    /** Those that stand in a calculation, also by way of another variable. */
    names: Set<string>;
    /**
     * Those of them that only stand there as the fallback of one other variable, with that one:
     * once it is set, they are free.
     */
    fallbacks: Map<string, string>;
    /** Those that are the share of a colour. */
    shares: Set<string>;
}

/**
 * Reads what a stylesheet calculates with, also by way of another variable: `--a: var(--b)` with
 * `calc(var(--a) * 2)` gives both.
 *
 * @param css - a stylesheet
 */
export const readCalculations = (css: string): Calculated => {
    const names = new Set<string>();
    const shares = new Set<string>();
    const insteadOf = new Map<string, Set<string | undefined>>();
    const reads = new Map<string, string[]>();
    postcss.parse(css).walkDecls(({ prop, value }) => {
        for (const inside of insideOf(value, MATHS))
            for (const { name, insteadOf: other } of readNames(inside)) {
                names.add(name);
                insteadOf.set(name, (insteadOf.get(name) ?? new Set()).add(other));
            }
        for (const inside of insideOf(value, MIXES))
            for (const { name } of readNames(inside)) shares.add(name);
        if (prop.startsWith('--'))
            reads.set(prop, [
                ...(reads.get(prop) ?? []),
                ...readNames(value).map(({ name }) => name)
            ]);
    });
    /** Adds what those in the set are made of. */
    const follow = (found: Set<string>, onFound?: (name: string) => void): void => {
        const open = [...found];
        while (open.length > 0)
            for (const name of reads.get(open.pop()!) ?? []) {
                onFound?.(name);
                if (found.has(name)) continue;
                found.add(name);
                open.push(name);
            }
    };
    follow(names, (name) => insteadOf.set(name, new Set([undefined])));
    follow(shares);
    const fallbacks = [...insteadOf].flatMap(([name, others]): [string, string][] => {
        const [other, ...more] = others;
        return other !== undefined && more.length === 0 ? [[name, other]] : [];
    });
    return { names, fallbacks: new Map(fallbacks), shares };
};

/**
 * The same for css-ui as it is installed.
 *
 * @param root - the repo root
 * @throws {Error} when it finds none: the file has changed, and every table would be wrong
 */
export const readCalculated = (root: string): Calculated => {
    const calculated = readCalculations(readFileSync(path.join(root, CSS), 'utf8'));
    if (calculated.names.size === 0)
        throw new Error(`${CSS} calculates with no variable: read it another way`);
    return calculated;
};
