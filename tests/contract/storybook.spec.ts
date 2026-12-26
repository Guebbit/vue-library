/**
 * The controls of Storybook beside the panel of the docs, for every component: the same groups, the
 * same words, and the same props after the same move. Storybook holds args, the docs hold values.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { buildArgsParam } from 'storybook/internal/router';
import { describe, expect, it, vi } from 'vitest';
import {
    sampleWord,
    type Args,
    broughtArgs,
    controlledProps,
    isNamed,
    notesOf,
    SLOT,
    startArgs,
    valuesOf,
    VARIABLE
} from '../../.storybook/runtime/args';
import { isCarried } from '../../.storybook/runtime/address';
import { readColor } from '../../.storybook/runtime/color';
import { controlsOf } from '../../.storybook/runtime/controls';
import { modelsOf } from '../../docs/.vitepress/theme/playground/print';
import {
    choicesOf,
    controlOf,
    drawnOptions,
    groupOf,
    GROUPS,
    type Playground,
    unsetLabel
} from '../../docs/.vitepress/theme/playground/rule';
import {
    firstValues,
    saysNothing,
    type Values,
    withChange
} from '../../docs/.vitepress/theme/playground/state';
import type { Controls } from '../../docs/examples/types';
import type { ApiFile, ApiProp } from '../../scripts/docs/api/types';
import { ROOT } from '../../scripts/docs/repo-references';
import { listFolders } from '../../scripts/docs/sources';

const controlsFiles = import.meta.glob<Controls>('/docs/examples/*/controls.ts', {
    import: 'default',
    eager: true
});

const folders = listFolders().map(({ folder }) => ({
    settings: controlsFiles[`/docs/examples/${folder}/controls.ts`],
    components: (
        JSON.parse(
            readFileSync(path.join(ROOT, `docs/generated/api/${folder}.json`), 'utf8')
        ) as ApiFile
    ).components
}));

const drawn = drawnOptions(folders.flatMap(({ components }) => components));

/** Every component as a story has it. */
const stories = folders.flatMap(({ settings, components }) =>
    components.map((component) => {
        const playground: Playground = { component, settings: settings[component.name] };
        const groups = Object.fromEntries(
            component.props.map((prop) => [prop.name, groupOf(prop, component, drawn)])
        );
        return {
            name: component.name,
            playground,
            groups,
            start: startArgs(playground, {}),
            table: controlsOf(playground, groups)
        };
    })
);

/** What a reader can set a control to: the arg, and the value the docs' panel gives the same press. */
const movesOf = (prop: ApiProp, playground: Playground): [arg: unknown, value: unknown][] => {
    const { settings } = playground;
    const words = choicesOf(prop, settings).map(([name, value]): [unknown, unknown] => [
        isNamed(prop, playground) ? sampleWord(name) : value,
        value
    ]);
    switch (controlOf(prop, settings)) {
        case 'text': {
            return [
                ['Another text', 'Another text'],
                [undefined, undefined]
            ];
        }
        case 'date': {
            return [['2031-03-05T09:30', '2031-03-05T09:30']];
        }
        case 'number': {
            return [[3, 3]];
        }
        case 'checkboxes': {
            return [
                [[prop.values![0]], prop.values![0]],
                [prop.values!, prop.values!.length > 1 ? prop.values : prop.values![0]],
                [[], undefined]
            ];
        }
        case 'switch': {
            return words;
        }
        default: {
            return unsetLabel(prop, settings) === undefined
                ? words
                : [...words, [undefined, undefined]];
        }
    }
};

/**
 * What the values say: those with a control, without the words that are in force anyway. A model
 * without a control, as the files of an upload, is the component's own.
 */
const saidBy = (values: Values, playground: Playground): Values => ({
    ...(values.vars !== undefined && { vars: values.vars }),
    ...Object.fromEntries(
        controlledProps(playground)
            .filter(
                (prop) => prop.name in values && !saysNothing(prop, values[prop.name], playground)
            )
            .map(({ name }) => [name, values[name]])
    )
});

describe('the controls of Storybook', () => {
    it('are made for every component', () => {
        expect(stories.length).toBeGreaterThan(100);
    });

    it.each(stories)('$name: stand in the groups of the docs, in their order', (story) => {
        const { playground, groups, table } = story;
        const titles = [...Object.values(GROUPS), 'Slots', 'Variables', 'Events'];
        const placed = Object.values(table).map((row) => String(row.table?.category));
        const props = playground.component.props.filter(({ kind }) => kind !== 'vars');

        expect(placed).toEqual(
            placed.toSorted((one, other) => titles.indexOf(one) - titles.indexOf(other))
        );
        expect(props.map(({ name }) => [name, table[name].table?.category])).toEqual(
            props.map(({ name }) => [name, GROUPS[groups[name]]])
        );
        expect(controlledProps(playground).filter(({ name }) => !table[name].control)).toEqual([]);
    });

    it.each(stories)('$name: start with the props of the docs', ({ playground, start }) => {
        expect(valuesOf(start, playground)).toEqual(firstValues(playground.settings));
    });

    it('do with one move what the panel of the docs does', () => {
        let moves = 0;
        for (const { name, playground, start } of stories) {
            const first = firstValues(playground.settings);
            for (const prop of controlledProps(playground))
                for (const [argument, value] of movesOf(prop, playground)) {
                    // Pressing what is chosen is no move.
                    if (JSON.stringify(argument) === JSON.stringify(start[prop.name])) continue;
                    moves += 1;
                    const moved: Args = { ...start, [prop.name]: argument };
                    const settled = { ...moved, ...broughtArgs(start, moved, playground) };
                    const move = [name, prop.name, argument];

                    // What came along brings nothing more: the controls come to rest.
                    expect([
                        ...move,
                        saidBy(valuesOf(settled, playground), playground),
                        broughtArgs(moved, settled, playground)
                    ]).toEqual([
                        ...move,
                        saidBy(withChange(first, prop, value, playground), playground),
                        {}
                    ]);
                }
        }

        expect(moves).toBeGreaterThan(2000);
    });

    it('offer every word of the docs, and "unset" where the docs do', () => {
        let lists = 0;
        for (const { name, playground, table } of stories)
            for (const prop of controlledProps(playground)) {
                const { options, control } = table[prop.name];
                if (!options || !(control as { labels?: object }).labels) continue;
                lists += 1;
                const { labels } = control as { labels: Record<string, string> };
                const said = options.map((option) =>
                    labels[String(option)].replace(/ \(default\)$/, '')
                );

                expect([name, prop.name, ...said]).toEqual([
                    name,
                    prop.name,
                    ...[unsetLabel(prop, playground.settings) ?? []].flat(),
                    ...choicesOf(prop, playground.settings).map(([word]) => word)
                ]);
            }

        expect(lists).toBeGreaterThan(500);
    });
});

describe('an address', () => {
    it('takes every option, and tells them apart', () => {
        // A model may hold any text: that one alone is left out of the address.
        const lists = stories.flatMap(({ name, playground, table }) =>
            controlledProps(playground).map((prop) => ({
                name: `${name} ${prop.name}`,
                isModel: modelsOf(playground.component).some((model) => model.name === prop.name),
                words: (table[prop.name].options ?? []).map(String)
            }))
        );

        expect(lists.flatMap(({ words }) => words).length).toBeGreaterThan(2000);
        expect(lists.filter(({ words }) => new Set(words).size < words.length)).toEqual([]);
        expect(
            lists.filter(
                ({ isModel, words }) => !isModel && words.some((word) => /[^\w .-]/.test(word))
            )
        ).toEqual([]);
    });

    it.each([
        ['Save now', true],
        ['', true],
        ['snake_case-1', true],
        ['-12.5', true],
        ['#ff9800', true],
        ['#ff980080', true],
        ['rgba(255, 152, 0, 0.5)', true],
        ['hsla(137, 64%, 33%, 1)', true],
        [12.05, true],
        [false, true],
        [null, true],
        [['hover', 'active'], true],
        [{ from: 'one' }, true],
        ['Save now!', false],
        ["Don't", false],
        ['E-mail (work)', false],
        ['a@b', false],
        ['Città', false],
        ['<b>now</b>', false],
        ['12.5 px', false],
        ['2031-01-02T10:30', false],
        ['rgb(255 152 0)', false],
        [['hover', 'a!'], false],
        [{ 'a!': 'one' }, false]
    ])("carries %j: %s, as Storybook's own rule", (value, expected) => {
        // Storybook says in the console what it leaves out.
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const written = buildArgsParam({ label: 'at the start' }, { label: value });
        warn.mockRestore();

        expect(written !== '').toBe(expected);
        expect(isCarried(value)).toBe(expected);
    });
});

describe('the colour field', () => {
    it.each([
        ['#f90', '#ff9900', 1],
        ['#f908', '#ff9900', 0.533],
        ['#ff9800', '#ff9800', 1],
        ['#FF980080', '#ff9800', 0.502],
        ['ff9800', '#ff9800', 1],
        ['rgb(255, 152, 0)', '#ff9800', 1],
        ['rgba(255, 152, 0, 0.5)', '#ff9800', 0.5],
        ['rgb(255 152 0 / 50%)', '#ff9800', 0.5],
        // Read as red, green and blue it was a brown.
        ['hsla(137, 64%, 33%, 1)', '#1e8a3d', 1],
        ['hsl(137, 64%, 33%)', '#1e8a3d', 1],
        ['hsl(137 64% 33% / 0.25)', '#1e8a3d', 0.25],
        ['teal', '#008080', 1],
        [' RebeccaPurple ', '#663399', 1],
        ['transparent', '#000000', 0]
    ])('reads %s', (text, hex, alpha) => {
        const color = readColor(text);

        expect(color?.hex).toBe(hex);
        expect(color?.alpha).toBeCloseTo(alpha, 2);
        expect(document.querySelectorAll('i')).toHaveLength(0);
    });

    it.each(['nonsense', '#ff98', '', '12', '255 152 0', 'inherit', 'currentColor', 'var(--x)'])(
        'reads no colour in "%s"',
        (text) => {
            // Four digits are a colour with a transparency.
            expect(readColor(text)?.hex).toBe(text === '#ff98' ? '#ffff99' : undefined);
        }
    );
});

describe('the args of a story', () => {
    const button = stories.find(({ name }) => name === 'UiButton')!;

    it('write a css variable as css-ui wants it', () => {
        const { playground, start } = button;
        const args = {
            ...start,
            [`${VARIABLE}padding`]: 12,
            [`${VARIABLE}main-color`]: 'rgba(255, 152, 0, 1)'
        };

        expect(valuesOf(args, playground).vars).toEqual({
            padding: '12px',
            'main-color': '255 152 0'
        });
        expect(
            valuesOf({ ...start, [`${VARIABLE}main-color`]: 'nonsense' }, playground)
        ).not.toHaveProperty('vars');
        expect(
            valuesOf({ ...start, [`${VARIABLE}main-color`]: 'hsla(137, 64%, 33%, 1)' }, playground)
                .vars
        ).toEqual({ 'main-color': '30 138 61' });
    });

    it('keep a transparency where the variable takes one', () => {
        const [found] = stories.flatMap(({ playground, start }) =>
            Object.entries(playground.settings.vars ?? {}).flatMap(([name, range]) => {
                const { type } = playground.component.variables.find((one) => one.name === name)!;
                return range === true && type === 'color' ? [{ playground, start, name }] : [];
            })
        );
        const args = { ...found.start, [VARIABLE + found.name]: 'rgba(255, 152, 0, 0.5)' };

        expect(valuesOf(args, found.playground).vars).toMatchObject({ [found.name]: '#ff980080' });
        expect(notesOf(args, args, found.playground)).toEqual([]);
    });

    it('say what the reader does not get', () => {
        const { playground, start } = button;
        const notes = (args: Args): string[] => notesOf({ ...start, ...args }, start, playground);

        expect(notes({})).toEqual([]);
        expect(notes({ variant: 'tonal', [`${VARIABLE}main-color`]: 'teal' })).toEqual([]);
        expect(notes({ [`${VARIABLE}main-color`]: 'rgba(255, 152, 0, 0.5)' })).toEqual([
            'main-color takes no transparency: it is drawn without.'
        ]);
        expect(notes({ [`${VARIABLE}main-color`]: 'tael' })).toEqual([
            'main-color: "tael" is no colour. Write #ff9800, rgb(), hsl() or a name such as teal.'
        ]);
        expect(
            notes({ [`${SLOT}default`]: 'Save <b>now</b>', [`${VARIABLE}main-color`]: '#f90' })
        ).toEqual([expect.stringMatching(/^Not in the address of this page: #default\. /)]);
    });

    it('have one for each slot', () => {
        expect(Object.keys(button.start).filter((name) => name.startsWith(SLOT))).toEqual(
            button.playground.component.slots.map(({ name }) => SLOT + name)
        );
    });

    it('bring nothing when a link sets several at once', () => {
        const { playground, start } = stories.find(({ name }) => name === 'UiPanelStrips')!;

        expect(
            broughtArgs(start, { ...start, mode: 'links', items: 'choice three' }, playground)
        ).toEqual({});
    });
});
