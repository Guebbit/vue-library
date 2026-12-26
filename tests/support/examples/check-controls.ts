/**
 * @module
 * Whether the `controls` file of a folder fits its components: the contract test asks it.
 */
import {
    isInRange,
    readRange,
    readSide,
    UNSET
} from '../../../docs/.vitepress/theme/playground/controls';
import { controlOf, type ControlSettings } from '../../../docs/.vitepress/theme/playground/rule';
import type { Controls } from '../../../docs/examples/types';
import type { ApiComponent, ApiProp, ApiVariable } from '../../../scripts/docs/api/types';

/** What is wrong with one side of a pair, or with a key of `brings` or `skip`. */
const sideProblem = (
    field: 'apart' | 'brings' | 'skip',
    side: string,
    props: ApiProp[],
    { samples = {} }: ControlSettings
): string | undefined => {
    const { prop: name, word } = readSide(side);
    const prop = props.find((candidate) => candidate.name === name);
    if (!prop) return `${field}: there is no prop "${name}"`;
    return word === undefined ||
        (word === UNSET && !prop.required) ||
        word in (samples[name] ?? {}) ||
        (prop.kind === 'boolean' && ['true', 'false'].includes(word)) ||
        prop.values?.map(String).includes(word)
        ? undefined
        : `${field}: "${name}" has no word "${word}"`;
};

/** What is wrong with the range of one variable. */
const variableProblem = (
    variable: ApiVariable | undefined,
    name: string,
    range: string | true
): string | undefined => {
    if (!variable) return `vars: there is no variable "${name}"`;
    const isColor = variable.type === 'triplet' || variable.type === 'color';
    if (isColor !== (range === true))
        return isColor
            ? `vars: "${name}" is a colour: write true`
            : `vars: "${name}" needs a range, such as '4px 20px'`;
    if (range === true) return undefined;
    const read = readRange(range);
    if (!read) return `vars: "${name}": '${range}' is no range`;
    return variable.type === 'number' && read.unit !== ''
        ? `vars: "${name}" is a plain number, without a unit`
        : undefined;
};

/** What is wrong with the variables a component starts with: the reader could not take one away. */
const firstVariableProblems = ({ initial = {}, vars = {}, skip = {} }: ControlSettings): string[] =>
    Object.entries((initial.vars ?? {}) as Record<string, string | number>).flatMap(
        ([name, value]) => {
            const range = vars[name];
            if (range === undefined)
                return `vars=${name}` in skip
                    ? []
                    : `initial: the variable "${name}" has no control: give it one in vars, or skip 'vars=${name}' with a reason`;
            const read = range === true ? undefined : readRange(range);
            return read && !isInRange(read, value)
                ? `initial: "${name}" is ${value}, where the slider of '${String(range)}' cannot stand`
                : [];
        }
    );

/** What stands in brackets, the innermost first. */
const NESTED = /<[^<>]*>|\([^()]*\)|\{[^{}]*\}/g;

/** A type without what it holds inside: `Record<'a' | 'b', string>` lists no word of its own. */
const outsideOf = (type: string): string => {
    const outside = type.replaceAll(NESTED, '');
    return outside === type ? type : outsideOf(outside);
};

/** The words a type lists: `'text' | 'email'`. */
const wordsOf = ({ type }: ApiProp): string[] =>
    outsideOf(type)
        .split(' | ')
        .flatMap((part) => /^'([^']*)'$/.exec(part)?.[1] ?? []);

/** The words of a prop that its samples leave out in silence: the panel seems to offer all of them. */
const silentWords = (prop: ApiProp, { samples = {}, skip = {} }: ControlSettings): string[] => {
    if (!(prop.name in samples)) return [];
    const offered = new Set(Object.values(samples[prop.name]).flat());
    return wordsOf(prop)
        .filter((word) => !offered.has(word) && !(`${prop.name}=${word}` in skip))
        .map(
            (word) =>
                `samples: "${prop.name}" has no "${word}": add it, or skip '${prop.name}=${word}' with a reason`
        );
};

/** Whether the panel offers a word that has a reason to be left out. */
const isOffered = (
    side: string,
    props: ApiProp[],
    { samples = {}, vars = {} }: ControlSettings
): boolean => {
    const { prop: name, word } = readSide(side);
    if (word === undefined) return false;
    if (name === 'vars') return word in vars;
    const named = samples[name];
    const offered = named
        ? [...Object.keys(named), ...Object.values(named).flat()]
        : (props.find((prop) => prop.name === name)?.values ?? []);
    return offered.map(String).includes(word);
};

/** What is wrong with the settings of one component. */
const settingsProblems = (
    { props, variables }: ApiComponent,
    settings: ControlSettings
): string[] => {
    const {
        initial = {},
        vars = {},
        samples = {},
        skip = {},
        apart = [],
        keeps = [],
        brings = {}
    } = settings;
    const known = new Set(props.map(({ name }) => name));
    const kept = Object.fromEntries(keeps.map((name) => [name, true]));
    const brought = Object.fromEntries(
        Object.values(brings).flatMap((side) => Object.entries(side))
    );
    return [
        ...Object.entries({ initial, samples, keeps: kept, brings: brought }).flatMap(
            ([field, names]) =>
                Object.keys(names)
                    .filter((name) => !known.has(name))
                    .map((name) => `${field}: there is no prop "${name}"`)
        ),
        ...Object.keys(skip).map((side) =>
            sideProblem(
                'skip',
                side,
                props.map((prop) => ({
                    ...prop,
                    values:
                        prop.kind === 'vars'
                            ? variables.map(({ name }) => name)
                            : (prop.values ?? wordsOf(prop))
                })),
                settings
            )
        ),
        ...props.flatMap((prop) => silentWords(prop, settings)),
        ...Object.entries(vars).map(([name, range]) =>
            variableProblem(
                variables.find((variable) => variable.name === name),
                name,
                range
            )
        ),
        ...firstVariableProblems(settings),
        ...apart.flat().map((side) => sideProblem('apart', side, props, settings)),
        ...Object.keys(brings).map((side) => sideProblem('brings', side, props, settings)),
        ...Object.entries(skip)
            .filter(([, reason]) => reason.trim() === '')
            .map(([name]) => `skip: "${name}" has no reason`),
        ...Object.keys(skip)
            .filter((name) => name in samples)
            .map((name) => `"${name}" has samples and a skip: keep one`),
        ...Object.keys(skip)
            .filter((side) => isOffered(side, props, settings))
            .map((side) => `skip: "${side}" is offered all the same: keep one`),
        ...Object.entries(samples)
            .filter(([, named]) => Object.keys(named).length === 0)
            .map(([name]) => `samples: "${name}" is empty`),
        ...props
            .filter(({ name, required }) => required && initial[name] === undefined)
            .map(({ name }) => `initial: the required prop "${name}" is missing`),
        ...props
            .filter((prop) => !(prop.name in skip) && controlOf(prop, settings) === undefined)
            .map(({ name, kind }) =>
                kind === 'vars'
                    ? 'vars: name the variables to show, or skip the prop with a reason'
                    : `the prop "${name}" has no control: give it samples, or skip it with a reason`
            )
    ].filter((problem) => problem !== undefined);
};

/**
 * Compares the `controls` file of a folder with its API data, both ways.
 *
 * @param components - from the API data
 * @param controls - the file
 * @returns one line per problem, the component first
 */
export const checkControls = (components: ApiComponent[], controls: Controls): string[] => [
    ...Object.keys(controls)
        .filter((name) => components.every((component) => component.name !== name))
        .map((name) => `${name}: there is no such component in the folder`),
    ...components.flatMap((component) =>
        component.name in controls
            ? settingsProblems(component, controls[component.name]).map(
                  (problem) => `${component.name}: ${problem}`
              )
            : [`${component.name}: it has no entry`]
    )
];
