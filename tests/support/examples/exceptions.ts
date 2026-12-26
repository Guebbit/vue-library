/**
 * @module
 * The accepted differences of a folder of examples (`exceptions` beside them), checked both ways:
 * a difference nobody accepted is a problem, and so is an exception nothing needs any more.
 *
 * Every function gives problems in words; an empty list is a pass.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { ExampleException } from '../../../docs/examples/types';
import { EXAMPLES, type ExampleKind } from '../../../scripts/docs/examples/read';
import { type AddedAttribute, compareMarkup, mayAdd, type MarkupComparison } from './normalise';

/** The records of one kind. */
type Exception<TCheck extends ExampleException['check']> = Extract<
    ExampleException,
    { check: TCheck }
>;

/** What the checks must know of an example file. */
export interface ExampleNames {
    file: string;
    kind: ExampleKind;
    /** The names of our regions; `['']` for a whole file. */
    regions: string[];
    /** The names of css-ui's regions. Empty for a file that is not compared. */
    reference: string[];
}

/** Stands for every example of a folder. */
const EVERY = '*';

/**
 * Loads the exceptions of a folder.
 *
 * @param folder - a folder of `docs/examples`
 */
export const loadExceptions = async (folder: string): Promise<ExampleException[]> => {
    const file = path.join(EXAMPLES, folder, 'exceptions.ts');
    if (!existsSync(file)) return [];
    const loaded = (await import(/* @vite-ignore */ pathToFileURL(file).href)) as {
        default: ExampleException[];
    };
    return loaded.default;
};

/** A record in the words of a message. */
const nameOf = (record: ExampleException): string =>
    `exception \`${record.check}\` for ${record.example}${record.region ? `#${record.region}` : ''}`;

/** What a record that did nothing says. */
const unused = (record: ExampleException, why: string): string =>
    `${nameOf(record)} is unused: ${why}. Take it out`;

/** The places a record speaks of: two records may not share one. */
const placesOf = (record: ExampleException): string[] => {
    const at = `${record.example}#${record.region ?? ''}`;
    switch (record.check) {
        case 'markup':
        case 'text': {
            return [`${at} ${record.check} ${record.from}`];
        }
        case 'adds': {
            return record.attributes.map((name) => `${at} adds ${name} on <${record.tag}>`);
        }
        case 'style': {
            return [`${at} style ${record.part} · ${record.property}`];
        }
        case 'axe': {
            return [`${at} axe ${record.rule} on ${record.surface}`];
        }
        default: {
            return [`${at} ${record.check}`];
        }
    }
};

/** Whether a field was left empty: an accepted difference must say why and until when. */
const isEmpty = (value: unknown): boolean =>
    (typeof value === 'string' && value.trim() === '') ||
    (Array.isArray(value) && value.length === 0);

/** The tags of a piece of html, without the text around them. */
const tagsIn = (html: string): string => (html.match(/<[^>]*>?/g) ?? []).join('');

/** The faults of one record that stands for the whole folder. */
const checkEvery = (record: ExampleException): string[] => {
    if (record.check !== 'adds') return [`${nameOf(record)}: \`'*'\` is for \`adds\` only`];
    return record.region === undefined
        ? []
        : [`${nameOf(record)}: \`'*'\` takes no region, it stands for all of them`];
};

/** Region names as a message lists them. */
const listNames = (names: string[]): string => names.join(', ') || 'none';

/** The faults of one record that names a file. */
const checkPlace = (record: ExampleException, examples: ExampleNames[]): string[] => {
    const example = examples.find(({ file }) => file === record.example);
    if (!example) return [`${nameOf(record)}: there is no such example`];
    if (example.kind !== 'compared' && record.check !== 'axe')
        return [`${nameOf(record)}: that file is not compared with css-ui`];

    const region = record.region ?? '';
    if (record.check === 'region')
        return [
            ...(example.reference.includes(region) ? [] : ['css-ui no longer has the region']),
            ...(example.regions.includes(region) ? ['our file has the region'] : [])
        ].map((why) => unused(record, why));
    return example.regions.includes(region)
        ? []
        : [
              region === ''
                  ? `${nameOf(record)}: say which region, one of ${listNames(example.regions)}`
                  : `${nameOf(record)}: our file has no such region, only ${listNames(example.regions)}`
          ];
};

/**
 * Checks the records themselves, before anything is drawn.
 *
 * @param records - the exceptions of one folder
 * @param examples - its example files
 */
export const checkRecords = (records: ExampleException[], examples: ExampleNames[]): string[] => {
    const faults = records.flatMap((record) => {
        const { accepted, ...fields } = record;
        const empty = Object.entries({ ...fields, 'accepted.on': accepted.on })
            // An empty `to` takes a text out.
            .filter(([name, value]) => name !== 'to' && isEmpty(value))
            .map(([name]) => `${nameOf(record)}: \`${name}\` is empty`);
        const forbidden =
            record.check === 'adds'
                ? record.attributes
                      .filter((name) => !mayAdd(record.tag, name))
                      .map(
                          (name) =>
                              `${nameOf(record)}: \`${name}\` on <${record.tag}> cannot be added, only \`role\`, \`aria-*\`, and \`value\` on an \`input\``
                      )
                : [];
        const moved =
            record.check === 'text' && tagsIn(record.from) !== tagsIn(record.to)
                ? [
                      `${nameOf(record)}: \`from\` and \`to\` have other tags. It may differ in text only`
                  ]
                : [];
        const place = record.example === EVERY ? checkEvery(record) : checkPlace(record, examples);
        return [...empty, ...forbidden, ...moved, ...place];
    });

    const everywhere = new Set(
        records
            .filter(({ example }) => example === EVERY)
            .flatMap((record) => placesOf(record).map((place) => place.replace('*#', '')))
    );
    const seen = new Set<string>();
    const doubles = records.flatMap((record) =>
        placesOf(record).filter((place) => {
            const isDouble =
                seen.has(place) ||
                (record.example !== EVERY && everywhere.has(place.slice(place.indexOf(' adds '))));
            seen.add(place);
            return isDouble;
        })
    );
    return [
        ...faults,
        ...doubles.map((place) => `two exceptions for one place: ${place}. Keep one`)
    ];
};

/**
 * The records of one drawing.
 *
 * @param records - the exceptions of its folder
 * @param file - the example's file name without `.vue`
 * @param region - the region, `''` for a whole file
 */
export const exceptionsFor = (
    records: ExampleException[],
    file: string,
    region: string
): ExampleException[] =>
    records.filter(
        (record) =>
            record.example === EVERY ||
            (record.example === file && (record.region ?? '') === region)
    );

/** The records of one kind. */
const only = <TCheck extends ExampleException['check']>(
    records: ExampleException[],
    check: TCheck
): Exception<TCheck>[] =>
    records.filter((record): record is Exception<TCheck> => record.check === check);

/** The records that change css-ui's html before anything is compared. */
const corrections = (records: ExampleException[]): Exception<'markup' | 'text'>[] =>
    records.filter((record) => record.check === 'markup' || record.check === 'text');

/**
 * css-ui's html with its `markup` and `text` exceptions: every other comparison starts from this one.
 *
 * @param html - css-ui's region as it is written
 * @param records - the exceptions of this drawing
 */
export const correctReference = (
    html: string,
    records: ExampleException[]
): { html: string; problems: string[] } => {
    const problems: string[] = [];
    let corrected = html;
    for (const record of corrections(records)) {
        const found = html.split(record.from).length - 1;
        // A function, because `$` means something in a replacing text.
        if (found === record.count) corrected = corrected.replaceAll(record.from, () => record.to);
        else
            problems.push(
                `${nameOf(record)}: its \`from\` is ${found} times in css-ui's region, not ${record.count}`
            );
    }
    return { html: corrected, problems };
};

/** Whether two texts are the same markup. */
const isEqual = ({ reference, current, conflicts }: MarkupComparison): boolean =>
    reference === current && conflicts.length === 0;

/**
 * Counts what each `adds` did, and names every attribute no element gained.
 *
 * @param records - the `adds` to judge
 * @param added - what was taken off ours, in all the drawings the records speak of
 */
export const unusedAdds = (records: ExampleException[], added: AddedAttribute[]): string[] =>
    only(records, 'adds').flatMap((record) =>
        record.attributes
            .filter((name) =>
                added.every(({ rule, attribute }) => !(rule === record && attribute === name))
            )
            .map((name) => unused(record, `no <${record.tag}> gains \`${name}\` any more`))
    );

/**
 * Compares the markup of one drawing. A record for the whole folder is not called unused here:
 * this drawing may be one that does not need it.
 *
 * @param html - css-ui's region as it is written
 * @param ours - our html
 * @param records - the exceptions of this drawing
 */
export const judgeMarkup = (
    html: string,
    ours: string,
    records: ExampleException[]
): MarkupComparison & { problems: string[] } => {
    const adds = only(records, 'adds');
    const compareWith = (list: ExampleException[]) =>
        compareMarkup(correctReference(html, list).html, ours, adds);

    const compared = compareWith(records);
    return {
        ...compared,
        problems: [
            ...correctReference(html, records).problems,
            ...compared.conflicts,
            ...corrections(records)
                .filter((record) => isEqual(compareWith(records.filter((one) => one !== record))))
                .map((record) => unused(record, 'both sides are equal without it')),
            ...unusedAdds(
                adds.filter(({ example }) => example !== EVERY),
                compared.added
            )
        ]
    };
};

/**
 * Takes the accepted ones out of the style differences.
 *
 * @param differences - as the comparison of styles gives them
 * @param records - the exceptions of this drawing
 */
export const judgeStyles = <TDifference extends { part: string; property: string }>(
    differences: TDifference[],
    records: ExampleException[]
): { left: TDifference[]; unused: string[] } => {
    const accepted = only(records, 'style');
    const fits = (record: Exception<'style'>, { part, property }: TDifference) =>
        record.part === part && record.property === property;
    return {
        left: differences.filter((difference) =>
            accepted.every((record) => !fits(record, difference))
        ),
        unused: accepted
            .filter((record) => differences.every((difference) => !fits(record, difference)))
            .map((record) =>
                unused(record, `${record.part} · ${record.property} no longer differs`)
            )
    };
};

/**
 * The largest pixel ratio this drawing may have.
 *
 * @param ratio - the one it has
 * @param limit - the one that needs no exception
 * @param records - the exceptions of this drawing
 */
export const judgePixels = (
    ratio: number,
    limit: number,
    records: ExampleException[]
): { isTooMuch: boolean; unused: string[] } => {
    const accepted = only(records, 'pixels').at(0);
    return {
        isTooMuch: ratio > Math.max(limit, accepted?.maxRatio ?? 0),
        unused:
            accepted && ratio <= limit
                ? [unused(accepted, 'the pixels are within the limit without it')]
                : []
    };
};

/** One element that breaks a rule of axe. */
interface Failure {
    rule: string;
    element: string;
    message: string;
}

/**
 * Judges what axe found. A failure css-ui's own region has too, same rule and no more often, is
 * inherited and passes.
 *
 * @param ours - every failure of our side
 * @param reference - css-ui's; empty for a file that is not compared
 * @param records - the exceptions of this drawing
 * @param surface - the one it stands on
 */
export const judgeAxe = (
    ours: Failure[],
    reference: Failure[],
    records: ExampleException[],
    surface: 'light' | 'dark'
): { problems: string[]; unused: string[] } => {
    const accepted = only(records, 'axe').filter((record) => record.surface === surface);
    const countIn = (failures: Failure[], name: string) =>
        failures.filter(({ rule }) => rule === name).length;
    const rules = [...new Set(ours.map(({ rule }) => rule))].filter(
        (rule) => countIn(ours, rule) > countIn(reference, rule)
    );
    /** What a rule says, unless a record accepts exactly this many. */
    const describe = (rule: string): string[] => {
        const own = accepted.filter((record) => record.rule === rule);
        const count = countIn(ours, rule);
        if (own.some((record) => record.count === count)) return [];
        return [
            `axe ${rule} on ${surface}: ours ${count}, css-ui ${countIn(reference, rule)}${own
                .map((record) => `, accepted ${record.count}`)
                .join('')}`,
            ...ours
                .filter((failure) => failure.rule === rule)
                .map(({ element, message }) => `    ${element} ${message}`)
        ];
    };
    return {
        problems: rules.flatMap((rule) => describe(rule)),
        unused: accepted
            .filter(({ rule }) => !rules.includes(rule))
            .map((record) =>
                unused(
                    record,
                    `ours fails ${record.rule} on ${surface} ${countIn(ours, record.rule)} times, no more than css-ui`
                )
            )
    };
};
