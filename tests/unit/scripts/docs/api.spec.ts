/**
 * `scripts/docs/api.ts` — the API data of the docs: the kind of control each type gets, defaults,
 * comments, and the message when a comment is missing. The components are made up, on disk, because
 * the TypeScript compiler reads them.
 */
// @vitest-environment node
import { readFileSync, symlinkSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { apiFiles, leftOverFiles, lostStarts } from '../../../../scripts/docs/api';
import type { ApiComponent, ApiFile, ApiProp } from '../../../../scripts/docs/api/types';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { FIXTURE, listFolders, playgroundFile } from '../../../../scripts/docs/sources';
import { staleFiles } from '../../../../scripts/generated-files';
import { scratchFolder, type Tree } from '../../../support/unit/made-up-css-ui';

/** The options file of a component without options. */
const PLAIN_OPTIONS = `
export const options = {} as const;
export const parts = { root: 'thing' } as const;
`;

/** A repo with one made-up component, `UiThing`, and what else is given. */
const repoWith = (component: string, files: Tree = {}): string => {
    const root = scratchFolder({
        'tsconfig.json': JSON.stringify({
            extends: path.join(ROOT, 'node_modules/@vue/tsconfig/tsconfig.dom.json'),
            include: ['src/**/*'],
            compilerOptions: { noEmit: true, types: [], allowImportingTsExtensions: true }
        }),
        'src/UiThing.tsx': `import { defineComponent, type PropType, type SlotsType, type VNodeChild } from 'vue';\n${component}`,
        'src/UiThing.options.ts': PLAIN_OPTIONS,
        ...files
    });
    symlinkSync(path.join(ROOT, 'node_modules'), path.join(root, 'node_modules'), 'dir');
    return root;
};

/** Reads `UiThing`. */
const readThing = async (component: string, files?: Tree): Promise<ApiComponent> => {
    const root = repoWith(component, files);
    const written = await apiFiles(
        root,
        [
            {
                folder: 'thing',
                level: 'atom',
                components: [
                    {
                        name: 'UiThing',
                        source: 'src/UiThing.tsx',
                        options: 'src/UiThing.options.ts'
                    }
                ]
            }
        ],
        path.join(root, 'tsconfig.json')
    );
    const file = JSON.parse(written['docs/generated/api/thing.json']) as ApiFile;
    return file.components[0];
};

/** A component with these props and nothing else. */
const withProps = (props: string, types = ''): string => `
${types}
export const UiThingRaw = defineComponent({ props: { ${props} }, setup: () => () => null });
/** A thing. */
export const UiThing = UiThingRaw;
`;

/** One prop of it. */
const propOf = ({ props }: ApiComponent, name: string): ApiProp => {
    const found = props.find((prop) => prop.name === name);
    if (!found) throw new Error(`no prop ${name}`);
    return found;
};

describe('the kind of a prop', () => {
    it('comes from its type alone', async () => {
        const { props } = await readThing(
            withProps(
                `
                /** c */ choice: { type: String as PropType<'b' | 'a'>, default: undefined },
                /** c */ numbers: { type: Number as PropType<5 | 6>, required: true },
                /** c */ choices: { type: [String, Array] as PropType<Side | Side[]>, default: undefined },
                /** c */ readonlyChoices: { type: [String, Array] as PropType<Side | readonly Side[]>, default: undefined },
                /** c */ text: { type: String, default: undefined },
                /** c */ textOrNumber: { type: [String, Number], default: undefined },
                /** c */ count: { type: Number, default: undefined },
                /** c */ when: { type: [Date, String, Number] as PropType<DateInput>, default: undefined },
                /** c */ until: { type: [Date, String, Number] as PropType<DateInput | null>, default: undefined },
                /** c */ mixed: { type: [Boolean, String] as PropType<boolean | 'mixed'>, default: undefined },
                /** c */ picture: { type: Object as PropType<Picture>, default: undefined },
                /** c */ words: { type: Array as PropType<string[]>, default: undefined },
                /** c */ held: { type: null as unknown as PropType<number | null>, default: undefined },
                /** c */ print: { type: Function as PropType<(value: number) => string>, default: undefined },
                /** c */ vars: { type: Object as PropType<{ padding?: string }>, default: undefined }`,
                `type Side = 'left' | 'right'; type DateInput = Date | string | number;
                 interface Picture { src: string }`
            )
        );
        const kinds = Object.fromEntries(
            props.map(({ name, kind, type, values }) => [name, [kind, type, values]])
        );

        expect(kinds).toEqual({
            choice: ['choice', "'b' | 'a'", ['b', 'a']],
            numbers: ['choice', '5 | 6', [5, 6]],
            choices: ['choices', "'left' | 'right' | ('left' | 'right')[]", ['left', 'right']],
            readonlyChoices: [
                'choices',
                "'left' | 'right' | ('left' | 'right')[]",
                ['left', 'right']
            ],
            text: ['text', 'string', undefined],
            textOrNumber: ['text', 'string | number', undefined],
            count: ['number', 'number', undefined],
            when: ['date', 'DateInput', undefined],
            until: ['date', 'DateInput | null', undefined],
            mixed: [
                'choice',
                expect.stringContaining("'mixed'"),
                expect.arrayContaining([true, false, 'mixed'])
            ],
            picture: ['other', 'Picture', undefined],
            words: ['other', 'string[]', undefined],
            held: ['other', 'number | null', undefined],
            print: ['other', '(value: number) => string', undefined],
            vars: ['vars', "UiThingProps['vars']", undefined]
        });
        expect(props.map(({ name }) => name)).toEqual(Object.keys(kinds));
    });

    it('takes the words in the order of the option table', async () => {
        const component = await readThing(
            withProps(`
                /** c */
                size: { type: String as PropType<'lg' | 'xs' | 'md'>, default: undefined }`),
            {
                'src/UiThing.options.ts': `
                    export const options = { size: { xs: 'thing-xs', md: null, lg: 'thing-lg thing-big' } } as const;
                    export const parts = {} as const;
                    export const hostOptions = { on: { true: 'thing-on' } } as const;`
            }
        );

        expect(propOf(component, 'size').values).toEqual(['xs', 'md', 'lg']);
        expect(component.classes).toEqual([
            { option: 'size', value: 'xs', classes: ['thing-xs'] },
            { option: 'size', value: 'md', classes: [] },
            { option: 'size', value: 'lg', classes: ['thing-lg', 'thing-big'] }
        ]);
        expect(component.hostClasses).toEqual([
            { option: 'on', value: 'true', classes: ['thing-on'] }
        ]);
    });
});

describe('the default of a prop', () => {
    it('tells a yes/no that may be unset from one that may not', async () => {
        const component = await readThing(
            withProps(`
                /** c */ unset: { type: Boolean, default: undefined },
                /** c */ off: { type: Boolean, default: false },
                /** c */ on: { type: Boolean, default: true },
                /** c */ silent: Boolean,
                /** c */ word: { type: String, default: 'Remove' },
                /** c */ none: String`)
        );

        expect(component.props.map((prop) => [prop.name, prop.default])).toEqual([
            ['unset', undefined],
            ['off', 'false'],
            ['on', 'true'],
            ['silent', 'false'],
            ['word', "'Remove'"],
            ['none', undefined]
        ]);
    });
});

describe('the meaning of a prop left out', () => {
    it('comes from `@docDefault`, which is not part of the text', async () => {
        const component = await readThing(
            withProps(`
                /**
                 * When it moves.
                 *
                 * @docDefault runs
                 */
                animate: { type: String, default: undefined }`)
        );

        expect(propOf(component, 'animate')).toEqual({
            name: 'animate',
            type: 'string',
            kind: 'text',
            required: false,
            unset: 'runs',
            description: 'When it moves.'
        });
    });

    it('is the value of a constant, not its name', async () => {
        const thing = await readThing(
            withProps(
                `
                /** c */ pauseLabel: { type: String, default: PAUSE_LABEL }`,
                `const PAUSE_LABEL = 'Pause animation';`
            )
        );

        expect(propOf(thing, 'pauseLabel').default).toBe("'Pause animation'");
    });
});

/** A component whose one prop says its group. */
const withGroup = (word: string): string =>
    withProps(`
        /**
         * How high it is.
         *
         * @docGroup ${word}
         */
        height: { type: String, default: undefined }`);

describe('the group of a prop in the panel', () => {
    it('comes from `@docGroup`, which is not part of the text', async () => {
        const thing = await readThing(withGroup('look'));

        expect(propOf(thing, 'height')).toEqual({
            name: 'height',
            type: 'string',
            kind: 'text',
            required: false,
            group: 'look',
            description: 'How high it is.'
        });
    });

    it('is refused where the panel has no such group', async () => {
        await expect(readThing(withGroup('looks'))).rejects.toThrow(
            '@docGroup of "height": "looks" is no group, write one of look, state, content, behaviour'
        );
    });
});

describe('comments', () => {
    it('of a type keep their paragraphs and their lists', () => {
        const file = readFileSync(path.join(ROOT, 'docs/generated/api/card-calendar.json'), 'utf8');
        const { types } = JSON.parse(file) as ApiFile;
        const { description = '' } = types.find(({ name }) => name === 'DateInput') ?? {};

        expect(description).toMatch(
            /ISO:\n\n- `'2026-12-25'` is a calendar day.*\n- with an offset/
        );
    });

    it('gives the type of `@docType`, and drops the tag from the text', async () => {
        const component = await readThing(
            withProps(`
                /**
                 * Makes it a link.
                 * Wins over \`href\`.
                 *
                 * @docType string | RouteLocationRaw
                 */
                to: [String, Object] as PropType<string | { path: string }>`)
        );

        expect(propOf(component, 'to')).toEqual({
            name: 'to',
            type: 'string | RouteLocationRaw',
            kind: 'other',
            required: false,
            description: 'Makes it a link. Wins over `href`.'
        });
    });

    it('come from the source for events, and keep the arguments', async () => {
        const { events } = await readThing(`
            export const UiThingRaw = defineComponent({
                emits: {
                    /** The new value. */
                    'update:modelValue': (value: number | null) => value !== 0,
                    /** It went away. */
                    close: () => true
                },
                setup: () => () => null
            });
            export const UiThing = UiThingRaw;`);

        expect(events).toEqual([
            {
                name: 'update:modelValue',
                type: '[value: number | null]',
                description: 'The new value.'
            },
            { name: 'close', type: '[]', description: 'It went away.' }
        ]);
    });

    it('of a variable are found through a spread, and an own one wins', async () => {
        const base = `
            export const vars = {
                prefix: 'card',
                names: {
                    /** The padding of a card. */
                    padding: 'css',
                    /** The time. */
                    duration: 'css',
                    /** The fill. */
                    'main-color': 'triplet',
                    /** The edge. */
                    edge: 'css'
                }
            } as const;`;
        const { variables } = await readThing(withProps(''), {
            'src/base.options.ts': base,
            'src/UiThing.options.ts': `
                import { vars as cardVars } from './base.options.ts';
                const { edge: _edge, ...names } = cardVars.names;
                export const options = {} as const;
                export const parts = {} as const;
                export const vars = {
                    prefix: 'thing',
                    names: {
                        ...names,
                        /** The time of one turn. */
                        duration: 'css',
                        'main-color': 'color',
                        /** How many. */
                        count: 'number'
                    }
                } as const;`
        });

        expect(variables).toEqual([
            {
                name: 'padding',
                css: '--thing-padding',
                type: 'css',
                description: 'The padding of a card.'
            },
            {
                name: 'duration',
                css: '--thing-duration',
                type: 'css',
                description: 'The time of one turn.'
            },
            {
                name: 'main-color',
                css: '--thing-main-color',
                type: 'color',
                description: 'The fill.'
            },
            { name: 'count', css: '--thing-count', type: 'number', description: 'How many.' }
        ]);
    });

    it('stop the generator where they are missing, and are named all at once', async () => {
        const component = `
            export const UiThingRaw = defineComponent({
                props: {
                    bare: String,
                    /** c */
                    said: String
                },
                emits: { close: () => true },
                slots: Object as SlotsType<{ icon?: () => VNodeChild }>,
                setup: () => () => null
            });
            export const UiThing = UiThingRaw;`;
        const options = `
            export const options = {} as const;
            export const parts = {} as const;
            export const vars = { prefix: 'thing', names: { gap: 'css' } } as const;`;

        await expect(readThing(component, { 'src/UiThing.options.ts': options })).rejects.toThrow(
            'src/UiThing.tsx: UiThing has no comment above prop "bare", slot "icon", event "close", variable "gap"'
        );
    });

    it('cannot stand in a list of events, so the list is refused', async () => {
        await expect(
            readThing(`
                export const UiThingRaw = defineComponent({ emits: ['close'], setup: () => () => null });
                export const UiThing = UiThingRaw;`)
        ).rejects.toThrow('write the emits of UiThing as an object');
    });
});

describe('a generic component', () => {
    it('has the types of its props type, and only its own props', async () => {
        const component = await readThing(`
            export interface UiThingOwnProps<T> {
                /** The rows. */
                items: readonly T[];
                /** Yes or no. */
                dense?: boolean;
                onSelect?: (item: T) => void;
            }
            export interface UiThingSlots<T> {
                /** One row. */
                item?: (scope: { item: T; index: number }) => VNodeChild;
            }
            export const UiThingRaw = defineComponent({
                props: {
                    /** The rows. */
                    items: { type: Array as PropType<readonly unknown[]>, required: true },
                    /** Yes or no. */
                    dense: { type: Boolean, default: false }
                },
                emits: {
                    /** A row was pressed. */
                    select: (item: unknown) => item !== undefined
                },
                slots: Object as SlotsType<UiThingSlots<unknown>>,
                setup: () => () => null
            });
            export const UiThing = UiThingRaw as unknown as new <T>(
                props: UiThingOwnProps<T> & { title?: string; 'v-slots'?: UiThingSlots<T> }
            ) => {
                $props: UiThingOwnProps<T> & { title?: string; 'v-slots'?: UiThingSlots<T> };
                $slots: UiThingSlots<T>;
                $emit: (event: 'select', item: T) => void;
            };`);

        expect(component.props).toEqual([
            {
                name: 'items',
                type: 'readonly T[]',
                kind: 'other',
                required: true,
                description: 'The rows.'
            },
            {
                name: 'dense',
                type: 'boolean',
                kind: 'boolean',
                required: false,
                default: 'false',
                description: 'Yes or no.'
            }
        ]);
        expect(component.slots).toEqual([
            { name: 'item', type: '{ item: T; index: number; }', description: 'One row.' }
        ]);
        expect(component.events).toEqual([
            { name: 'select', type: '[T]', description: 'A row was pressed.' }
        ]);
    });
});

describe('the files', () => {
    it('hold the fixture as it is now', async () => {
        const files = await apiFiles(ROOT, [FIXTURE]);
        const { folder, level, components } = JSON.parse(
            files['docs/generated/api/fixture.json']
        ) as ApiFile;

        expect(staleFiles(ROOT, files)).toEqual([]);
        expect([folder, level, components.map(({ name }) => name)]).toEqual([
            'fixture',
            'atom',
            ['UiFixture']
        ]);
        expect(propOf(components[0], 'current')).not.toHaveProperty('default');
        expect(propOf(components[0], 'disabled').default).toBe('false');
        expect(propOf(components[0], 'color').values).toEqual([
            'primary',
            'secondary',
            'success',
            'error',
            'surface'
        ]);
    });

    it('are none without a component', async () => {
        await expect(apiFiles(ROOT, [])).resolves.toEqual({});
    });

    it('name one whose component is gone', () => {
        const root = scratchFolder({
            'docs/generated/api/button.json': '{}',
            'docs/generated/api/old.json': '{}'
        });

        expect(leftOverFiles(root, { 'docs/generated/api/button.json': '{}' })).toEqual([
            'docs/generated/api/old.json'
        ]);
    });
});

/** One API file with one component, whose variables start so. */
const fileWithStarts = (folder: string, ...starts: (string | undefined)[]) => ({
    [folder]: JSON.stringify({
        folder,
        components: [{ name: 'UiThing', variables: starts.map((start) => ({ start })) }]
    })
});

describe('the starts of the variables', () => {
    it('are missed when a component with variables has none at all', () => {
        expect(lostStarts(fileWithStarts('thing', undefined, undefined))).toEqual([
            "UiThing: css-ui's page of thing starts none of its variables"
        ]);
    });

    it('are not missed where one has its own, without a variable, and in the fixture', () => {
        expect(
            lostStarts({
                ...fileWithStarts('thing', undefined, '4px'),
                ...fileWithStarts('empty'),
                ...fileWithStarts(FIXTURE.folder, undefined)
            })
        ).toEqual([]);
    });
});

describe('the folders', () => {
    it('are the fixture and those of the component map, sorted', () => {
        const folders = listFolders({
            UiCardFan: { folder: 'card-fan' },
            UiCardFanCard: { folder: 'card-fan' },
            UiButton: { folder: 'button' }
        });

        expect(folders.map(({ folder, level }) => [folder, level])).toEqual([
            ['fixture', 'atom'],
            ['button', 'atom'],
            ['card-fan', 'organism']
        ]);
        expect(folders[2].components[1]).toEqual({
            name: 'UiCardFanCard',
            source: 'src/components/card-fan/UiCardFanCard.tsx',
            options: 'src/components/card-fan/UiCardFanCard.options.ts'
        });
    });

    it('name the playground of each component', () => {
        expect(playgroundFile('button', 'UiButton')).toBe('vue-playground');
        expect(playgroundFile('card-fan', 'UiCardFanCard')).toBe('vue-playground-card');
        expect(playgroundFile('input-choice', 'UiInputChoiceRadioGroup')).toBe(
            'vue-playground-radio-group'
        );
    });

    it('have their options file where the generator looks', () => {
        expect(readFileSync(path.join(ROOT, FIXTURE.components[0].options), 'utf8')).toContain(
            'export const options'
        );
    });
});
