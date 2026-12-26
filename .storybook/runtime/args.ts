/**
 * @module
 * Between the args of a story and the values of a playground. What a value means, and what a move of
 * a control brings along, the docs' own panel says (`rule.ts`, `state.ts`).
 */
import type { ApiProp, ApiVariable } from '../../scripts/docs/api/types.ts';
import { toTriplet } from '../../src/index.ts';
import { readRange } from '../../docs/.vitepress/theme/playground/controls.ts';
import { toHex } from '../../docs/.vitepress/theme/playground/measure.ts';
import { modelsOf } from '../../docs/.vitepress/theme/playground/print.ts';
import {
    choicesOf,
    controlOf,
    type Playground,
    restingWord
} from '../../docs/.vitepress/theme/playground/rule.ts';
import {
    firstValues,
    saysNothing,
    type Values,
    withChange,
    withValue
} from '../../docs/.vitepress/theme/playground/state.ts';
import { isCarried } from './address.ts';
import { readColor } from './color.ts';

/** What the controls of a story hold. */
export type Args = Readonly<Record<string, unknown>>;

/** The args of a slot and of a css variable: a link takes letters, digits, `_` and `-` only. */
export const SLOT = 'slot_';

export const VARIABLE = 'var_';

/** Whether the component sends a prop back through `update:…`. */
const isModel = ({ name }: ApiProp, { component }: Playground): boolean =>
    modelsOf(component).some((model) => model.name === name);

/**
 * Whether an arg holds the name of a sample: a function or a component fits in no address. A model
 * holds its value, which the component changes.
 *
 * @param prop - whose arg
 * @param playground - whose prop
 */
export const isNamed = (prop: ApiProp, playground: Playground): boolean =>
    prop.name in (playground.settings.samples ?? {}) && !isModel(prop, playground);

/**
 * The name of a sample as an arg: `links: five` is `links five`. An address with another sign than
 * letters, digits, blanks, `_` and `-` loses that arg.
 * https://storybook.js.org/docs/writing-stories/args#setting-args-through-the-url
 *
 * @param name - as the `controls` file writes it
 */
export const sampleWord = (name: string): string => name.replaceAll(/[^\w -]+/g, '');

/**
 * The props with a control of their own. The others keep what the `controls` file gives them.
 *
 * @param playground - whose
 */
export const controlledProps = ({ component, settings }: Playground): ApiProp[] =>
    component.props.filter((prop) => {
        const control = controlOf(prop, settings);
        return control !== undefined && control !== 'reason' && control !== 'sliders';
    });

/** Two args or values, told apart by what they hold: Storybook hands out copies. */
const isSame = (one: unknown, other: unknown): boolean =>
    one === other || JSON.stringify(one) === JSON.stringify(other);

/** What a prop does without a value, when a control can show it: a word, a yes or a no. */
const inForce = (prop: ApiProp, playground: Playground): unknown => {
    const { settings } = playground;
    const resting =
        controlOf(prop, settings) === 'switch'
            ? prop.default === 'true'
            : restingWord(prop, settings)?.[1];
    return resting !== undefined && saysNothing(prop, resting, playground) ? resting : undefined;
};

/** The arg that stands for a value. A prop left out shows the word that is in force. */
const heldBy = (prop: ApiProp, given: unknown, playground: Playground): unknown => {
    const { settings } = playground;
    const value = given === undefined ? inForce(prop, playground) : given;
    if (value === undefined) return undefined;
    if (isNamed(prop, playground)) {
        const sample = choicesOf(prop, settings).find(([, one]) => isSame(one, value));
        return sample && sampleWord(sample[0]);
    }
    return controlOf(prop, settings) === 'checkboxes' ? [value].flat() : value;
};

/** The value an arg stands for; `undefined` leaves the prop out. */
const valueOf = (prop: ApiProp, argument: unknown, playground: Playground): unknown => {
    const { settings } = playground;
    if (argument === undefined) return undefined;
    if (isNamed(prop, playground)) {
        const value = choicesOf(prop, settings).find(
            ([name]) => sampleWord(name) === argument
        )?.[1];
        return saysNothing(prop, value, playground) ? undefined : value;
    }
    if (controlOf(prop, settings) === 'checkboxes') {
        const words = (prop.values ?? []).filter((word) => [argument].flat().includes(word));
        // One word alone, several as a list, none as unset.
        return words.length > 1 ? words : words[0];
    }
    // An emptied field is an unset prop; an emptied model is what the component sends itself.
    if (argument === '' && !isModel(prop, playground)) return undefined;
    return saysNothing(prop, argument, playground) ? undefined : argument;
};

/** Whether a variable takes three bare numbers, with no room for a transparency. */
const isTriplet = ({ type }: ApiVariable): boolean => type === 'triplet';

/** The value of a variable as `vars` takes it. */
const variableOf = (
    variable: ApiVariable,
    range: string | true,
    argument: string | number
): string | number | undefined => {
    if (range !== true)
        return variable.type === 'number'
            ? Number(argument)
            : `${argument}${readRange(range)?.unit ?? ''}`;
    const color = readColor(String(argument));
    if (!color) return undefined;
    const { hex, alpha } = color;
    if (isTriplet(variable)) return toTriplet(hex);
    const digits = Math.round(alpha * 255)
        .toString(16)
        .padStart(2, '0');
    return alpha < 1 ? `${hex}${digits}` : hex;
};

/** The variables a playground starts with. */
const firstVariables = ({ settings }: Playground): Record<string, string | number> => ({
    ...(settings.initial?.vars as Record<string, string | number> | undefined)
});

/** What `vars` holds; `undefined` without any. One without a control stays as it starts. */
const variablesOf = (args: Args, playground: Playground) => {
    const { component, settings } = playground;
    const { vars = {} } = settings;
    const first = firstVariables(playground);
    // Those it starts with, then the others: the order in which the docs' panel has them.
    const held = Object.keys({ ...first, ...vars }).flatMap((name) => {
        if (!(name in vars)) return [[name, first[name]] as const];
        const argument = args[VARIABLE + name] as string | number | undefined;
        const variable = component.variables.find((one) => one.name === name);
        if (!variable || argument === undefined || argument === '') return [];
        const value = variableOf(variable, vars[name], argument);
        return value === undefined ? [] : [[name, value] as const];
    });
    return held.length > 0 ? Object.fromEntries(held) : undefined;
};

/** The arg that stands for the first value of a variable. */
const variableHeld = (range: string | true, value: string | number): string | number | undefined =>
    range === true ? toHex(String(value)) : Number.parseFloat(String(value));

/**
 * The values of the component. One it cannot do without is never missing.
 *
 * @param args - of the story
 * @param playground - whose
 */
export const valuesOf = (args: Args, playground: Playground): Values => {
    const first = firstValues(playground.settings);
    const props = controlledProps(playground);
    const own = new Set(['vars', ...props.map(({ name }) => name)]);
    const given = props.map((prop) => {
        const { name } = prop;
        const argument = args[name];
        // Untouched it is what the `controls` file says, to the letter: `['hover']` stays a list.
        const isFirst = isSame(argument, heldBy(prop, first[name], playground));
        return { name, value: isFirst ? first[name] : valueOf(prop, argument, playground) };
    });
    // The missing ones last: what they get back may hang on the others.
    const inOrder = [...given, { name: 'vars', value: variablesOf(args, playground) }].toSorted(
        (a, b) => Number(a.value === undefined) - Number(b.value === undefined)
    );
    let values: Values = Object.fromEntries(
        Object.entries(first).filter(([name]) => !own.has(name))
    );
    for (const { name, value } of inOrder) values = withValue(values, name, value, playground);
    return values;
};

/**
 * The args a playground starts with.
 *
 * @param playground - whose
 * @param slots - the content the example file gives each slot
 */
export const startArgs = (
    playground: Playground,
    slots: Readonly<Record<string, string>>
): Args => {
    const first = firstValues(playground.settings);
    const variables = firstVariables(playground);
    return Object.fromEntries([
        ...controlledProps(playground).map((prop) => [
            prop.name,
            heldBy(prop, first[prop.name], playground)
        ]),
        ...playground.component.slots.map(({ name }) => [SLOT + name, slots[name] ?? '']),
        ...Object.entries(playground.settings.vars ?? {})
            .filter(([name]) => name in variables)
            .map(([name, range]) => [VARIABLE + name, variableHeld(range, variables[name])])
    ]) as Args;
};

/**
 * What the last move of a control brings along, as the docs' panel does it: `mode="links"` brings
 * links, `multiple` makes a list of the value.
 *
 * @param before - the args before the move
 * @param args - the args now
 * @param playground - whose
 * @returns the args of other controls to set; none when several moved at once, as by a link
 */
export const broughtArgs = (before: Args, args: Args, playground: Playground): Args => {
    const props = controlledProps(playground);
    const moved = props.filter(({ name }) => !isSame(before[name], args[name]));
    if (moved.length !== 1) return {};
    const [prop] = moved;
    const now = valuesOf(args, playground);
    const next = withChange(
        valuesOf(before, playground),
        prop,
        valueOf(prop, args[prop.name], playground),
        playground
    );
    return Object.fromEntries(
        props
            .filter(({ name }) => name !== prop.name && !isSame(now[name], next[name]))
            .map((other) => [other.name, heldBy(other, next[other.name], playground)])
    );
};

/** What is wrong with the colours of the variables, in words. */
const colorNotes = (args: Args, { component, settings }: Playground): string[] =>
    Object.entries(settings.vars ?? {}).flatMap(([name, range]) => {
        const variable = component.variables.find((one) => one.name === name);
        const written = args[VARIABLE + name];
        if (!variable || range !== true || typeof written !== 'string' || !written.trim())
            return [];
        const color = readColor(written);
        if (!color)
            return [
                `${name}: "${written}" is no colour. Write #ff9800, rgb(), hsl() or a name such as teal.`
            ];
        return color.alpha < 1 && isTriplet(variable)
            ? [`${name} takes no transparency: it is drawn without.`]
            : [];
    });

/** An arg by the name its control has. */
const labelOf = (argument: string): string =>
    argument.startsWith(SLOT) ? `#${argument.slice(SLOT.length)}` : argument.replace(VARIABLE, '');

/**
 * What the reader has set and does not get: a colour that cannot be read, a value the address leaves
 * out.
 *
 * @param args - of the story
 * @param start - the args it starts with
 * @param playground - whose
 */
export const notesOf = (args: Args, start: Args, playground: Playground): string[] => {
    const left = Object.entries(args)
        .filter(([name, value]) => !isSame(value, start[name]) && !isCarried(value))
        .map(([name]) => labelOf(name));
    return [
        ...colorNotes(args, playground),
        ...(left.length > 0
            ? [
                  `Not in the address of this page: ${left.join(', ')}. It carries letters without accents, digits, blanks, _ and - only.`
              ]
            : [])
    ];
};
