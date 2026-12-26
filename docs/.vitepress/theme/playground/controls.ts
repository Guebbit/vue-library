/**
 * @module
 * What the `controls` file writes in short: the range of a slider, and the sides of a pair.
 */
import { choicesOf, type Playground, restingWord } from './rule.ts';

/** The two ends of a slider. */
export interface SliderRange {
    min: number;
    max: number;
    step: number;
    /** `px`, `%`, or `''`. */
    unit: string;
}

/** A number and its unit. */
const AMOUNT = /^(-?(?:\d+(?:\.\d+)?|\.\d+))([a-z%]*)$/;

/**
 * Reads `4px 20px`; `undefined` when it is no range.
 *
 * @param text - from and to
 */
export const readRange = (text: string): SliderRange | undefined => {
    const [from, to, ...more] = text.split(' ').map((part) => AMOUNT.exec(part));
    if (!from || !to || more.length > 0) return undefined;
    const [min, max] = [Number(from[1]), Number(to[1])];
    // A bare 0 takes the unit of the other end.
    const unit = to[2] || from[2];
    if (min >= max || (from[2] !== unit && min !== 0) || (to[2] !== unit && max !== 0))
        return undefined;
    return { min, max, unit, step: Number(((max - min) / 100).toPrecision(1)) };
};

/**
 * Reads `14px`; `undefined` when it is no plain number with a unit.
 *
 * @param text - as css writes it
 */
export const readAmount = (text: string): { amount: number; unit: string } | undefined => {
    const found = AMOUNT.exec(text);
    return found ? { amount: Number(found[1]), unit: found[2] } : undefined;
};

/**
 * Whether a slider can stand at a value: a number of its unit, between its ends.
 *
 * @param range - from {@link readRange}
 * @param value - as `vars` holds it: `14px`
 */
export const isInRange = ({ min, max, unit }: SliderRange, value: string | number): boolean => {
    const read = readAmount(String(value));
    return (
        read !== undefined &&
        (read.unit === unit || read.amount === 0) &&
        read.amount >= min &&
        read.amount <= max
    );
};

/** The word of a side that stands for a prop left out: `mode=unset`. */
export const UNSET = 'unset';

/**
 * Reads one side of a pair, or one word of a prop: `size=xs`, `pushDown`.
 *
 * @param side - the prop, and its word
 */
export const readSide = (side: string): { prop: string; word: string | undefined } => {
    const [prop, word] = side.split('=') as [string, string | undefined];
    return { prop, word };
};

/** The prop a side names, when the component has it. */
const propOf = (side: string, { component }: Playground) =>
    component.props.find(({ name }) => name === readSide(side).prop);

/** A side with the word that is in force in place of `unset`: `mode=unset` is `mode=card`. */
const inForce = (side: string, playground: Playground): string => {
    const { prop, word } = readSide(side);
    const found = word === UNSET ? propOf(side, playground) : undefined;
    const resting = found && restingWord(found, playground.settings);
    return resting ? `${prop}=${resting[0]}` : side;
};

/**
 * Whether the values have one side of a pair: a word, `unset`, or the name of a sample. A prop left
 * out has the word that is in force without it. A yes/no that is off is as good as unset.
 *
 * @param side - `size=xs`, `pushDown`
 * @param values - what the component has
 * @param playground - whose
 */
export const hasSide = (
    side: string,
    values: Readonly<Record<string, unknown>>,
    playground: Playground
): boolean => {
    const { prop, word } = readSide(inForce(side, playground));
    const value = values[prop];
    if (word === undefined) return value !== undefined && value !== false;
    const found = propOf(side, playground);
    if (value === undefined)
        return word === UNSET || (found && restingWord(found, playground.settings)?.[0]) === word;
    const named = found && choicesOf(found, playground.settings).find(([name]) => name === word);
    return named ? named[1] === value : JSON.stringify(value) === word || value === word;
};

/**
 * A side as a reader writes it: `size="xs"`, `vars.padding`.
 *
 * @param side - `size=xs`, `pushDown`
 */
export const writtenSide = (side: string): string =>
    side
        .replace(/^vars=/, 'vars.')
        .replace(/=unset$/, ' unset')
        .replace(/=(.*)$/, '="$1"');

/**
 * What the present values set against each other: for a prop, the sides the types refuse beside it.
 *
 * @param prop - its name
 * @param values - what the component has
 * @param playground - whose
 */
export const clashesOf = (
    prop: string,
    values: Readonly<Record<string, unknown>>,
    playground: Playground
): string[] => {
    const sides = (playground.settings.apart ?? [])
        .filter((pair) => pair.every((side) => hasSide(side, values, playground)))
        .flatMap(([first, second]) => {
            if (readSide(first).prop === prop) return [second];
            return readSide(second).prop === prop ? [first] : [];
        })
        .map((side) => writtenSide(inForce(side, playground)));
    // `mode=unset` and the word that is in force are one side, said once.
    return [...new Set(sides)];
};
