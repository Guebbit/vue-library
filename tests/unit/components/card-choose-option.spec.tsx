/**
 * `UiCardChooseOption`: what a press sends, which rows are marked, what a form's reset does, and what
 * the slots draw. That the markup equals css-ui's is `tests/contract/markup.spec.ts`; keys and focus
 * are `tests/browser/keyboard/card-choose-option.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, defineComponent, nextTick, reactive } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiCardChooseOption } from '@guebbit/vue-ui/card-choose-option';
import { expectWarning } from '../../support/unit/expect-warning';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** Three options; the last cannot be chosen. */
const OPTIONS = [
    { value: 'a', label: 'Ada', note: 'First' },
    { value: 'b', label: 'Bea' },
    { value: 'c', label: 'Cy', disabled: true }
];

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { UiCardChooseOption },
        setup: () => ({ s: state, options: OPTIONS }),
        template
    });

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

const show = (template: string, state?: object) => {
    const wrapper = mount(page(template, state), { attachTo: document.body });
    mounted.push(wrapper);
    return wrapper;
};

type Wrapper = ReturnType<typeof show>;

const buttonsOf = (wrapper: Wrapper): HTMLButtonElement[] =>
    wrapper.findAll<HTMLButtonElement>('button.list-button').map(({ element }) => element);

/**
 * The rows, as `010`. Class, `aria-pressed` and the drawing must say the same.
 *
 * @throws {Error} when they do not
 */
const marksOf = (wrapper: Wrapper): string =>
    wrapper
        .findAll('li')
        .map((row) => {
            const button = row.get('button.list-button');
            const says = [
                row.classes('active'),
                button.attributes('aria-pressed') === 'true',
                button.find('path:not([fill-rule])').exists()
            ];
            if (new Set(says).size > 1) throw new Error(`a row disagrees: ${row.html()}`);
            return says[0] ? '1' : '0';
        })
        .join('');

/** Presses a row's button as a user does, and waits for the app's answer. */
const press = async (wrapper: Wrapper, index: number): Promise<void> => {
    buttonsOf(wrapper)[index].click();
    await flushPromises();
};

/** What the card sent so far. */
const sentBy = (wrapper: Wrapper): unknown[] =>
    (wrapper.getComponent(UiCardChooseOption as Component).emitted('update:modelValue') ?? []).map(
        ([value]) => value
    );

/** The parts of the content, with the number of their elements. */
const lists = (options: unknown): string[] =>
    show('<UiCardChooseOption :options="s.options" />', { options })
        .findAll('.card-content > *')
        .map((part) => `${part.element.tagName} ${part.element.childElementCount}`);

/** The accessible names of the buttons. */
const names = (props: string): (string | null)[] =>
    buttonsOf(show(`<UiCardChooseOption ${props} :options="options" />`)).map((button) =>
        button.getAttribute('aria-label')
    );

/** A form with the card, reset by its button. */
const reset = async (wrapper: Wrapper): Promise<void> => {
    wrapper.get<HTMLButtonElement>('button[type="reset"]').element.click();
    await flushPromises();
};

const inForm = (props: string, form = ''): string =>
    `<form ${form}><UiCardChooseOption ${props} :options="options" /><button type="reset" /></form>`;

describe('one option', () => {
    it('is chosen by a press, sent once, and marked', async () => {
        const state = reactive({ value: 'a' });
        const wrapper = show('<UiCardChooseOption v-model="s.value" :options="options" />', state);

        expect(marksOf(wrapper)).toBe('100');
        expect(buttonsOf(wrapper).map((button) => button.getAttribute('aria-pressed'))).toEqual([
            'true',
            'false',
            'false'
        ]);

        await press(wrapper, 1);

        expect(marksOf(wrapper)).toBe('010');
        expect(state.value).toBe('b');
        expect(sentBy(wrapper)).toEqual(['b']);
    });

    it('stays when it is pressed again, and sends nothing', async () => {
        const wrapper = show('<UiCardChooseOption model-value="a" :options="options" />');

        await press(wrapper, 0);

        expect(marksOf(wrapper)).toBe('100');
        expect(sentBy(wrapper)).toEqual([]);
    });

    it('is kept without `v-model`; `:model-value` alone is a first value', async () => {
        for (const [start, first] of [
            ['', '000'],
            ['model-value="a"', '100']
        ]) {
            const wrapper = show(`<UiCardChooseOption ${start} :options="options" />`);

            expect(marksOf(wrapper)).toBe(first);
            await press(wrapper, 1);
            expect(marksOf(wrapper)).toBe('010');
        }
    });

    it('stays the app’s when the app refuses, and is asked for again', async () => {
        const refuse = vi.fn();
        const wrapper = show(
            '<UiCardChooseOption model-value="a" :options="options" @update:model-value="s.refuse" />',
            { refuse }
        );

        await press(wrapper, 1);
        await press(wrapper, 1);

        expect(marksOf(wrapper)).toBe('100');
        expect(refuse.mock.calls).toEqual([['b'], ['b']]);
    });

    it('keeps the type of its value', async () => {
        const numbers = [
            { value: 1, label: 'One' },
            { value: '1', label: 'Text one' }
        ];
        const wrapper = show(
            '<UiCardChooseOption v-model="s.value" :options="s.numbers" />',
            reactive({ value: 1, numbers })
        );

        expect(marksOf(wrapper)).toBe('10');
        await press(wrapper, 1);
        expect(sentBy(wrapper)).toEqual(['1']);
        expect(marksOf(wrapper)).toBe('01');
    });

    it.each(['null', "'nobody'"])('is none with %s, without a warning', (value) => {
        const warnings = collectWarnings();
        const wrapper = show(`<UiCardChooseOption :model-value="${value}" :options="options" />`);

        expect(marksOf(wrapper)).toBe('000');
        expect(warnings).toEqual([]);
    });
});

describe('several options', () => {
    it('come last in a new list, and go out again', async () => {
        const first = ['b'];
        const state = reactive({ value: first });
        const wrapper = show(
            '<UiCardChooseOption v-model="s.value" multiple :options="options" />',
            state
        );

        await press(wrapper, 0);
        expect(state.value).toEqual(['b', 'a']);
        await press(wrapper, 1);
        expect(state.value).toEqual(['a']);

        expect(marksOf(wrapper)).toBe('100');
        expect(first).toEqual(['b']);
    });

    it('two presses before the app answers: the last one wins', async () => {
        const state = reactive({ value: [] });
        const wrapper = show(
            '<UiCardChooseOption v-model="s.value" multiple :options="options" />',
            state
        );

        for (const button of buttonsOf(wrapper).slice(0, 2)) button.click();
        await flushPromises();

        expect(state.value).toEqual(['b']);
        expect(marksOf(wrapper)).toBe('010');
    });

    it('are kept without `v-model`', async () => {
        const wrapper = show('<UiCardChooseOption multiple :options="options" />');

        await press(wrapper, 0);
        await press(wrapper, 1);

        expect(marksOf(wrapper)).toBe('110');
        expect(sentBy(wrapper)).toEqual([['a'], ['a', 'b']]);
    });
});

describe('a value of the wrong shape', () => {
    it.each([
        [`:model-value="['a']"`, 'a list as value needs `multiple`', 'b'],
        ['model-value="a" multiple', 'with `multiple` the value is a list', ['b']]
    ])('%s: marks nothing, warns once, and the next press is right', async (props, words, next) => {
        const warnings = collectWarnings();
        const wrapper = show(`<UiCardChooseOption ${props} :options="options" />`);

        expect(marksOf(wrapper)).toBe('000');
        expect(warnings).toEqual([expect.stringContaining(words)]);

        await press(wrapper, 1);

        expect(sentBy(wrapper)).toEqual([next]);
        expect(marksOf(wrapper)).toBe('010');
    });
});

describe('what cannot be chosen', () => {
    it('is off for mouse and keys, and says so', async () => {
        const wrapper = show('<UiCardChooseOption model-value="a" :options="options" />');
        const row = wrapper.findAll('li')[2];

        expect(row.classes()).toEqual(['disabled']);
        expect(row.attributes('aria-disabled')).toBe('true');
        expect(buttonsOf(wrapper)[2].disabled).toBe(true);

        await press(wrapper, 2);
        expect(sentBy(wrapper)).toEqual([]);
    });

    it('keeps its mark while it is held', async () => {
        const one = show('<UiCardChooseOption model-value="c" :options="options" />');
        const several = show(
            `<UiCardChooseOption :model-value="['c']" multiple :options="options" />`
        );

        expect(one.findAll('li')[2].classes()).toEqual(['active', 'disabled']);

        await press(several, 2);
        expect(marksOf(several)).toBe('001');
        await press(several, 0);
        expect(sentBy(several)).toEqual([['c', 'a']]);
        await press(one, 0);
        expect(marksOf(one)).toBe('100');
    });

    it('is every option of a card that is off', async () => {
        const wrapper = show('<UiCardChooseOption disabled :options="options" />');

        expect(wrapper.get('.card-choose-option').classes()).toContain('disabled');
        expect(wrapper.findAll('li.disabled')).toHaveLength(3);
        await press(wrapper, 0);
        expect(sentBy(wrapper)).toEqual([]);
    });
});

describe('the options', () => {
    it('may change: the value stays, and so does the focus on its row', async () => {
        const state = reactive({ options: OPTIONS });
        const wrapper = show('<UiCardChooseOption model-value="b" :options="s.options" />', state);
        const focused = buttonsOf(wrapper)[1];
        focused.focus();

        state.options = [{ value: 'z', label: 'Zoe' }, ...OPTIONS];
        await nextTick();

        expect(marksOf(wrapper)).toBe('0010');
        expect(document.activeElement).toBe(focused);

        state.options = [OPTIONS[1]];
        await nextTick();

        expect(marksOf(wrapper)).toBe('1');
        expect(document.activeElement).toBe(focused);
    });

    it('with one value are both marked', () => {
        const twins = [
            { value: 'a', label: 'One' },
            { value: 'a', label: 'Other' }
        ];

        expect(
            marksOf(show('<UiCardChooseOption model-value="a" :options="s.twins" />', { twins }))
        ).toBe('11');
    });

    it('may be none, still loading, or in groups', () => {
        expect(lists([])).toEqual([]);
        expect(lists([null, OPTIONS[0]])).toEqual(['UL 1']);
        expect(
            lists([
                { label: 'Full', options: OPTIONS },
                { label: 'Empty', options: [] },
                { label: 'Loading', options: null }
            ])
        ).toEqual(['DIV 0', 'UL 3', 'DIV 0', 'DIV 0']);
    });

    it('that are not there yet do not throw', () => {
        expectWarning('type check failed for prop "options"');

        expect(lists(null)).toEqual([]);
    });
});

describe('the texts', () => {
    it.each([
        ['', 'H4'],
        ['title="Who?"', 'H3 H4'],
        [':heading-level="5" title="Who?"', 'H5 H6'],
        [':heading-level="6" title="Who?"', 'H6 H6']
    ])('%s: %s', (props, tags) => {
        const wrapper = show(`<UiCardChooseOption ${props} :options="options.slice(0, 1)" />`);

        expect(
            wrapper
                .findAll('h1, h2, h3, h4, h5, h6')
                .map(({ element }) => element.tagName)
                .join(' ')
        ).toBe(tags);
    });

    it('name each button after its option, or as the app says', () => {
        expect(names('')).toEqual(['Choose Ada', 'Choose Bea', 'Choose Cy']);
        expect(names(':item-label="({ label }) => `Scegli ${label}`"')[0]).toBe('Scegli Ada');
    });

    it('draw no second line without a note', () => {
        const wrapper = show('<UiCardChooseOption :options="options" />');

        expect(wrapper.findAll('li').map((row) => row.find('p').exists())).toEqual([
            true,
            false,
            false
        ]);
    });
});

describe('the slots', () => {
    it('know the option and whether it is chosen, and win over the prop', () => {
        const wrapper = show(`
            <UiCardChooseOption model-value="a" title="Prop" subtitle="Prop" :options="options">
                <template #title>Title</template>
                <template #subtitle>Subtitle</template>
                <template #label="{ option, selected }">{{ option.value }} {{ selected }}</template>
                <template #note="{ option }">note {{ option.value }}</template>
            </UiCardChooseOption>`);

        expect(wrapper.get('.card-title').text()).toBe('Title');
        expect(wrapper.get('.card-subtitle').text()).toBe('Subtitle');
        expect(wrapper.findAll('.item-title').map((name) => name.text())).toEqual([
            'a true',
            'b false',
            'c false'
        ]);
        expect(wrapper.findAll('.item-sub-title').map((note) => note.text())).toEqual([
            'note a',
            'note b',
            'note c'
        ]);
    });

    it('that draw nothing for an option fall back', () => {
        const wrapper = show(`
            <UiCardChooseOption model-value="a" :options="options">
                <template #label="{ option }"><b v-if="option.value === 'b'">B</b></template>
                <template #note="{ option }"><b v-if="option.value === 'b'">B</b></template>
                <template #icon="{ option }"><svg v-if="option.value === 'b'" /></template>
                <template #mark="{ option }"><i v-if="option.value === 'b'" /></template>
            </UiCardChooseOption>`);

        expect(wrapper.findAll('.item-title').map((name) => name.text())).toEqual([
            'Ada',
            'B',
            'Cy'
        ]);
        expect(wrapper.findAll('li').map((row) => row.find('.item-sub-title').exists())).toEqual([
            true,
            true,
            false
        ]);
        expect(wrapper.findAll('li').map((row) => row.find('.list-icon').exists())).toEqual([
            false,
            true,
            false
        ]);
        expect(
            buttonsOf(wrapper).map(({ firstElementChild }) => firstElementChild?.tagName)
        ).toEqual(['svg', 'I', 'svg']);
    });

    it('give css-ui’s class to a drawing, once', () => {
        const wrapper = show(`
            <UiCardChooseOption :options="options.slice(0, 1)">
                <template #icon><svg class="button-icon mine" /></template>
                <template #mark><img src="/x.svg" alt="" /></template>
            </UiCardChooseOption>`);

        expect(wrapper.get('.list-icon svg').attributes('class')).toBe('button-icon mine');
        expect(wrapper.get('.list-button img').attributes('class')).toBe('button-icon');
    });
});

describe('a form’s reset', () => {
    it('brings the first value back and sends it, once', async () => {
        const state = reactive({ value: 'a' });
        const wrapper = show(inForm('v-model="s.value"'), state);

        await reset(wrapper);
        expect(sentBy(wrapper)).toEqual([]);

        await press(wrapper, 1);
        await reset(wrapper);

        expect(state.value).toBe('a');
        expect(sentBy(wrapper)).toEqual(['b', 'a']);
        expect(marksOf(wrapper)).toBe('100');
    });

    it('brings a list back', async () => {
        const state = reactive({ value: ['a', 'b'] });
        const wrapper = show(inForm('v-model="s.value" multiple'), state);

        await press(wrapper, 0);
        await reset(wrapper);

        expect(state.value).toEqual(['a', 'b']);
    });

    it.each([
        ['', null],
        ['multiple', []]
    ])('without a first value sends none (%s)', async (props, none) => {
        const wrapper = show(inForm(props));

        await press(wrapper, 0);
        await reset(wrapper);

        expect(sentBy(wrapper).at(-1)).toEqual(none);
        expect(marksOf(wrapper)).toBe('000');
    });

    it('is stopped by `@reset.prevent`', async () => {
        const wrapper = show(inForm('', '@reset.prevent'));

        await press(wrapper, 0);
        await reset(wrapper);

        expect(marksOf(wrapper)).toBe('100');
    });
});

it('takes attributes and variables on its root', () => {
    const wrapper = show(
        `<UiCardChooseOption id="x" class="mine" :vars="{ 'icon-size': '30px' }" :options="options" />`
    );
    const root = wrapper.get<HTMLElement>('#x');

    expect(root.classes()).toEqual(['card-choose-option', 'mine']);
    expect(root.element.style.getPropertyValue('--card-choose-option-icon-size')).toBe('30px');
});

it('wakes up in silence, and the server writes no empty class', async () => {
    const { html, place, unmount } = await hydrate(() => (
        <UiCardChooseOption
            title="Who?"
            modelValue="a"
            options={[
                { label: 'Here', options: OPTIONS },
                { label: 'There', options: [{ value: 'z', label: 'Zoe' }] }
            ]}
        />
    ));

    expect(html).not.toContain('class=""');
    expect(html).toContain('aria-pressed="false"');
    place.querySelectorAll<HTMLButtonElement>('button')[1].click();
    await nextTick();
    expect(place.querySelector('li.active h4')?.textContent).toBe('Bea');
    unmount();
});
