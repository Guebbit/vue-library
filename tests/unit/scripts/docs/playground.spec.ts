/**
 * The playground without its page: what a `controls` file must hold, and the code that is printed.
 * One test compiles printed code of every kind with `vue-tsc`: the reader copies it.
 */
// @vitest-environment node
import { symlinkSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { layOut, literalOf } from '../../../../docs/.vitepress/theme/playground/literal';
import { clashesOf, readRange } from '../../../../docs/.vitepress/theme/playground/controls';
import { readPlayground } from '../../../../docs/.vitepress/theme/markdown/playground-source';
import { highlight } from '../../../../docs/.vitepress/theme/playground/highlight';
import {
    type PlaygroundSource,
    type PlaygroundState,
    printPlayground
} from '../../../../docs/.vitepress/theme/playground/print';
import {
    controlOf,
    type ControlSettings,
    drawnOptions,
    groupOf,
    type Playground,
    restingWord,
    unsetLabel
} from '../../../../docs/.vitepress/theme/playground/rule';
import { withChange } from '../../../../docs/.vitepress/theme/playground/state';
import type { ApiComponent, ApiProp } from '../../../../scripts/docs/api/types';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { scratchFolder, type Tree } from '../../../support/unit/made-up-css-ui';
import { checkControls } from '../../../support/examples/check-controls';
import { typeErrors } from '../../../support/unit/run-compiler';

/** A prop of the API data. */
const prop = (name: string, more: Partial<ApiProp> = {}): ApiProp => ({
    name,
    type: 'string',
    kind: 'text',
    required: false,
    description: 'c',
    ...more
});

/** A component of the API data; `events` by name alone. */
const component = (props: ApiProp[], events: string[] = []): ApiComponent => ({
    name: 'UiThing',
    description: '',
    props,
    slots: [],
    events: events.map((event) => ({ name: event, type: '', description: 'c' })),
    classes: [],
    parts: [],
    hostClasses: [],
    variables: []
});

/** An example file of `UiThing`, with a script of its own when given. */
const fileOf = (script = '', type = 'UiThingProps', rest = ''): string =>
    [
        '<script setup lang="ts">',
        "import { UiThing, type UiThingProps } from '@guebbit/vue-ui';",
        script,
        `defineProps<{ values: ${type} }>();`,
        '</script>',
        '',
        '<template>',
        `    <UiThing v-bind="values"${rest}>Send</UiThing>`,
        '</template>',
        ''
    ].join('\n');

/** Prints `UiThing`. */
const print = (
    api: ApiComponent,
    values: Record<string, unknown>,
    {
        file = fileOf(),
        samples = {},
        controls = '',
        styles = {},
        types = [],
        ...more
    }: Partial<Pick<PlaygroundSource, 'styles' | 'types'>> & {
        file?: string;
        samples?: PlaygroundState['samples'];
        controls?: string;
    } & Pick<PlaygroundState, 'base' | 'components'> = {}
): string =>
    printPlayground({ ...readPlayground(file, api, controls), styles, types }, api, {
        values,
        samples,
        ...more
    });

describe('the printed code', () => {
    it('is the file alone while nothing is set', () => {
        expect(print(component([prop('label')]), {})).toBe(
            [
                '<script setup lang="ts">',
                "import { UiThing } from '@guebbit/vue-ui';",
                '</script>',
                '',
                '<template>',
                '    <UiThing>Send</UiThing>',
                '</template>',
                ''
            ].join('\n')
        );
    });

    it('has the props in the order of the API data, each in its own form', () => {
        const api = component([prop('iconOnly'), prop('label'), prop('max'), prop('locales')]);
        const code = print(api, { max: 5, label: 'Say "hi" & go', iconOnly: true });

        expect(code).toContain('<UiThing icon-only label="Say &quot;hi&quot; &amp; go" :max="5">');
        expect(print(api, { max: false })).toContain('<UiThing :max="false">');
        expect(print(api, { locales: ['it', "d'oc"] })).toContain(
            String.raw`<UiThing :locales="['it', 'd\'oc']">`
        );
    });

    it('names a picture as the reader has it, wherever the site lies', () => {
        const api = component(
            [prop('src'), prop('image'), prop('modelValue')],
            ['update:modelValue']
        );
        const at = (base: string): string => {
            const image = {
                src: `${base}art/a.svg`,
                set: `${base}art/a.svg 1x, ${base}art/b.svg 2x`
            };
            return print(
                api,
                {
                    src: `url(${base}art/a.svg)`,
                    image: { ...image, href: 'https://example.com/lib/art/a.svg' },
                    modelValue: [`${base}art/c.svg`]
                },
                { base }
            );
        };

        expect(at('/lib/')).toBe(at('/'));
        expect(at('/lib/')).toContain('https://example.com/lib/art/a.svg');
    });

    it('imports the components a template uses beside those of the file, in order', () => {
        const code = print(component([]), {}, { components: ['UiZone', 'UiCard', 'UiThing'] });

        expect(code).toContain("import { UiCard, UiThing, UiZone } from '@guebbit/vue-ui';");
    });

    it('breaks a long line, one attribute each', () => {
        const names = ['first', 'second', 'third', 'fourth'];
        const code = print(
            component(names.map((name) => prop(name))),
            Object.fromEntries(names.map((name) => [name, 'a text of some length']))
        );

        expect(code).toContain(
            [
                '    <UiThing',
                ...names.map((name) => `        ${name}="a text of some length"`),
                '    >',
                '        Send',
                '    </UiThing>'
            ].join('\n')
        );
    });

    it('gives only the text a line of its own where the tag alone fits', () => {
        const label = 'a text of forty-two letters, as it happens';

        expect(print(component([prop('label')]), { label })).toContain(
            [`    <UiThing label="${label}">`, '        Send', '    </UiThing>'].join('\n')
        );
    });

    it('fits a block of code: no line is longer than 72 columns', () => {
        const items = Array.from({ length: 4 }, (_, index) => ({
            title: `The entry number ${index}`,
            text: 'A few words about it.'
        }));
        const code = print(
            component([prop('items', { kind: 'other', type: 'ThingItem[]' }), prop('label')]),
            { items, label: 'Four entries' },
            { types: ['ThingItem'] }
        );

        expect(code).toContain("import { UiThing, type ThingItem } from '@guebbit/vue-ui';");
        expect(code).toContain(
            "const items: ThingItem[] = [\n    { title: 'The entry number 0', text: 'A few words about it.' },"
        );
        expect(code).toContain('<UiThing :items="items" label="Four entries">Send</UiThing>');
        expect(Math.max(...code.split('\n').map((line) => line.length))).toBeLessThanOrEqual(72);
    });

    it('breaks an import too long for a line', () => {
        const items = [{ title: 'A long title for the first', text: 'A few words about it.' }];

        expect(
            print(
                component([prop('items', { kind: 'other', type: 'ThingItemWithVeryLongName[]' })]),
                { items },
                { types: ['ThingItemWithVeryLongName'] }
            )
        ).toContain(
            "import {\n    UiThing,\n    type ThingItemWithVeryLongName\n} from '@guebbit/vue-ui';"
        );
    });

    it("takes a constant's type from the props where an app cannot import its own", () => {
        const image = { src: '/a/picture/with/a/long/address.jpg', alt: 'A boat on a wide lake' };
        const api = component([prop('image', { kind: 'other', type: 'Picture | null' })]);

        expect(print(api, { image }, { types: ['Picture'] })).toContain(
            "const image: UiThingProps['image'] = {\n    src: '/a/picture/with/a/long/address.jpg',"
        );
        // The example has a name of its own already.
        expect(print(api, { image }, { file: fileOf('const image = 1;') })).toContain(
            '<UiThing :image="imageProp">'
        );
    });

    it('names the css of every component it imports, as a comment', () => {
        const styles = { UiThing: ['x/base.css', 'x/thing.css'], UiLink: ['x/base.css'] };

        expect(print(component([]), {}, { styles })).toContain(
            [
                "import { UiThing } from '@guebbit/vue-ui';",
                '// The look, unless the resolver brings it:',
                "// import 'x/base.css';",
                "// import 'x/thing.css';",
                '</script>'
            ].join('\n')
        );
    });

    it('puts the attributes of the example in the same column', () => {
        const label = 'a text long enough to break the line in two';
        const file = fileOf('', undefined, ' style="top: 50%; left: 50%" hidden');

        expect(print(component([prop('label')]), { label }, { file })).toContain(
            [
                '    <UiThing',
                `        label="${label}"`,
                '        style="top: 50%; left: 50%"',
                '        hidden',
                '    >',
                '        Send',
                '    </UiThing>'
            ].join('\n')
        );
    });

    it('writes a component by the name of its sample, and imports it', () => {
        const link = { name: 'link' };
        const code = print(
            component([prop('as', { kind: 'other' })]),
            { as: link },
            { samples: { as: { UiLink: link } } }
        );

        expect(code).toContain("import { UiLink, UiThing } from '@guebbit/vue-ui';");
        expect(code).toContain('<UiThing :as="UiLink">');
    });

    it('writes a function as it stands in the controls file', () => {
        const code = print(
            component([prop('format', { kind: 'other' })]),
            { format: String },
            {
                samples: { format: { double: String } },
                controls: `export default {
                    UiThing: { samples: { format: { double: (value: number) => value * 2 } } }
                } satisfies Controls;`
            }
        );

        expect(code).toContain(':format="(value: number) => value * 2"');
    });

    it('writes a function too long for its tag in the script, and imports its types', () => {
        const controls = `export default { UiThing: { samples: { format: { long:
            ({ label, note }: ChoiceOption) => (note ? \`\${label}, \${note}\` : \`\${label} alone\`)
        } } } } satisfies Controls;`;
        const code = print(
            component([prop('format', { kind: 'other' })]),
            { format: String },
            { samples: { format: { long: String } }, controls, types: ['ChoiceOption'] }
        );

        expect(code).toContain("import { UiThing, type ChoiceOption } from '@guebbit/vue-ui';");
        expect(code).toContain(
            'const format = ({ label, note }: ChoiceOption) =>\n    note ? `${label}, ${note}` : `${label} alone`;'
        );
        expect(code).toContain('<UiThing :format="format">');
    });

    it('breaks a text too long for a line, in the script', () => {
        const text = 'Four hours on the water, with a skipper. The boat leaves at six sharp.';
        const api = component([prop('text'), prop('image', { kind: 'other' })]);

        expect(print(api, { text })).toContain(
            [
                'const text =',
                "    'Four hours on the water, with a skipper. The boat leaves at six ' +",
                "    'sharp.';"
            ].join('\n')
        );
        expect(print(api, { image: { src: '/a.jpg', alt: text } })).toContain(
            [
                "    src: '/a.jpg',",
                '    alt:',
                "        'Four hours on the water, with a skipper. The boat leaves at ' +",
                "        'six sharp.'"
            ].join('\n')
        );
    });

    it('gives an empty list its type, where one of ours names it', () => {
        const code = print(
            component([prop('items', { kind: 'other', type: 'readonly UploadItem[]' })]),
            { items: [] },
            { types: ['UploadItem'] }
        );

        expect(code).toContain('const items: readonly UploadItem[] = [];');
    });

    it('stays off the line of the tag where the example has attributes under it', () => {
        const file = fileOf('', undefined, '\n        @press="go"\n    ');

        expect(print(component([prop('on')]), { on: true }, { file })).toContain(
            '    <UiThing\n        on\n        @press="go"\n    >'
        );
    });

    it('leaves out a value that no code can write', () => {
        expect(
            print(component([prop('file', { kind: 'other' })]), { file: new File([], 'a.txt') })
        ).toContain('<UiThing>Send');
    });
});

describe('a printed v-model', () => {
    const models = component(
        [
            prop('modelValue', { kind: 'number', type: 'number | null' }),
            prop('open', { kind: 'boolean' })
        ],
        ['update:modelValue', 'update:open']
    );

    it('opens at the present value, with the type of its prop', () => {
        const code = print(models, { modelValue: 5, open: true });

        expect(code).toContain(
            [
                "import { ref } from 'vue';",
                "import { UiThing, type UiThingProps } from '@guebbit/vue-ui';",
                '',
                "const value = ref<UiThingProps['modelValue']>(5);",
                'const open = ref(true);'
            ].join('\n')
        );
        expect(code).toContain('<UiThing v-model="value" v-model:open="open">');
    });

    it('needs no type for a yes/no, and is gone while unset', () => {
        expect(print(models, { open: false })).toContain(
            "import { UiThing } from '@guebbit/vue-ui';\n\nconst open = ref(false);"
        );
        expect(print(models, {})).not.toContain('ref');
    });

    it('says the type of a plain list by its items: `multiple` changes what the prop takes', () => {
        const list = component(
            [prop('modelValue', { kind: 'other', type: 'T | null' })],
            ['update:modelValue']
        );

        expect(print(list, { modelValue: ['bold'] })).toContain(
            "const value = ref<string[]>(['bold']);"
        );
        expect(print(list, { modelValue: [] })).toContain('ref<string[]>([]);');
        expect(print(list, { modelValue: ['a', 1] })).toContain(
            "ref<(string | number)[]>(['a', 1]);"
        );
    });

    it('gives a constant beside it another name', () => {
        const api = component(
            [prop('modelValue', { kind: 'boolean', type: 'boolean' }), prop('value')],
            ['update:modelValue']
        );
        const code = print(api, { modelValue: true, value: 'a text of ten letters '.repeat(4) });

        expect(code).toContain('const value = ref(true);');
        expect(code).toContain("const valueProp =\n    'a text");
        expect(code).toContain('<UiThing v-model="value" :value="valueProp">');
    });

    it('breaks a text too long for a line, inside its brackets', () => {
        const api = component([prop('modelValue')], ['update:modelValue']);

        expect(print(api, { modelValue: 'a text of ten letters '.repeat(4).trim() })).toContain(
            [
                "const value = ref<UiThingProps['modelValue']>(",
                "    'a text of ten letters a text of ten letters a text of ten ' +",
                "        'letters a text of ten letters'",
                ');'
            ].join('\n')
        );
    });

    it('starts empty where the value cannot be written', () => {
        const file = new File([], 'a.txt');

        expect(print(models, { modelValue: file })).toContain("['modelValue']>(null);");
        expect(print(models, { modelValue: [file] })).toContain("['modelValue']>([]);");
    });

    it('names files, which no code can write, by their type', () => {
        const upload = component(
            [prop('modelValue', { kind: 'other', type: 'File | null, or File[] with multiple' })],
            ['update:modelValue']
        );

        expect(print(upload, { modelValue: [] })).toContain('ref<File[]>([]);');
        expect(print(upload, { modelValue: [new File([], 'a.txt')] })).toContain(
            'ref<File[]>([]);'
        );
    });

    it('says the type of one choice by its value, and gives the choices none', () => {
        const choice = component(
            [
                prop('modelValue', { kind: 'other', type: 'T | null, or T[] with multiple' }),
                prop('options', { kind: 'other', type: 'readonly ChoiceOption<T>[]' })
            ],
            ['update:modelValue']
        );
        const options = ['window', 'aisle'].map((value) => ({ value, label: `Seat: ${value}` }));
        const code = print(choice, { modelValue: 'aisle', options });

        expect(code).toContain("const value = ref<string | null>('aisle');");
        expect(code).toContain("const options = [\n    { value: 'window'");
        expect(print(choice, { modelValue: null })).toContain('ref<string | null>(null);');
        expect(print(choice, { modelValue: true })).toContain('const value = ref(true);');
    });

    it('joins the import of vue, and keeps a type argument', () => {
        const code = print(
            models,
            { modelValue: null },
            {
                file: fileOf(
                    "import { computed } from 'vue';\n\nconst cities = computed(() => ['Rome']);",
                    'UiThingProps<string>'
                )
            }
        );

        expect(code).toContain("import { ref, computed } from 'vue';");
        expect(code).toContain("ref<UiThingProps<string>['modelValue']>(null);");
        expect(code).toContain("const cities = computed(() => ['Rome']);");
        expect(code.match(/from 'vue'/g)).toHaveLength(1);
    });
});

describe('a playground file is refused', () => {
    const api = component([prop('modelValue')], ['update:modelValue']);

    it.each([
        ['without a script', '<template><UiThing v-bind="values" /></template>', '<script setup'],
        [
            'without defineProps',
            fileOf().replace(/defineProps.*\n/, ''),
            'defineProps<{ values: UiThingProps }>()'
        ],
        ['without the binding', fileOf().replace(' v-bind="values"', ''), 'v-bind="values" once'],
        [
            'with the binding twice',
            fileOf('', undefined, ' v-bind="values"'),
            'v-bind="values" once'
        ],
        ['with a default import', fileOf("import path from 'node:path';"), 'named imports only'],
        ['with the name a ref needs', fileOf("const value = 'taken';"), 'the name "value"']
    ])('%s', (_, file, message) => {
        expect(() => readPlayground(file, api)).toThrow(message);
    });
});

describe('a value as code', () => {
    it.each([
        ['a\nb', String.raw`'a\nb'`],
        [undefined, 'undefined'],
        [null, 'null'],
        [new Date('2026-12-25T08:00:00Z'), "new Date('2026-12-25T08:00:00.000Z')"],
        [{ src: '/a.jpg', 'main-color': 1, none: undefined }, "{ src: '/a.jpg', 'main-color': 1 }"],
        [{}, '{}'],
        [[1, { a: true }], '[1, { a: true }]'],
        [new Map(), undefined],
        [[() => 1], undefined],
        [{ a: new File([], 'a') }, undefined]
    ])('%o', (value, code) => {
        expect(literalOf(value)).toBe(code);
    });
});

describe('a value on several lines', () => {
    it('stays whole where it fits, and breaks only what does not', () => {
        const value = { small: [1, 2], long: ['a text of twenty two', 'a text of twenty two'] };

        expect(layOut({ a: 1 }, 40)).toBe('{ a: 1 }');
        expect(layOut(value, 40)).toBe(
            [
                '{',
                '    small: [1, 2],',
                '    long: [',
                "        'a text of twenty two',",
                "        'a text of twenty two'",
                '    ]',
                '}'
            ].join('\n')
        );
    });
});

describe('the colours of printed code', () => {
    const source = [
        '<script setup lang="ts">',
        "import { ref } from 'vue'; // why",
        'const open = ref(true);',
        '</script>',
        '',
        '<template>',
        '    <UiThing v-model:open="open" hidden>if 5 < 6 it is true</UiThing>',
        '</template>'
    ].join('\n');
    const pieces = highlight(source);

    /** The pieces that have a colour. */
    const colored = pieces.filter(({ colors }) => colors).map(({ text }) => text);

    it('changes no letter', () => {
        expect(pieces.map(({ text }) => text).join('')).toBe(source);
    });

    it('knows words of the script, tags, attributes and values', () => {
        for (const text of [
            'import',
            "'vue'",
            '// why',
            'true',
            'UiThing',
            'v-model:open',
            '"open"'
        ])
            expect(colored).toContain(text);
        expect(colored).toContain('hidden');
    });

    it('leaves the text between two tags alone', () => {
        expect(pieces.find(({ text }) => text.includes('it is true'))?.colors).toBeUndefined();
        expect(colored.filter((text) => text === 'true')).toHaveLength(1);
        expect(colored).not.toContain('if');
    });
});

describe('what does not go together', () => {
    const thing: Playground = {
        component: component([
            prop('size', { kind: 'choice', values: ['xs', 'sm'] }),
            prop('pushDown', { kind: 'boolean', default: 'false' }),
            prop('label')
        ]),
        settings: { apart: [['size=xs', 'pushDown']] }
    };

    it('is told on both sides while both are set', () => {
        const values = { size: 'xs', pushDown: true };

        expect(clashesOf('size', values, thing)).toEqual(['pushDown']);
        expect(clashesOf('pushDown', values, thing)).toEqual(['size="xs"']);
        expect(clashesOf('label', values, thing)).toEqual([]);
    });

    it.each([{ size: 'sm', pushDown: true }, { size: 'xs' }, { size: 'xs', pushDown: false }])(
        'is no matter with %o',
        (values) => {
            expect(clashesOf('size', values, thing)).toEqual([]);
        }
    );
});

describe('a pair with a word left out, or with a sample', () => {
    const far = { src: '/far.jpg' };
    const playground = (mode: Partial<ApiProp>): Playground => ({
        component: component([
            prop('mode', { kind: 'choice', values: ['card', 'email'], ...mode }),
            prop('email'),
            prop('image', { kind: 'other' })
        ]),
        settings: {
            samples: { image: { far } },
            apart: [
                ['mode=card', 'email'],
                ['mode=unset', 'email'],
                ['image=far', 'email']
            ]
        }
    });

    it('is told as a reader would say it', () => {
        const thing = playground({});

        expect(clashesOf('email', { email: 'a' }, thing)).toEqual(['mode unset']);
        expect(clashesOf('email', { email: 'a', mode: 'email', image: far }, thing)).toEqual([
            'image="far"'
        ]);
        expect(clashesOf('email', { email: 'a', mode: 'email' }, thing)).toEqual([]);
    });

    it('is told once, by its word, where a word is in force without the prop', () => {
        const thing = playground({ unset: 'card' });

        expect(clashesOf('email', { email: 'a' }, thing)).toEqual(['mode="card"']);
        expect(clashesOf('email', { email: 'a', mode: 'card' }, thing)).toEqual(['mode="card"']);
        expect(clashesOf('mode', { email: 'a' }, thing)).toEqual(['email']);
        expect(clashesOf('email', { email: 'a', mode: 'email' }, thing)).toEqual([]);
    });
});

describe('a move of a control', () => {
    const label = prop('label');
    const mode = prop('mode', { kind: 'choice', values: ['links', 'choice'] });
    const value = prop('modelValue', { kind: 'other', type: 'T | null, or T[] with multiple' });
    const multiple = prop('multiple', { kind: 'other', default: 'false' });
    const items = prop('items', { kind: 'other' });
    const texts = [{ title: 'A' }];
    const links = [{ title: 'A', href: '#a' }];
    const playground = (settings: ControlSettings): Playground => ({
        component: component([label, mode, value, multiple, items], ['update:modelValue']),
        settings
    });

    it('sets a prop, and takes it away', () => {
        const thing = playground({});

        expect(withChange({}, label, 'Send', thing)).toEqual({ label: 'Send' });
        expect(withChange({ label: 'Send' }, label, undefined, thing)).toEqual({});
    });

    it('gives an emptied prop its first value back, where the component needs one', () => {
        const thing = playground({ initial: { label: 'Send' }, keeps: ['label'] });

        expect(withChange({ label: 'S' }, label, undefined, thing)).toEqual({ label: 'Send' });
    });

    it('changes what a word needs beside it, `unset` and a sample too', () => {
        const thing = playground({
            samples: { items: { linked: links } },
            brings: {
                'mode=links': { items: links, modelValue: undefined },
                'mode=unset': { items: texts },
                'items=linked': { mode: 'links' }
            }
        });

        expect(withChange({ items: texts, modelValue: 'a' }, mode, 'links', thing)).toEqual({
            mode: 'links',
            items: links
        });
        expect(withChange({ mode: 'links', items: links }, mode, undefined, thing)).toEqual({
            items: texts
        });
        expect(withChange({ items: texts }, items, links, thing)).toEqual({
            mode: 'links',
            items: links
        });
    });

    it('says nothing for the word that is in force anyway', () => {
        const size = prop('size', { kind: 'choice', values: ['sm', 'md'], unset: 'md' });
        const type = prop('type', { kind: 'other', unset: 'text' });
        const thing: Playground = {
            component: component([size, type]),
            settings: { samples: { type: { text: 'text', email: 'email' } } }
        };

        expect(withChange({ size: 'sm' }, size, 'md', thing)).toEqual({});
        expect(withChange({}, size, 'sm', thing)).toEqual({ size: 'sm' });
        expect(withChange({ type: 'email' }, type, 'text', thing)).toEqual({});
    });

    it('writes that word all the same for a model, and where the component needs the prop', () => {
        const size = prop('size', { kind: 'choice', values: ['sm', 'md'], unset: 'md' });
        const kept = { initial: { size: 'sm' }, keeps: ['size'] };

        expect(
            withChange({ size: 'sm' }, size, 'md', { component: component([size]), settings: kept })
        ).toEqual({ size: 'md' });
        expect(
            withChange({ size: 'sm' }, size, 'md', {
                component: component([size], ['update:size']),
                settings: {}
            })
        ).toEqual({ size: 'md' });
    });

    it('keeps the held value and `multiple` together, whichever moves', () => {
        const thing = playground({});

        expect(withChange({ modelValue: 'a' }, multiple, true, thing)).toEqual({
            modelValue: ['a'],
            multiple: true
        });
        expect(withChange({}, value, ['a', 'b'], thing)).toEqual({
            modelValue: ['a', 'b'],
            multiple: true
        });
        expect(withChange({ modelValue: ['a'], multiple: true }, value, 'b', thing)).toEqual({
            modelValue: 'b'
        });
    });
});

describe('the control of a prop', () => {
    const words = (values: string[], more: Partial<ApiProp> = {}): ApiProp =>
        prop('mode', { kind: 'choice', values, ...more });

    it.each([
        ['words on one line', words(['plain', 'card']), {}, 'words'],
        [
            'words no line holds',
            words(['a word of twenty two', 'a word of twenty two']),
            {},
            'select'
        ],
        ['colour roles', words(['primary', 'error']), {}, 'swatches'],
        ['a role alone, and a word', words(['primary', 'plain']), {}, 'words'],
        [
            'a yes/no with a default',
            prop('on', { kind: 'boolean', default: 'false' }),
            {},
            'switch'
        ],
        ['a yes/no without one', prop('on', { kind: 'boolean' }), {}, 'three'],
        ['several words', prop('sides', { kind: 'choices', values: ['left'] }), {}, 'checkboxes'],
        ['variables', prop('vars', { kind: 'vars' }), { vars: { gap: '0px 4px' } }, 'sliders'],
        ['variables without a range', prop('vars', { kind: 'vars' }), {}, undefined],
        ['an object', prop('image', { kind: 'other' }), {}, undefined]
    ] as const)('%s', (_, one, settings, control) => {
        expect(controlOf(one, settings)).toBe(control);
    });

    it('has no "unset" where a word says it, or where the component needs the prop', () => {
        const filled = words(['filled', 'plain'], { default: "'filled'" });

        expect(restingWord(filled, {})).toEqual(['filled', 'filled']);
        expect(unsetLabel(filled, {})).toBeUndefined();
        expect(unsetLabel(words(['a'], { required: true }), {})).toBeUndefined();
        expect(unsetLabel(words(['a']), { keeps: ['mode'] })).toBeUndefined();
    });

    it('says what happens without a prop, where that is short', () => {
        expect(unsetLabel(words(['hover'], { unset: 'runs' }), {})).toBe('unset: runs');
        expect(unsetLabel(words(['any'], { unset: 'what the browser does' }), {})).toBe('unset');
        expect(unsetLabel(words(['any']), {})).toBe('unset');
    });

    it('knows the word in force among samples, by its name too', () => {
        const samples = { mode: { no: false, yes: true, unknown: null } };

        expect(restingWord(prop('mode', { kind: 'other', default: 'false' }), { samples })).toEqual(
            ['no', false]
        );
        expect(restingWord(prop('mode', { kind: 'other', unset: 'unknown' }), { samples })).toEqual(
            ['unknown', null]
        );
    });
});

describe('the group of a prop', () => {
    const thing = {
        ...component([], ['update:held']),
        slots: ['title', 'alert'].map((name) => ({ name, type: '', description: 'c' }))
    };
    const drawn = drawnOptions([
        { classes: [{ option: 'variant', value: 'plain', classes: ['plain'] }] }
    ]);

    it.each([
        ['title', 'text', 'content'],
        ['alert', 'choice', 'look'],
        ['held', 'other', 'state'],
        ['disabled', 'boolean', 'state'],
        ['href', 'text', 'behaviour'],
        ['closeLabel', 'text', 'behaviour'],
        ['variant', 'other', 'look'],
        ['portrait', 'boolean', 'look'],
        ['image', 'other', 'content']
    ] as const)('%s, %s: %s', (name, kind, group) => {
        expect(groupOf(prop(name, { kind }), thing, drawn)).toBe(group);
    });

    it('is what the comment of the prop says, before all else', () => {
        expect(groupOf(prop('href', { group: 'look' }), thing, drawn)).toBe('look');
    });
});

describe('the range of a slider', () => {
    it.each([
        ['4px 20px', { min: 4, max: 20, unit: 'px', step: 0.2 }],
        ['-40deg 40deg', { min: -40, max: 40, unit: 'deg', step: 0.8 }],
        ['0 1', { min: 0, max: 1, unit: '', step: 0.01 }],
        ['0 12cqi', { min: 0, max: 12, unit: 'cqi', step: 0.1 }],
        ['.5s 2s', { min: 0.5, max: 2, unit: 's', step: 0.01 }]
    ])('%s', (text, range) => {
        expect(readRange(text)).toEqual(range);
    });

    it.each(['4px', '20px 4px', '4px 20em', 'a b', '1 2 3'])('is none in "%s"', (text) => {
        expect(readRange(text)).toBeUndefined();
    });
});

describe('the controls file', () => {
    const vars: ApiComponent['variables'] = [
        { name: 'padding', css: '--thing-padding', type: 'css', description: 'c' },
        { name: 'scale', css: '--thing-scale', type: 'number', description: 'c' },
        { name: 'main-color', css: '--thing-main-color', type: 'triplet', description: 'c' }
    ];
    const thing = {
        ...component([
            prop('label', { values: ['a', 'b'] }),
            prop('image', { kind: 'other' }),
            prop('vars', { kind: 'vars' }),
            prop('max', { kind: 'number', required: true })
        ]),
        variables: vars
    };
    const right = {
        initial: { max: 3 },
        samples: { image: { boat: { src: '/a.jpg' } } },
        vars: { padding: '4px 20px', scale: '0 1', 'main-color': true }
    } as const;

    it('is right with a control, a sample or a reason for each prop', () => {
        expect(checkControls([thing], { UiThing: right })).toEqual([]);
        expect(
            checkControls([thing], {
                UiThing: {
                    initial: { max: 3 },
                    skip: { image: 'Needs a file.', vars: 'See the page of css-ui.' }
                }
            })
        ).toEqual([]);
    });

    it.each([
        ['a prop without anything', { ...right, samples: {} }, 'the prop "image" has no control'],
        ['no variable', { ...right, vars: {} }, 'vars: name the variables to show'],
        ['a required prop', { ...right, initial: {} }, 'the required prop "max" is missing'],
        ['an unknown prop', { ...right, skip: { size: 'No.' } }, 'skip: there is no prop "size"'],
        ['an empty reason', { ...right, skip: { label: ' ' } }, '"label" has no reason'],
        [
            'a sample and a reason',
            { ...right, skip: { image: 'No.' } },
            '"image" has samples and a skip'
        ],
        ['an empty sample', { ...right, samples: { image: {} } }, 'samples: "image" is empty'],
        ['an unknown variable', { ...right, vars: { gap: '0px 4px' } }, 'no variable "gap"'],
        ['a range for a colour', { ...right, vars: { 'main-color': '0 1' } }, 'write true'],
        ['no range', { ...right, vars: { padding: true } }, 'needs a range'],
        ['a wrong range', { ...right, vars: { padding: '9px 4px' } }, "'9px 4px' is no range"],
        ['a pair with an unknown prop', { ...right, apart: [['label', 'size']] }, 'no prop "size"'],
        ['a pair with an unknown word', { ...right, apart: [['label=x', 'max']] }, 'no word "x"'],
        [
            'a kept prop nobody knows',
            { ...right, keeps: ['size'] },
            'keeps: there is no prop "size"'
        ],
        [
            'a word that brings, and that nobody knows',
            { ...right, brings: { 'label=x': { max: 4 } } },
            'brings: "label" has no word "x"'
        ],
        [
            'a prop that is brought, and that nobody knows',
            { ...right, brings: { 'label=unset': { size: 4 } } },
            'brings: there is no prop "size"'
        ],
        ['a unit on a number', { ...right, vars: { scale: '0px 4px' } }, 'without a unit'],
        [
            'a reason for a word nobody knows',
            { ...right, skip: { 'label=x': 'No.' } },
            'skip: "label" has no word "x"'
        ],
        [
            'a first value of a variable without a slider',
            { ...right, initial: { max: 3, vars: { padding: '8px' } }, vars: { scale: '0 1' } },
            'the variable "padding" has no control'
        ],
        [
            'a first value its slider cannot stand at',
            { ...right, initial: { max: 3, vars: { padding: '40px' } } },
            '"padding" is 40px'
        ],
        [
            'a first value its slider cannot read',
            { ...right, initial: { max: 3, vars: { scale: '2 / 3' } } },
            '"scale" is 2 / 3'
        ],
        [
            'a reason for a variable nobody knows',
            { ...right, skip: { 'vars=gap': 'No.' } },
            'skip: "vars" has no word "gap"'
        ],
        [
            'a reason for a variable that has a slider',
            { ...right, skip: { 'vars=padding': 'No.' } },
            '"vars=padding" is offered all the same'
        ]
    ] as const)('names %s', (_, settings, message) => {
        expect(checkControls([thing], { UiThing: settings })).toEqual([
            expect.stringContaining(message)
        ]);
    });

    it('takes a first value of a variable with a control, or with a reason', () => {
        const initial = { max: 3, vars: { padding: '8px', scale: 0.5, 'main-color': '1 2 3' } };

        expect(checkControls([thing], { UiThing: { ...right, initial } })).toEqual([]);
        expect(
            checkControls([thing], {
                UiThing: {
                    ...right,
                    initial,
                    vars: { scale: '0 1', 'main-color': true },
                    skip: { 'vars=padding': 'It only gives the drawing room.' }
                }
            })
        ).toEqual([]);
    });

    it('names a word the samples leave out, until it is offered or has a reason', () => {
        const typed = { ...thing, props: [prop('type', { type: "'text' | 'number' | Date" })] };
        const check = (settings: ControlSettings): string[] =>
            checkControls([typed], { UiThing: settings });

        expect(check({ samples: { type: { text: 'text' } } })).toEqual([
            expect.stringContaining('samples: "type" has no "number"')
        ]);
        expect(check({ samples: { type: { all: ['text', 'number'] } } })).toEqual([]);
        expect(
            check({ samples: { type: { text: 'text' } }, skip: { 'type=number': 'See below.' } })
        ).toEqual([]);
    });

    it.each([
        ['by its name', "'text' | 'number'", { type: { number: 'number' } }],
        ['in a list', "'text' | 'number'", { type: { both: ['text', 'number'] } }]
    ])('names a word that is offered %s and skipped', (_, type, samples) => {
        const typed = { ...thing, props: [prop('type', { type })] };
        const settings = { samples, skip: { 'type=number': 'See below.' } };

        expect(checkControls([typed], { UiThing: settings })).toContain(
            'UiThing: skip: "type=number" is offered all the same: keep one'
        );
    });

    it('names a word that is skipped where the panel offers all of them', () => {
        const typed = { ...thing, props: [prop('size', { kind: 'choice', values: ['sm', 'lg'] })] };

        expect(checkControls([typed], { UiThing: { skip: { 'size=lg': 'No.' } } })).toContain(
            'UiThing: skip: "size=lg" is offered all the same: keep one'
        );
    });

    it('names a component too many and one too few', () => {
        expect(checkControls([thing], { UiOther: {} })).toEqual([
            'UiOther: there is no such component in the folder',
            'UiThing: it has no entry'
        ]);
    });

    it('lets a sample win over the control of the kind', () => {
        expect(controlOf(prop('label'), { samples: { label: { none: null } } })).toBe('words');
        expect(controlOf(prop('label'), {})).toBe('text');
        expect(controlOf(prop('label'), { skip: { label: 'No.' } })).toBe('reason');
    });
});

describe('copied code', () => {
    it('compiles under strict vue-tsc, for every kind of value and v-model', async () => {
        /** The component the code is printed for: generic, so that a type argument is tried too. */
        const library = `
            import type { VNodeChild } from 'vue';
            export interface UiThingProps<T = string> {
                modelValue?: T | null; open?: boolean; amount?: number | null; files?: File[];
                label?: string; size?: 'sm' | 'lg'; max?: 5 | 6; on?: boolean; when?: Date | string;
                sides?: 'left' | 'left'[] | ('left' | 'right')[]; image?: { src: string; alt?: string };
                vars?: { padding?: string; 'main-color'?: string }; items?: readonly T[];
                format?: (value: number) => string; as?: string | object;
            }
            export declare const UiThing: new <T = string>(props: UiThingProps<T> & {
                'onUpdate:modelValue'?: (value: T | null) => void; 'onUpdate:open'?: (value: boolean) => void;
                'onUpdate:amount'?: (value: number | null) => void; 'onUpdate:files'?: (value: File[]) => void;
            }) => { $props: typeof props; $slots: { default?: () => VNodeChild } };
            export declare const UiLink: new () => { $props: { href?: string } };`;
        const names = 'label size max on when sides image vars items format as'.split(' ');
        const api = component(
            [
                prop('modelValue'),
                prop('open', { kind: 'boolean' }),
                prop('amount', { kind: 'number' }),
                prop('files', { kind: 'other', type: 'File | null, or File[] with multiple' }),
                ...names.map((name) => prop(name))
            ],
            ['update:modelValue', 'update:open', 'update:amount', 'update:files']
        );
        const link = {};
        const format = String;
        const state = {
            samples: { as: { UiLink: link }, format: { words: format } },
            controls:
                'export default { UiThing: { samples: { format: { words: (value: number) => `${value} "x" \'y\' & <b>` } } } };'
        };
        const values: Record<string, Record<string, unknown>> = {
            Unset: {},
            Plain: {
                label: `Say "it's" & <go>`,
                size: 'lg',
                max: 5,
                on: false,
                when: '2026-12-25T08:00:00.000Z',
                sides: ['left', 'right']
            },
            Objects: {
                on: true,
                when: new Date(0),
                image: { src: '/a.jpg', alt: `a "b" 'c'` },
                vars: { padding: '4px', 'main-color': '0 1 2' },
                items: ['a', 'b'],
                format,
                as: link
            },
            YesNo: { open: false },
            Number: { amount: 5 },
            Empty: { amount: null },
            Two: { modelValue: 'Rome', open: true },
            Chosen: { files: [new File([], 'a.txt')] }
        };
        const printed: Tree = Object.fromEntries(
            Object.entries(values).map(([name, given]) => [
                `src/${name}.vue`,
                print(api, given, state)
            ])
        );
        const root = scratchFolder({
            'tsconfig.json': JSON.stringify({
                extends: path.join(ROOT, 'node_modules/@vue/tsconfig/tsconfig.dom.json'),
                include: ['src/**/*'],
                compilerOptions: {
                    noEmit: true,
                    types: [],
                    paths: { '@guebbit/vue-ui': ['./src/library.ts'] }
                },
                vueCompilerOptions: { strictTemplates: true }
            }),
            'src/library.ts': library,
            ...printed,
            'src/Generic.vue': print(
                api,
                { modelValue: { id: 1 }, items: [{ id: 1 }] },
                {
                    file: fileOf(
                        "import { computed } from 'vue';\ninterface City { id: number }\nconst first = computed(() => 1);",
                        'UiThingProps<City>'
                    )
                }
            )
        });
        symlinkSync(path.join(ROOT, 'node_modules'), path.join(root, 'node_modules'), 'dir');

        expect(await typeErrors(root, root)).toBe('');
        expect(printed['src/Two.vue']).toContain("['modelValue']>('Rome')");
    }, 30_000);
});
