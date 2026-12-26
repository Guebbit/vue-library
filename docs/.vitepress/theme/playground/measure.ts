/**
 * @module
 * Where a component stands now: the value of a css variable, read from the page. From css-ui's own
 * demo box.
 */
import { readAmount } from './controls.ts';

/** A property that takes a value of each unit, so that the browser can work a `calc()` out. */
const PROPERTIES: Partial<Record<string, string>> = {
    px: 'left',
    em: 'left',
    rem: 'left',
    s: 'transition-duration',
    ms: 'transition-duration'
};

/** A variable to read. */
export interface Question {
    /** `--button-padding` */
    css: string;
    /** `px`, `%`, or `''`; a colour has none. */
    unit?: string;
    /** Whether a colour is written as `0 188 212`. */
    isTriplet?: boolean;
}

/** One of a unit, in what the browser answers with: pixels or seconds. */
const sizeOf = (unit: string, element: Element): number => {
    if (unit === 'em') return Number.parseFloat(getComputedStyle(element).fontSize);
    if (unit === 'rem')
        return Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    return unit === 'ms' ? 0.001 : 1;
};

/** The property that works a value out, and how to write the value there. */
const askWith = (
    written: string,
    { unit, isTriplet }: Question
): [property: string, value: string] | undefined => {
    if (written === '') return undefined;
    if (unit === undefined) return ['color', isTriplet ? `rgb(${written})` : written];
    const property = PROPERTIES[unit];
    return property ? [property, written] : undefined;
};

/** `8px` as 8, when it is a plain number of the unit. */
const plainNumber = (written: string, unit: string): number | undefined => {
    const read = readAmount(written);
    return read && (read.unit === unit || read.amount === 0) ? read.amount : undefined;
};

/** What the browser made of a value: a number of the unit, or a colour. */
const answerOf = (
    computed: string,
    { unit }: Question,
    element: Element
): number | string | undefined => {
    if (unit === undefined) {
        const [red, green, blue, alpha = '1'] = computed.match(/[\d.]+/g) ?? [];
        // A colour field knows no transparency, and no other notation than this one.
        return computed.startsWith('rgb') && Number(alpha) === 1
            ? toHex(`${red} ${green} ${blue}`)
            : undefined;
    }
    const amount = Number.parseFloat(computed);
    return Number.isNaN(amount) ? undefined : Number((amount / sizeOf(unit, element)).toFixed(3));
};

/**
 * The values of some variables: a length as a number of its unit, a colour as `#00bcd4`, `undefined`
 * for what cannot be told. All of them in one go: the browser works out the page once, not once for
 * each variable.
 *
 * @param element - the component's root
 * @param questions - which variables
 */
export const measureVariables = (
    element: Element,
    questions: readonly Question[]
): (number | string | undefined)[] => {
    const style = getComputedStyle(element);
    const asked = questions.map((question) => {
        const written = style.getPropertyValue(question.css).trim();
        const { unit } = question;
        const known = unit === undefined ? toHex(written) : plainNumber(written, unit);
        const ask = known === undefined ? askWith(written, question) : undefined;
        if (!ask) return { question, known };
        const probe = document.createElement('i');
        probe.style.cssText = `position: absolute; visibility: hidden; transition: none`;
        const [property, value] = ask;
        probe.style.setProperty(property, value);
        // The browser takes no value it does not understand.
        return {
            question,
            known,
            probe,
            property,
            isTaken: probe.style.getPropertyValue(property) !== ''
        };
    });
    element.append(...asked.flatMap(({ probe, isTaken }) => (probe && isTaken ? [probe] : [])));
    const answers = asked.map(({ question, known, probe, property, isTaken }) =>
        probe && isTaken
            ? answerOf(getComputedStyle(probe).getPropertyValue(property), question, element)
            : known
    );
    for (const { probe } of asked) probe?.remove();
    return answers;
};

/** `0 188 212` or `#00bcd4` as a colour field takes it; `undefined` for anything else. */
export const toHex = (color: string): `#${string}` | undefined => {
    const hex = /^#([\da-f]{6})$/i.exec(color)?.[1];
    if (hex) return `#${hex.toLowerCase()}`;
    const channels = color.split(/\s+/).map(Number);
    return channels.length === 3 && channels.every((channel) => channel >= 0 && channel <= 255)
        ? `#${channels.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`
        : undefined;
};
