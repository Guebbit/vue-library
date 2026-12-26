/**
 * The rules of the example files, folder by folder: their names and regions follow css-ui's, every
 * class an option can write is drawn, and every accepted difference is a real one.
 *
 * One component: `npm run test:unit -- tests/contract/examples.spec.ts -t "button/"`.
 */
// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ExampleException } from '../../docs/examples/types';
import {
    EXAMPLES,
    type ExampleFile,
    levelOf,
    listExamples,
    referenceFolder,
    titleOf
} from '../../scripts/docs/examples/read';
import { ROOT } from '../../scripts/docs/repo-references';
import type { OptionTable } from '../../src/internal/option-table';
import { checkCoverage, classesIn, type NamedTable } from '../support/examples/coverage';
import {
    checkRecords,
    type ExampleNames,
    exceptionsFor,
    judgeMarkup,
    loadExceptions,
    unusedAdds
} from '../support/examples/exceptions';
import type { AddedAttribute } from '../support/examples/normalise';
import {
    readReference,
    readReferenceRegion,
    REFERENCE,
    referenceFiles
} from '../support/examples/reference';
import { renderExample } from '../support/examples/render';

/** What an options file may export, by its path. */
const optionFiles = import.meta.glob<{ options?: OptionTable; hostOptions?: OptionTable }>(
    ['/src/components/*/*.options.ts', '/src/internal/fixture/*.options.ts'],
    { eager: true }
);

/** The names of the folders in a folder that may not exist yet. */
const foldersIn = (folder: string): string[] =>
    existsSync(folder)
        ? readdirSync(folder, { withFileTypes: true })
              .filter((entry) => entry.isDirectory())
              .map(({ name }) => name)
        : [];

const components = foldersIn(path.join(ROOT, 'src/components'));

/** Every folder with a component or with examples. */
const folders = [...new Set([...components, ...foldersIn(EXAMPLES)])].toSorted();

/** The option tables of a folder: a family has several files. */
const tablesOf = (folder: string): NamedTable[] => {
    const source = folder === 'fixture' ? '/src/internal/fixture/' : `/src/components/${folder}/`;
    return Object.entries(optionFiles)
        .filter(([file]) => file.startsWith(source))
        .flatMap(([file, { options, hostOptions }]) => [
            ...(options ? [{ name: path.basename(file), table: options }] : []),
            ...(hostOptions
                ? [{ name: `${path.basename(file)} (hostOptions)`, table: hostOptions }]
                : [])
        ]);
};

/** Region names as a message lists them. */
const inWords = (names: string[]): string =>
    names.map((name) => name || 'one unnamed region').join(', ') || 'none';

/** The name rule and the regions: ours are css-ui's, in its order, but for the accepted ones. */
const checkRegions = (example: ExampleFile, records: ExampleException[]): string[] => {
    const leftOut = new Set(
        records
            .filter((record) => record.check === 'region' && record.example === example.file)
            .map(({ region = '' }) => region)
    );
    const wanted = readReference(example)
        .map(({ name }) => name)
        .filter((name) => !leftOut.has(name));
    const found = example.regions.map(({ name }) => name);
    return inWords(wanted) === inWords(found)
        ? []
        : [
              `${titleOf(example, '')}: its regions are ${inWords(found)}; css-ui's are ${inWords(wanted)}`
          ];
};

/** What the checks of the exceptions must know of each file. */
const namesOf = (example: ExampleFile): ExampleNames => ({
    file: example.file,
    kind: example.kind,
    regions: example.regions.map(({ name }) => name),
    reference: example.kind === 'compared' ? readReference(example).map(({ name }) => name) : []
});

/** The html of every region of some examples. */
const renderAll = (examples: ExampleFile[]) =>
    Promise.all(
        examples.flatMap((example) =>
            example.regions.map(async ({ name }) => ({
                example,
                name,
                html: await renderExample(titleOf(example, name))
            }))
        )
    );

/** Every attribute the `adds` of a folder take off, with the drawing it was found in. */
const addedIn = (
    drawings: Awaited<ReturnType<typeof renderAll>>,
    records: ExampleException[]
): (AddedAttribute & { title: string })[] =>
    drawings.flatMap(({ example, name, html }) =>
        judgeMarkup(
            readReferenceRegion(example, name),
            html,
            exceptionsFor(records, example.file, name)
        ).added.map((added) => ({ ...added, title: titleOf(example, name) }))
    );

/** The classes css-ui's own examples of a folder draw, each with a file that has it. */
const referenceClasses = (folder: string): Map<string, string> =>
    new Map(
        referenceFiles(folder).flatMap((file) =>
            classesIn(
                readFileSync(
                    path.join(REFERENCE, 'examples', levelOf(folder), `${file}.html`),
                    'utf8'
                )
            ).map((name) => [name, `${file}.html`])
        )
    );

/** The recipes of our own: css-ui has nothing to compare them with. */
const SCENES = new Set(['account-settings', 'ticket-shop', 'trip-form']);

describe('the examples of', () => {
    it.each(folders)('%s/examples', async (folder) => {
        const examples = listExamples(folder);
        const records = await loadExceptions(folder);
        const compared = examples.filter(({ kind }) => kind === 'compared');
        expect(
            compared.length > 0 || SCENES.has(folder),
            `docs/examples/${folder} reproduces no css-ui file`
        ).toBe(true);
        expect([
            ...compared.flatMap((example) => checkRegions(example, records)),
            ...checkRecords(
                records,
                examples.map((example) => namesOf(example))
            )
        ]).toEqual([]);

        const drawings = await renderAll(compared);
        const everywhere = records.filter(({ example }) => example === '*');
        const ours = await renderAll(examples.filter(({ kind }) => kind === 'ours'));
        const missing = checkCoverage(tablesOf(folder), {
            compared: new Set(drawings.flatMap(({ html }) => classesIn(html))),
            ours: new Set(ours.flatMap(({ html }) => classesIn(html))),
            // The fixture is a sample of css-ui's `button`, no reproduction of it.
            reference: folder === referenceFolder(folder) ? referenceClasses(folder) : new Map()
        });
        expect([...unusedAdds(everywhere, addedIn(drawings, records)), ...missing]).toEqual([]);
    });
});

it('has no film that starts by itself with sound', () => {
    const films = listExamples().flatMap((example) =>
        (example.source.match(/<(?:video|audio)\b[^>]*>/g) ?? [])
            .filter((tag) => /\sautoplay\b/.test(tag))
            .map((tag) => ({ title: titleOf(example, ''), isMuted: /\smuted\b/.test(tag) }))
    );

    // Card has some: with none found, the search itself would be wrong.
    expect(films).not.toEqual([]);
    expect(films.filter(({ isMuted }) => !isMuted)).toEqual([]);
});

it('prints every accepted difference, for the one who accepts them', async () => {
    const lines: string[] = [];
    const printed: string[] = [];
    for (const folder of folders) {
        const records = await loadExceptions(folder);
        if (records.length === 0) continue;
        printed.push(folder);
        const compared = listExamples(folder).filter(({ kind }) => kind === 'compared');
        const added = addedIn(await renderAll(compared), records);
        for (const { reason, endsWhen, accepted, example, region, ...what } of records) {
            lines.push(
                `${folder}/${example}${region ? `#${region}` : ''} · ${JSON.stringify(what)}`,
                `    because ${reason}; until ${endsWhen}; accepted by ${accepted.by}, ${accepted.on}`
            );
            // The comparison does not look at the value of an added attribute: a person has to.
            for (const { title, place, attribute, value, rule } of added)
                if (
                    'attributes' in what &&
                    rule.attributes === what.attributes &&
                    rule.tag === what.tag
                )
                    lines.push(`    ${title}: ${place} ${attribute}="${value}"`);
        }
    }
    if (lines.length > 0) process.stdout.write(`\nAccepted differences\n${lines.join('\n')}\n`);

    // The files are the second source: one that is not read would be accepted unseen.
    expect(printed).not.toEqual([]);
    expect(printed).toEqual(
        folders.filter((folder) => existsSync(path.join(EXAMPLES, folder, 'exceptions.ts')))
    );
});
