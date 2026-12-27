/**
 * The seven input choices: what `v-model` sends, what a group hands down, what a Field gives, what a
 * reset does, and each warning. That the markup equals css-ui's is `tests/contract/markup.spec.ts`;
 * keys and focus are `tests/browser/keyboard/input-choice.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, nextTick, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiField } from '@guebbit/vue-ui/field';
import * as choices from '@guebbit/vue-ui/input-choice';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { ...choices, UiField },
        setup: () => ({ s: state }),
        template
    });

/** What is mounted now, taken away after each test: a radio of another test would share a name. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Mounts a page in the document: names and labels work only there. */
const show = (template: string, state?: object) => {
    const wrapper = mount(page(template, state), { attachTo: document.body });
    mounted.push(wrapper);
    return wrapper;
};

type Wrapper = ReturnType<typeof show>;

/** The native controls. */
const inputsOf = (wrapper: Wrapper): HTMLInputElement[] =>
    wrapper.findAll<HTMLInputElement>('input').map(({ element }) => element);

/** The ticks, as `010`. */
const ticksOf = (wrapper: Wrapper): string =>
    inputsOf(wrapper)
        .map(({ checked }) => (checked ? '1' : '0'))
        .join('');

/** Presses a control as a user does, and waits for the app's answer. */
const press = async (wrapper: Wrapper, index: number): Promise<void> => {
    inputsOf(wrapper)[index].click();
    await flushPromises();
};

/** Options with these values. */
const optionsOf = (...values: (string | number)[]) =>
    values.map((value) => ({ value, label: `o${value}` }));

describe('v-model', () => {
    it.each<[string, string, unknown, number, unknown, string]>([
        ['a checkbox', '<UiInputChoiceCheckbox v-model="s.v" label="x" />', false, 0, true, '1'],
        ['a switch', '<UiInputChoiceSwitch v-model="s.v" label="x" />', true, 0, false, '0'],
        ['a card', '<UiInputChoiceCard v-model="s.v" label="x" />', false, 0, true, '1'],
        [
            'checkboxes with a list',
            '<div><UiInputChoiceCheckbox v-for="x in [1, 2, 3]" :key="x" v-model="s.v" :value="x" label="x" /></div>',
            [3],
            0,
            [3, 1],
            '101'
        ],
        [
            'cards with a list',
            '<div><UiInputChoiceCard v-for="x in [\'a\', \'b\']" :key="x" v-model="s.v" :value="x" label="x" /></div>',
            ['a', 'b'],
            0,
            ['b'],
            '01'
        ],
        [
            'radio cards, one worth an empty text',
            '<div><UiInputChoiceCard v-for="x in [\'\', \'b\']" :key="x" v-model="s.v" type="radio" name="q" :value="x" label="x" /></div>',
            'b',
            0,
            '',
            '10'
        ],
        [
            'lone radios',
            '<div><UiInputChoiceRadio v-for="x in [1, 2]" :key="x" v-model="s.v" name="q" :value="x" label="x" /></div>',
            null,
            1,
            2,
            '01'
        ],
        [
            'a group with options',
            '<UiInputChoiceRadioGroup v-model="s.v" label="g" :options="s.options" />',
            'a',
            1,
            'b',
            '01'
        ],
        [
            'a group with cards at some depth',
            '<UiInputChoiceRadioGroup v-model="s.v" label="g"><section><UiInputChoiceCard v-for="x in [\'a\', \'b\']" :key="x" :value="x" label="x" /></section></UiInputChoiceRadioGroup>',
            'a',
            1,
            'b',
            '01'
        ],
        [
            'a segmented control',
            '<UiInputChoiceSegmented v-model="s.v" label="g" :options="s.numbers" />',
            1,
            1,
            2,
            '01'
        ],
        [
            'a segmented control with several',
            '<UiInputChoiceSegmented v-model="s.v" multiple label="g" :options="s.options" />',
            ['b'],
            0,
            ['b', 'a'],
            '11'
        ],
        ['a rating', '<UiInputChoiceRating v-model="s.v" label="g" />', null, 3, 4, '00010']
    ])('of %s sends the value with its type', async (_, template, first, index, next, ticks) => {
        const warnings = collectWarnings();
        const state = reactive({
            v: first,
            options: optionsOf('a', 'b'),
            numbers: optionsOf(1, 2)
        });
        const wrapper = show(template, state);
        await press(wrapper, index);

        expect(state.v).toEqual(next);
        expect(ticksOf(wrapper)).toBe(ticks);
        expect(warnings).toEqual([]);
    });

    it('never changes the app’s own list', async () => {
        const list = Object.freeze(['a']);
        const onUpdate = vi.fn();
        const wrapper = show(
            '<UiInputChoiceCheckbox :model-value="s.list" value="b" label="b" @update:model-value="s.onUpdate" />',
            { list, onUpdate }
        );
        await press(wrapper, 0);

        expect(onUpdate).toHaveBeenCalledExactlyOnceWith(['a', 'b']);
        expect(list).toEqual(['a']);
    });

    it('is not needed: `:model-value` alone is a first value', async () => {
        const wrapper = show(
            `<div>
            <UiInputChoiceCheckbox label="x" />
            <UiInputChoiceSwitch :model-value="true" label="x" />
            <UiInputChoiceRadioGroup model-value="a" label="g" :options="s.options" />
        </div>`,
            { options: optionsOf('a', 'b') }
        );

        expect(ticksOf(wrapper)).toBe('0110');

        for (const index of [0, 1, 3]) await press(wrapper, index);

        expect(ticksOf(wrapper)).toBe('1001');
    });

    it("takes `1` and `'1'` for two values, and ticks nothing for one no option has", () => {
        const warnings = collectWarnings();
        const wrapper = show(
            `<div>
            <UiInputChoiceSegmented model-value="1" label="g" :options="s.options" />
            <UiInputChoiceSegmented :model-value="null" label="g" :options="s.options" />
            <UiInputChoiceRating :model-value="0" :max="2" label="g" />
            <UiInputChoiceSegmented label="g" :options="[]" />
        </div>`,
            { options: optionsOf(1, 2) }
        );

        expect(ticksOf(wrapper)).toBe('000000');
        expect(warnings).toEqual([]);
    });

    it('goes back in every control of a group when the app refuses', async () => {
        const onUpdate = vi.fn();
        const wrapper = show(
            `<div>
            <UiInputChoiceRadioGroup model-value="a" label="g" :options="s.options" @update:model-value="s.onUpdate" />
            <UiInputChoiceRadio v-for="x in ['a', 'b']" :key="x" name="lone" model-value="a" :value="x" label="x" @update:model-value="s.onUpdate" />
        </div>`,
            { options: optionsOf('a', 'b'), onUpdate }
        );

        await press(wrapper, 1);
        await press(wrapper, 3);

        expect(onUpdate.mock.calls).toEqual([['b'], ['b']]);
        expect(ticksOf(wrapper)).toBe('1010');
    });

    it('of lone radios nobody bound tells every press', async () => {
        const onUpdate = vi.fn();
        const wrapper = show(
            `<div>
            <UiInputChoiceRadio v-for="x in ['a', 'b']" :key="x" name="free" :value="x" label="x" @update:model-value="s.onUpdate" />
        </div>`,
            { onUpdate }
        );

        for (const index of [0, 1, 0]) await press(wrapper, index);

        expect(onUpdate.mock.calls).toEqual([['a'], ['b'], ['a']]);
        expect(ticksOf(wrapper)).toBe('10');
    });

    it('is up to date when the app’s own `@change` runs', async () => {
        const state = reactive({ v: false, seen: undefined });
        const wrapper = show(
            '<UiInputChoiceCheckbox v-model="s.v" label="x" @change="s.seen = s.v" />',
            state
        );
        await press(wrapper, 0);

        expect(state.seen).toBe(true);
    });

    it('follows options that change', async () => {
        const state = reactive({ v: 'b', options: optionsOf('a') });
        const wrapper = show(
            '<UiInputChoiceSegmented v-model="s.v" label="g" :options="s.options" />',
            state
        );

        expect(ticksOf(wrapper)).toBe('0');

        state.options = optionsOf('a', 'b');
        await flushPromises();

        expect(ticksOf(wrapper)).toBe('01');
        expect(state.v).toBe('b');
    });
});

describe('the label and its control', () => {
    it.each(['Checkbox', 'Radio', 'Switch', 'Card'])('share the attributes of %s', (kind) => {
        const wrapper = show(
            `<UiInputChoice${kind} class="mine" style="width: 20em" id="i" name="n" data-x="1" value="v" label="x" color="primary" :vars="{ size: '2em' }" />`
        );
        const input = wrapper.get('input');

        expect(wrapper.classes()).toEqual(expect.arrayContaining(['use-primary', 'mine']));
        expect(wrapper.attributes('style')).toBe('--input-choice-size: 2em; width: 20em;');
        expect(wrapper.attributes('id')).toBeUndefined();
        expect(input.attributes()).toMatchObject({ id: 'i', name: 'n', 'data-x': '1', value: 'v' });
    });

    it('draw a slot over its prop, and nothing for an empty one', () => {
        const wrapper = show(`<div>
            <UiInputChoiceCheckbox label="prop" note="prop">slot<template #note><b>n</b></template></UiInputChoiceCheckbox>
            <UiInputChoiceCheckbox label="prop"><template v-if="false">no</template></UiInputChoiceCheckbox>
            <UiInputChoiceCard label="t" meta="prop"><template #meta>m</template><template #icon><svg class="own" /></template></UiInputChoiceCard>
        </div>`);
        const [first, second, card] = wrapper.findAll('label');

        expect(first.text()).toBe('slot n');
        expect(second.text()).toBe('prop');
        expect(second.find('span').exists()).toBe(false);
        expect(card.findAll('span').map((span) => [span.classes(), span.text()])).toEqual([
            [['input-choice-title'], 't'],
            [['input-choice-meta'], 'm']
        ]);
        expect(card.get('svg').classes()).toEqual(['own', 'input-choice-icon']);
    });

    it('keep what the user typed in a slot when a line comes before or after it', async () => {
        const state = reactive({ label: undefined as string | undefined });
        const wrapper = show(
            '<UiInputChoiceCard :label="s.label" aria-label="x"><template #note><b>n</b></template></UiInputChoiceCard>',
            state
        );
        const { element } = wrapper.get('b');
        state.label = 'Title';
        await nextTick();

        expect(wrapper.get('b').element).toBe(element);
    });

    it('say an error, and a read-only state where ARIA has one', () => {
        const wrapper = show(`<div>
            <UiInputChoiceCheckbox label="x" status="error" readonly />
            <UiInputChoiceSwitch label="x" status="success" readonly />
            <UiInputChoiceRadio label="x" name="n" value="a" status="error" readonly />
            <UiInputChoiceCard label="x" type="radio" name="n" value="a" readonly />
        </div>`);

        expect(
            inputsOf(wrapper).map((input) => [
                input.getAttribute('aria-invalid'),
                input.getAttribute('aria-readonly')
            ])
        ).toEqual([
            ['true', 'true'],
            [null, 'true'],
            ['true', null],
            [null, null]
        ]);
    });
});

describe('the mixed state', () => {
    it('is a look on the server, set after mount, and stays while the prop does', async () => {
        const state = reactive({ mixed: true, v: false });
        const template =
            '<UiInputChoiceCheckbox :model-value="s.v" :indeterminate="s.mixed" label="x" @update:model-value="s.onUpdate" />';
        const onUpdate = vi.fn();
        const root = page(template, Object.assign(state, { onUpdate }));
        const { html, place, unmount } = await hydrate(root);
        const input = place.querySelector('input')!;

        expect(html).toContain('input-choice-mixed');
        expect(html).not.toContain('indeterminate');
        expect(input.indeterminate).toBe(true);

        input.click();
        await flushPromises();

        expect(onUpdate).toHaveBeenCalledExactlyOnceWith(true);
        expect([input.indeterminate, input.checked]).toEqual([true, false]);

        state.mixed = false;
        await nextTick();

        expect(input.indeterminate).toBe(false);
        unmount();
    });
});

describe('a radio group', () => {
    it('hands its looks, name and form to its members, whose own looks win', () => {
        const wrapper =
            show(`<UiInputChoiceRadioGroup label="g" size="sm" variant="tonal" status="success" animate="hover" color="primary" reverse name="n" form="f" required>
            <UiInputChoiceRadio value="a" label="a" />
            <UiInputChoiceRadio value="b" label="b" size="lg" color="secondary" status="error" />
            <UiInputChoiceCard value="c" label="c" />
        </UiInputChoiceRadioGroup>`);
        const [first, second, card] = wrapper.findAll('label').map((label) => label.classes());
        const shared = ['input-choice-tonal', 'animate-on-hover'];

        expect(first).toEqual(
            expect.arrayContaining([
                ...shared,
                'input-sm',
                'input-success',
                'use-primary',
                'input-choice-reverse'
            ])
        );
        expect(second).toEqual(
            expect.arrayContaining([...shared, 'input-lg', 'input-error', 'use-secondary'])
        );
        expect(second).not.toContain('input-sm');
        expect(card).toEqual(expect.arrayContaining([...shared, 'input-choice-card', 'input-sm']));
        expect(card).not.toContain('input-choice-reverse');
        expect(wrapper.classes()).toEqual([]);
        for (const input of wrapper.findAll('input'))
            expect(input.attributes()).toMatchObject({
                type: 'radio',
                name: 'n',
                form: 'f',
                required: ''
            });
    });

    it('is off or read-only as a whole, and so may be one member', async () => {
        const state = reactive({ v: 'a', disabled: false });
        const wrapper = show(
            `<UiInputChoiceRadioGroup v-model="s.v" label="g" :disabled="s.disabled">
                <UiInputChoiceRadio value="a" label="a" />
                <UiInputChoiceRadio value="b" label="b" readonly />
                <UiInputChoiceRadio value="c" label="c" disabled />
            </UiInputChoiceRadioGroup>`,
            state
        );
        await press(wrapper, 1);
        await press(wrapper, 2);

        expect(state.v).toBe('a');
        expect(ticksOf(wrapper)).toBe('100');

        state.disabled = true;
        await nextTick();

        expect(inputsOf(wrapper).every(({ disabled }) => disabled)).toBe(true);
    });

    it('leaves a checkbox inside it alone', async () => {
        const state = reactive({ v: 'a', box: false });
        const wrapper = show(
            `<UiInputChoiceRadioGroup v-model="s.v" label="g" name="n" size="sm">
                <UiInputChoiceRadio value="a" label="a" />
                <UiInputChoiceCard v-model="s.box" type="checkbox" label="Insure" />
            </UiInputChoiceRadioGroup>`,
            state
        );
        await press(wrapper, 1);

        expect(state).toMatchObject({ v: 'a', box: true });
        expect(wrapper.findAll('label')[1].classes()).not.toContain('input-sm');
        expect(inputsOf(wrapper)[1].hasAttribute('name')).toBe(false);
    });

    it('prefers its slot to `options`', () => {
        const wrapper = show(
            '<UiInputChoiceRadioGroup label="g" :options="s.options"><UiInputChoiceRadio value="z" label="slot" /></UiInputChoiceRadioGroup>',
            { options: optionsOf('a') }
        );

        expect(wrapper.text()).toBe('slot');
    });
});

describe('in a Field', () => {
    it('a group takes name, description, state and `required`, and gives nobody its id', () => {
        const warnings = collectWarnings();
        const wrapper = show(`<UiField id="f" label="Meal" hint="h" error="e" required>
            <UiInputChoiceRadioGroup>
                <UiInputChoiceRadio id="own" value="a" label="a" />
                <UiInputChoiceCard type="checkbox" label="Insure" />
            </UiInputChoiceRadioGroup>
        </UiField>`);
        const group = wrapper.get('[role="radiogroup"]');
        const [radio, box] = inputsOf(wrapper);

        expect(group.attributes()).toEqual({
            role: 'radiogroup',
            id: 'f',
            'aria-labelledby': 'f-label',
            'aria-describedby': 'f-hint f-error',
            'aria-errormessage': 'f-error',
            'aria-invalid': 'true'
        });
        expect([radio.id, radio.required, radio.hasAttribute('aria-invalid')]).toEqual([
            'own',
            true,
            false
        ]);
        expect(radio.closest('label')?.classList.contains('input-error')).toBe(true);
        expect([box.id, box.required]).toEqual(['', false]);
        expect(warnings).toEqual([]);
    });

    it.each(['Segmented', 'Rating'])('%s says the error on its root, by class too', (kind) => {
        const wrapper = show(
            `<UiField id="f" label="Meal" error="e" required><UiInputChoice${kind} label="own" :options="s.options" /></UiField>`,
            { options: optionsOf('a') }
        );
        const group = wrapper.get('[role="radiogroup"]');

        expect(group.classes()).toContain('input-error');
        expect(group.attributes()).toMatchObject({ id: 'f', 'aria-label': 'own' });
        expect(group.attributes('aria-labelledby')).toBeUndefined();
        expect(inputsOf(wrapper)[0].required).toBe(true);
    });

    it.each(['Checkbox', 'Switch', 'Card'])('%s takes id, state and `required`', (kind) => {
        const wrapper = show(
            `<UiField id="f" label="Terms" error="e" required><UiInputChoice${kind} /></UiField>`
        );

        expect(wrapper.get('input').attributes()).toMatchObject({
            id: 'f',
            required: '',
            'aria-invalid': 'true',
            'aria-describedby': 'f-error'
        });
    });

    it('with `multiple` leaves `required` to the star, without a warning', () => {
        const warnings = collectWarnings();
        const wrapper = show(
            '<UiField label="Many" required><UiInputChoiceSegmented multiple :options="s.options" /></UiField>',
            { options: optionsOf('a') }
        );

        expect(inputsOf(wrapper)[0].required).toBe(false);
        expect(warnings).toEqual([]);
    });

    it('with `group` asks for an answer of lone radios only', () => {
        const wrapper = show(
            `<UiField label="Many" error="e" required group>
                <UiInputChoiceRadio name="r" value="a" label="a" />
                <UiInputChoiceCheckbox label="b" />
                <UiInputChoiceRadioGroup label="g" :options="s.options" />
                <UiInputChoiceSegmented label="s" :options="s.options" />
            </UiField>`,
            { options: optionsOf('a') }
        );

        expect(inputsOf(wrapper).map(({ required }) => required)).toEqual([
            true,
            false,
            false,
            false
        ]);
        expect(
            wrapper.findAll('[role="radiogroup"]').map((group) => group.attributes('aria-invalid'))
        ).toEqual(['true', 'true']);
    });
});

describe('what a group says by itself', () => {
    it.each(['UiInputChoiceRadioGroup', 'UiInputChoiceSegmented', 'UiInputChoiceRating'])(
        '%s is read-only and wrong as a whole, not radio by radio',
        (name) => {
            const wrapper = show(
                `<${name} label="g" ${name.endsWith('Rating') ? ':max="2"' : ':options="s.options"'} readonly status="error" />`,
                { options: optionsOf('a', 'b') }
            );

            expect(wrapper.get('[role="radiogroup"]').attributes()).toMatchObject({
                'aria-readonly': 'true',
                'aria-invalid': 'true'
            });
            expect(
                inputsOf(wrapper).map((input) => [
                    input.getAttribute('aria-readonly'),
                    input.getAttribute('aria-invalid')
                ])
            ).toEqual([
                [null, null],
                [null, null]
            ]);
        }
    );

    it.each(['aria-invalid="true"', ':aria-invalid="true"'])(
        'is drawn as wrong when the app writes %s',
        (attribute) => {
            const wrapper = show(
                `<UiInputChoiceSegmented label="g" :options="s.options" ${attribute} />`,
                { options: optionsOf('a') }
            );

            expect(wrapper.classes()).toContain('input-error');
        }
    );

    it('makes up a name for radios alone: boxes without one are not sent', () => {
        const wrapper = show(
            `<div>
                <UiInputChoiceSegmented label="g" :options="s.options" />
                <UiInputChoiceSegmented label="h" :options="s.options" multiple />
            </div>`,
            { options: optionsOf('a') }
        );

        expect(inputsOf(wrapper).map((input) => input.hasAttribute('name'))).toEqual([true, false]);
    });
});

describe('a segmented control with `multiple`', () => {
    it('says error and read-only on each box, and never writes `required`', () => {
        const warnings = collectWarnings();
        const wrapper = show(
            '<UiInputChoiceSegmented label="g" :options="s.options" multiple readonly required status="error" />',
            { options: optionsOf('a') }
        );

        expect(wrapper.attributes()).toMatchObject({ role: 'group', 'aria-invalid': 'true' });
        expect(wrapper.attributes('aria-readonly')).toBeUndefined();
        expect(wrapper.get('input').attributes()).toMatchObject({
            type: 'checkbox',
            'aria-readonly': 'true',
            'aria-invalid': 'true'
        });
        expect(inputsOf(wrapper)[0].required).toBe(false);
        expect(warnings).toEqual([
            'UiInputChoiceSegmented: `required` does nothing with several values: check the list in your app, and set `status`.'
        ]);
    });
});

describe('a rating', () => {
    it('names its stars in English, or as the app says', () => {
        const wrapper = show(`<div>
            <UiInputChoiceRating label="r" :max="2" />
            <UiInputChoiceRating label="r" :max="1" :item-label="(value) => value + ' cuore'" />
        </div>`);

        expect(wrapper.findAll('label').map((label) => label.text())).toEqual([
            '1 star',
            '2 stars',
            '1 cuore'
        ]);
    });
});

describe('a form’s reset', () => {
    it('brings back value and tick, with one event per held value', async () => {
        const events: string[] = [];
        const state = reactive<Record<string, unknown>>({
            list: ['a'],
            one: 'a',
            many: ['b'],
            stars: 2,
            yes: false,
            options: optionsOf('a', 'b')
        });
        const wrapper = show(
            `<form>
                <UiInputChoiceCheckbox v-for="x in ['a', 'b']" :key="x" v-model="s.list" :value="x" label="x" />
                <UiInputChoiceRadioGroup v-model="s.one" label="g" :options="s.options" @update:model-value="s.log('one')" />
                <UiInputChoiceSegmented v-model="s.many" multiple label="g" :options="s.options" @update:model-value="s.log('many')" />
                <UiInputChoiceRating v-model="s.stars" :max="3" label="g" @update:model-value="s.log('stars')" />
                <UiInputChoiceSwitch v-model="s.yes" label="x" @update:model-value="s.log('yes')" />
                <UiInputChoiceCheckbox label="free" />
            </form>`,
            Object.assign(state, { log: (name: string) => events.push(name) })
        );
        await flushPromises();
        const first = ticksOf(wrapper);
        for (const index of [1, 3, 4, 8, 9, 10]) await press(wrapper, index);
        const changed = ticksOf(wrapper);
        events.length = 0;

        (wrapper.element as HTMLFormElement).reset();

        expect(ticksOf(wrapper)).toBe(first);

        await flushPromises();
        await new Promise((resolve) => {
            setTimeout(resolve, 1);
        });

        expect(first).toBe('10100101000');
        expect(changed).toBe('11011100111');
        expect(ticksOf(wrapper)).toBe(first);
        expect(state).toMatchObject({ list: ['a'], one: 'a', many: ['b'], stars: 2, yes: false });
        expect(events).toEqual(['one', 'many', 'stars', 'yes']);
    });

    it.each([
        ['a group that belongs to a form elsewhere', 'form="far"', optionsOf('a', 'b')],
        ['a group whose options come later', '', []]
    ])('brings back %s', async (_, attribute, options) => {
        const state = reactive({ v: 'a', options });
        const group = `<UiInputChoiceSegmented v-model="s.v" label="g" :options="s.options" ${attribute} />`;
        const wrapper = show(
            attribute
                ? `<div><form id="far"></form>${group}</div>`
                : `<div><form>${group}</form></div>`,
            state
        );
        state.options = optionsOf('a', 'b');
        await flushPromises();
        await press(wrapper, 1);

        expect(state.v).toBe('b');

        wrapper.get<HTMLFormElement>('form').element.reset();
        await flushPromises();

        expect(state.v).toBe('a');
        expect(ticksOf(wrapper)).toBe('10');
    });
});

describe('server rendering', () => {
    it('wakes up in silence, and takes over what was pressed before', async () => {
        const state = reactive({
            box: false,
            radio: 'a',
            list: [] as string[],
            seat: 'a',
            on: false,
            seg: 'a',
            shown: [] as string[],
            stars: null,
            fixed: false,
            options: optionsOf('a', 'b')
        });
        const root = page(
            `<div>
                <UiInputChoiceCheckbox v-model="s.box" label="x" />
                <UiInputChoiceRadio v-for="x in ['a', 'b']" :key="x" v-model="s.radio" name="w" :value="x" label="x" />
                <UiInputChoiceCard v-for="x in ['a', 'b']" :key="x" v-model="s.list" :value="x" label="x" note="n"><template #icon><svg /></template></UiInputChoiceCard>
                <UiInputChoiceRadioGroup v-model="s.seat" label="g" :options="s.options" />
                <UiInputChoiceSwitch v-model="s.on" label="x">slot</UiInputChoiceSwitch>
                <UiInputChoiceSegmented v-model="s.seg" label="g" :options="s.options" />
                <UiInputChoiceSegmented v-model="s.shown" multiple label="g" :options="s.options" />
                <UiInputChoiceRating v-model="s.stars" :max="2" label="g" />
                <UiInputChoiceSwitch v-model="s.fixed" label="x" readonly />
            </div>`,
            state
        );
        const place = document.createElement('div');
        place.innerHTML = await renderToString(createSSRApp(root));
        document.body.append(place);
        for (const index of [0, 2, 3, 4, 6, 7, 9, 10, 11, 13, 14])
            place.querySelectorAll('input')[index].click();
        const app = createSSRApp(root);
        app.mount(place);
        mounted.push({
            unmount: () => {
                app.unmount();
                place.remove();
            }
        });
        await flushPromises();

        expect(state).toMatchObject({
            box: true,
            radio: 'b',
            list: ['a', 'b'],
            seat: 'b',
            on: true,
            seg: 'b',
            shown: ['a', 'b'],
            stars: 2,
            fixed: false
        });
        expect(
            [...place.querySelectorAll('input')].map(({ checked }) => (checked ? 1 : 0)).join('')
        ).toBe('101110110111010');
    });
});

describe('what is not ours to repair', () => {
    it('two options with one value: the browser ticks the last', async () => {
        const wrapper = show(
            '<UiInputChoiceRadioGroup model-value="a" label="g" name="twice"><UiInputChoiceRadio value="a" label="1" /><UiInputChoiceRadio value="a" label="2" /></UiInputChoiceRadioGroup>'
        );
        await flushPromises();

        expect(ticksOf(wrapper)).toBe('01');
    });

    it('two boxes of one list pressed in the same tick: the last one wins', async () => {
        const state = reactive({ v: [] as string[] });
        const wrapper = show(
            '<div><UiInputChoiceCheckbox v-for="x in [\'a\', \'b\']" :key="x" v-model="s.v" :value="x" label="x" /></div>',
            state
        );
        for (const input of inputsOf(wrapper)) input.click();
        await flushPromises();

        expect(state.v).toEqual(['b']);
        expect(ticksOf(wrapper)).toBe('01');
    });

    it('a disabled fieldset around them', async () => {
        const state = reactive({ v: 'a', options: optionsOf('a', 'b') });
        const wrapper = show(
            '<fieldset disabled><UiInputChoiceSegmented v-model="s.v" label="g" :options="s.options" /></fieldset>',
            state
        );
        await press(wrapper, 1);

        expect(state.v).toBe('a');
        expect(ticksOf(wrapper)).toBe('10');
    });

    it('a group without `name` sends its made one', () => {
        const wrapper = show(
            '<form><UiInputChoiceRadioGroup model-value="a" label="g" :options="s.options" /></form>',
            { options: optionsOf('a', 'b') }
        );
        const [first, second] = inputsOf(wrapper);

        expect(first.name).not.toBe('');
        expect(second.name).toBe(first.name);
        expect([...new FormData(wrapper.element as HTMLFormElement)]).toEqual([[first.name, 'a']]);
    });
});

describe('misuse', () => {
    it.each<[string, string, string[]]>([
        [
            'a box without a name',
            '<UiInputChoiceCheckbox />',
            [
                'UiInputChoiceCheckbox: it has no name: give it a `label`, words in its slot or an `aria-label`.'
            ]
        ],
        ['a name by attribute', '<UiInputChoiceSwitch aria-label="x" />', []],
        ['a name by picture', '<UiInputChoiceCheckbox><img alt="x" /></UiInputChoiceCheckbox>', []],
        [
            'a group without a name',
            '<UiInputChoiceSegmented :options="[]" />',
            ['UiInputChoiceSegmented: it has no name: put it in a UiField or give it a `label`.']
        ],
        ['a group named elsewhere', '<UiInputChoiceRadioGroup aria-labelledby="x" />', []],
        [
            'a lone radio without `name`',
            '<UiInputChoiceRadio value="a" label="x" />',
            [
                'UiInputChoiceRadio: it needs a `name` outside a UiInputChoiceRadioGroup, or the arrow keys do not work.'
            ]
        ],
        [
            'a member with a value of its own',
            '<UiInputChoiceRadioGroup label="g"><UiInputChoiceRadio model-value="b" value="b" label="x" /></UiInputChoiceRadioGroup>',
            [
                'UiInputChoiceRadio: its own `modelValue` and `name` do nothing in a UiInputChoiceRadioGroup: set them there.'
            ]
        ],
        [
            'a radio without `value`',
            '<UiInputChoiceRadio name="n" label="x" />',
            ['UiInputChoiceRadio: it needs a `value`: without one a press changes nothing.']
        ],
        [
            'a radio in a group without `value`',
            '<UiInputChoiceRadioGroup label="g"><UiInputChoiceRadio label="x" /></UiInputChoiceRadioGroup>',
            ['UiInputChoiceRadio: it needs a `value`: without one a press changes nothing.']
        ],
        [
            'a card in a group without `value`',
            '<UiInputChoiceRadioGroup label="g"><UiInputChoiceCard label="x" /></UiInputChoiceRadioGroup>',
            ['UiInputChoiceCard: it needs a `value`: without one a press changes nothing.']
        ],
        [
            'a box in a group is no member and needs none',
            '<UiInputChoiceRadioGroup label="g"><UiInputChoiceCheckbox label="x" /></UiInputChoiceRadioGroup>',
            []
        ],
        [
            'a box with a list and without `value`',
            '<UiInputChoiceCheckbox :model-value="[]" label="x" />',
            ['UiInputChoiceCheckbox: it needs a `value`: without one a press changes nothing.']
        ],
        [
            'a text on a card that is a checkbox',
            '<UiInputChoiceCard model-value="a" value="a" label="x" />',
            [
                'UiInputChoiceCard: it holds yes or no, or a list: nothing is ticked. One value of many is for a radio.'
            ]
        ],
        [
            'yes or no on a radio card',
            '<UiInputChoiceCard type="radio" name="n" :model-value="true" value="a" label="x" />',
            [
                'UiInputChoiceCard: a radio holds one value, not a list and not yes or no: nothing is ticked.'
            ]
        ],
        [
            'a list on one choice',
            '<UiInputChoiceSegmented :model-value="[]" label="g" :options="[]" />',
            ['UiInputChoiceSegmented: the value is a list, and one is held: nothing is ticked.']
        ],
        [
            'one value with `multiple`',
            '<UiInputChoiceSegmented model-value="a" multiple label="g" :options="[]" />',
            [
                'UiInputChoiceSegmented: with `multiple` the value is a list, and it got a single one: nothing is ticked.'
            ]
        ],
        [
            'part of a star',
            '<UiInputChoiceRating :model-value="3.7" label="g" />',
            ['UiInputChoiceRating: no star is worth 3.7: round the value, from 0 to `max`.']
        ],
        [
            'more stars than there are',
            '<UiInputChoiceRating :model-value="6" label="g" />',
            ['UiInputChoiceRating: no star is worth 6: round the value, from 0 to `max`.']
        ],
        [
            'no star as `max`',
            '<UiInputChoiceRating :max="0" label="g" />',
            ['UiInputChoiceRating: `max` is 0, so 5 stars are drawn. Give a whole number from 1.']
        ],
        [
            'part of a star as `max`',
            '<UiInputChoiceRating :max="2.5" label="g" />',
            ['UiInputChoiceRating: `max` is 2.5, so 5 stars are drawn. Give a whole number from 1.']
        ],
        [
            '`checked` as an attribute',
            '<UiInputChoiceCheckbox checked type="radio" label="x" />',
            [
                'UiInputChoiceCheckbox: `checked` and `type` are not written: use `model-value` or `v-model`.'
            ]
        ]
    ])('%s is told once', async (_, template, expected) => {
        const warnings = collectWarnings();
        const state = reactive({ count: 1 });
        show(template.replace(/^<\w+/, '$& :data-x="s.count"'), state);
        await flushPromises();
        // Drawn again: the same words do not come twice.
        state.count = 2;
        await flushPromises();

        expect(warnings).toEqual(expected);
    });

    it('sends the right shape at the next press', async () => {
        collectWarnings();
        const state = reactive({ box: 'x', one: ['a'], many: 'a', options: optionsOf('a', 'b') });
        const wrapper = show(
            `<div>
                <UiInputChoiceCard v-model="s.box" label="x" />
                <UiInputChoiceSegmented v-model="s.one" label="g" :options="s.options" />
                <UiInputChoiceSegmented v-model="s.many" multiple label="g" :options="s.options" />
            </div>`,
            state
        );

        expect(ticksOf(wrapper)).toBe('00000');

        for (const index of [0, 1, 4]) await press(wrapper, index);

        expect(state).toMatchObject({ box: true, one: 'a', many: ['b'] });
    });

    it('does not write `checked` and `type`', () => {
        collectWarnings();
        const wrapper = show('<UiInputChoiceCheckbox checked type="radio" label="x" />');

        expect(wrapper.get('input').attributes('type')).toBe('checkbox');
        expect(ticksOf(wrapper)).toBe('0');
    });
});
