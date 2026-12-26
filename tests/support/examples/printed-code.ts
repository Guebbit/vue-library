/**
 * @module
 * The codes a playground prints: at its start, after each single move of one of its controls, and on
 * walks of several moves.
 */
import { clashesOf, readRange } from '../../../docs/.vitepress/theme/playground/controls';
import {
    type PlaygroundSource,
    printPlayground
} from '../../../docs/.vitepress/theme/playground/print';
import {
    choicesOf,
    type ControlKind,
    controlOf,
    type Playground
} from '../../../docs/.vitepress/theme/playground/rule';
import {
    firstValues,
    type Values,
    withChange,
    withValue
} from '../../../docs/.vitepress/theme/playground/state';
import type { ApiComponent, ApiProp } from '../../../scripts/docs/api/types';

/** One printed code, and the move that gives it. */
export interface PrintedCode {
    /** `start`, or `size=xs`. */
    move: string;
    code: string;
}

/** What a reader can set a control to: a name for it, and the value. */
type Setting = readonly [name: string, value: unknown];

const UNSET: Setting = ['unset', undefined];

/** No tag has room for it: the code writes it in the script. */
const LONG_TEXT = 'A text that is far too long for the tag, so the code gives it a name of its own';

/** Every setting of one control, `unset` where it offers that. */
const settingsOf = (
    prop: ApiProp,
    control: Exclude<ControlKind, 'sliders' | 'reason'>,
    start: Values,
    { settings }: Playground
): Setting[] => {
    const words = choicesOf(prop, settings);
    const present = new Set([start[prop.name] ?? []].flat());
    const all: Record<typeof control, Setting[]> = {
        words,
        swatches: words,
        select: words,
        switch: words,
        three: words,
        checkboxes: words.map(([name, word]) => {
            // One press of its box: the others stay.
            const picked = (prop.values ?? []).filter((one) => present.has(one) !== (one === word));
            return [`${name} pressed`, picked.length > 1 ? picked : picked[0]];
        }),
        text: [
            ['text', 'Another text'],
            ['a long text', LONG_TEXT]
        ],
        number: [['3', 3]],
        date: [['date', '2031-03-05T09:30']]
    };
    return [...all[control], UNSET];
};

/**
 * Every single move of a control, and the values it gives.
 *
 * @param start - what the controls hold before it
 * @param playground - whose controls
 */
export const movesFrom = (
    start: Values,
    playground: Playground
): [move: string, values: Values][] => {
    const { component, settings } = playground;
    return component.props.flatMap((prop): [move: string, values: Values][] => {
        const control = controlOf(prop, settings);
        if (control === undefined || control === 'reason') return [];
        if (control === 'sliders')
            return Object.entries(settings.vars ?? {}).map(([name, range]) => {
                const { min, unit } = readRange(String(range)) ?? {};
                const { type } = component.variables.find((one) => one.name === name)!;
                const amount = type === 'number' ? min : `${min}${unit}`;
                const color = type === 'triplet' ? '1 2 3' : '#010203';
                const value = range === true ? color : amount;
                const vars = { ...(start.vars as object | undefined), [name]: value };
                return [`vars ${name}`, withValue(start, 'vars', vars, playground)];
            });
        return settingsOf(prop, control, start, playground).map(([name, value]) => [
            `${prop.name}=${name}`,
            withChange(start, prop, value, playground)
        ]);
    });
};

/** Whether the panel itself calls the values impossible together: it says so beside both controls. */
const hasClash = (values: Values, playground: Playground): boolean =>
    playground.component.props.some(({ name }) => clashesOf(name, values, playground).length > 0);

/** Keeps the codes of one playground, each once, with the first move that gave it. */
const collectCodes = (playground: Playground, source: PlaygroundSource) => {
    const { component, settings } = playground;
    const codes = new Map<string, string>();
    return {
        /** Values that clash are left out. */
        add: (move: string, values: Values): void => {
            if (hasClash(values, playground)) return;
            const code = printPlayground(source, component, {
                values,
                samples: settings.samples ?? {}
            });
            if (!codes.has(code)) codes.set(code, move);
        },
        list: (): PrintedCode[] => [...codes].map(([code, move]) => ({ code, move }))
    };
};

/**
 * All single moves of one playground, printed.
 *
 * @param component - its API
 * @param settings - its entry in the `controls` file
 * @param source - its example file
 */
export const printEveryChange = (
    component: ApiComponent,
    settings: Playground['settings'],
    source: PlaygroundSource
): PrintedCode[] => {
    const playground: Playground = { component, settings };
    const { add, list } = collectCodes(playground, source);
    const first = firstValues(settings);
    // A word that brings others along is a start of its own: what is right beside it may differ.
    const starts = Object.keys(settings.brings ?? {}).map((side): [string, Values] => {
        const prop = component.props.find(({ name }) => name === side.split('=', 1)[0])!;
        const word = side.slice(prop.name.length + 1);
        const value =
            word === 'unset' ? undefined : (settings.samples?.[prop.name]?.[word] ?? word);
        return [`${side}, `, withChange(first, prop, value, playground)];
    });
    for (const [before, start] of [['', first] as const, ...starts]) {
        add(`${before}start`, start);
        for (const [move, values] of movesFrom(start, playground)) add(`${before}${move}`, values);
    }
    return list();
};

/** The Lehmer generator, "minimal standard". https://en.wikipedia.org/wiki/Lehmer_random_number_generator */
const LEHMER = { factor: 48_271, modulus: 2 ** 31 - 1 };

/** Numbers from 0 to 1 that are the same in every run: they start from the letters of a name. */
const chanceOf = (name: string): (() => number) => {
    let state = 1;
    for (const letter of name) state = (state * 31 + letter.codePointAt(0)!) % LEHMER.modulus;
    return () => {
        state = (state * LEHMER.factor) % LEHMER.modulus;
        return state / LEHMER.modulus;
    };
};

/** A move with each of those before it. */
const pairsOf = (move: string, trail: string[]): string[] =>
    trail.map((other) => [move, other].toSorted().join(' and '));

/**
 * Walks through one playground: each takes every control once, in an order of its own, and is printed
 * half way and at its end. What two controls do to each other shows in no single move, so each step
 * takes the setting that stands beside the most others for the first time. A component always walks
 * the same way, whatever others there are.
 *
 * @param component - its API
 * @param settings - its entry in the `controls` file
 * @param source - its example file
 * @param walks - how many
 */
export const printWalks = (
    component: ApiComponent,
    settings: Playground['settings'],
    source: PlaygroundSource,
    walks: number
): PrintedCode[] => {
    const playground: Playground = { component, settings };
    const { add, list } = collectCodes(playground, source);
    const chance = chanceOf(component.name);
    const met = new Set<string>();
    const countNew = (pairs: string[]): number => pairs.filter((pair) => !met.has(pair)).length;
    for (let walk = 0; walk < walks; walk += 1) {
        let values = firstValues(settings);
        const trail: string[] = [];
        const order = component.props
            .map(({ name }) => ({ name, place: chance() }))
            .toSorted((one, other) => one.place - other.place);
        for (const [index, { name }] of order.entries()) {
            const moves = movesFrom(values, playground).filter(
                ([move, next]) => move.split(/[= ]/, 1)[0] === name && !hasClash(next, playground)
            );
            const [best] = moves
                .map(([move, next]) => {
                    const pairs = pairsOf(move, trail);
                    return { move, next, pairs, fresh: countNew(pairs), place: chance() };
                })
                .toSorted((one, other) => other.fresh - one.fresh || one.place - other.place);
            if (best) {
                for (const pair of best.pairs) met.add(pair);
                values = best.next;
                trail.push(best.move);
            }
            if (index + 1 === Math.ceil(order.length / 2) || index + 1 === order.length)
                add(trail.join(', '), values);
        }
    }
    return list();
};
