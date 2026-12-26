/**
 * @module
 * From the type of a prop to the control the playground draws for it, and to the words of the
 * Props table. The type is all it looks at, but for the prop named `vars`.
 */
import type { PropertyMeta, PropertyMetaSchema } from 'vue-component-meta';
import type { ApiValue, PropKind } from './types.ts';

/** What a type stands for: its literals, the literals of its lists, and the names of the rest. */
interface Parts {
    literals: ApiValue[];
    listed: ApiValue[];
    /** `string`, `Date`, `null`, an object's name. */
    others: string[];
}

/** One member of a type as a value, when it is a literal. */
const literalOf = (type: string): ApiValue | undefined => {
    if (type === 'true' || type === 'false') return type === 'true';
    if (/^-?\d+(?:\.\d+)?$/.test(type)) return Number(type);
    return /^"(?:[^"\\]|\\.)*"$/.test(type) ? (JSON.parse(type) as string) : undefined;
};

/** The members of a union; a type that is none is its own one member. */
const membersOf = (schema: PropertyMetaSchema): PropertyMetaSchema[] =>
    typeof schema === 'object' && schema.kind === 'enum' && schema.schema
        ? schema.schema.flatMap((member) => membersOf(member))
        : [schema];

/** Takes a type apart. */
const partsOf = (schema: PropertyMetaSchema): Parts => {
    const parts: Parts = { literals: [], listed: [], others: [] };
    for (const member of membersOf(schema)) {
        const type = typeof member === 'string' ? member : member.type;
        const literal = literalOf(type);
        if (type === 'undefined') continue;
        if (literal !== undefined) parts.literals.push(literal);
        else if (typeof member === 'object' && member.kind === 'array') {
            const inside = (member.schema ?? []).map((item) => partsOf(item));
            if (
                inside.length === 0 ||
                inside.some(({ others, listed }) => others.length + listed.length > 0)
            )
                parts.others.push(type);
            else parts.listed.push(...inside.flatMap(({ literals }) => literals));
        } else parts.others.push(type);
    }
    return parts;
};

/** Whether two sets of values are the same. */
const isSame = (first: ApiValue[], second: ApiValue[]): boolean => {
    const [one, other] = [new Set(first), new Set(second)];
    return one.size === other.size && [...one].every((value) => other.has(value));
};

/** What a prop's type gives. */
export interface KindOfProp {
    kind: PropKind;
    values?: ApiValue[];
}

/**
 * Reads the kind of a prop, and its words.
 *
 * @param prop - as `vue-component-meta` gives it
 */
export const kindOf = ({ name, schema }: Pick<PropertyMeta, 'name' | 'schema'>): KindOfProp => {
    if (name === 'vars') return { kind: 'vars' };
    const { literals, listed, others } = partsOf(schema);
    if (others.length === 0 && literals.length > 0) {
        if (listed.length === 0)
            return isSame(literals, [true, false])
                ? { kind: 'boolean' }
                : { kind: 'choice', values: literals };
        if (isSame(literals, listed)) return { kind: 'choices', values: literals };
    }
    if (literals.length + listed.length === 0) {
        if (
            others.includes('Date') &&
            others.every((type) => /^(?:Date|string|number|null)$/.test(type))
        )
            // `null` too: a date that is still loading.
            return { kind: 'date' };
        if (isSame(others, ['string']) || isSame(others, ['string', 'number']))
            return { kind: 'text' };
        if (isSame(others, ['number'])) return { kind: 'number' };
    }
    return { kind: 'other' };
};

/** One value as TypeScript writes it here. */
const written = (value: ApiValue): string =>
    typeof value === 'string' ? `'${value.replaceAll("'", String.raw`\'`)}'` : String(value);

/**
 * A type as a reader would write it: single quotes, and without the `undefined` every optional prop
 * has.
 *
 * @param type - as the compiler prints it
 */
export const cleanType = (type: string): string => {
    const text = type
        .replace(/^undefined \| /, '')
        .replace(/ \| undefined$/, '')
        .replaceAll(/"((?:[^"\\]|\\.)*)"/g, (_, inside: string) => `'${inside}'`);
    // `((item: T) => string) | undefined`: the brackets were there for the union.
    return /^\(\(.*\) => [^()|]*\)$/.test(text) ? text.slice(1, -1) : text;
};

/**
 * The type of a prop for its table: a union of words is written out, any other named type keeps its
 * name.
 *
 * @param prop - its kind and words
 * @param type - as the compiler prints it
 */
export const typeText = ({ kind, values = [] }: KindOfProp, type: string): string => {
    const words = values.map((value) => written(value)).join(' | ');
    if (kind === 'choice') return words;
    if (kind === 'choices')
        return values.length > 1 ? `${words} | (${words})[]` : `${words} | ${words}[]`;
    return kind === 'boolean' ? 'boolean' : cleanType(type);
};
