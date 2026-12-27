/**
 * The four input selects: what `v-model` sends, what a refused change does, what a reset brings
 * back, how the list opens and closes, and each warning. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; keys, focus and the three engines are
 * `tests/browser/keyboard/input-select.spec.ts`.
 */
import { readFileSync } from 'node:fs';
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, nextTick, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiField } from '@guebbit/vue-ui/field';
import * as selects from '@guebbit/vue-ui/input-select';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { ...selects, UiField },
        setup: () => ({ s: state }),
        template
    });

/** What is mounted now, taken away after each test: a list listens on the document. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Mounts a page in the document: names, labels and focus work only there. */
const show = (template: string, state?: object) => {
    const wrapper = mount(page(template, state), { attachTo: document.body });
    mounted.push(wrapper);
    return wrapper;
};

type Wrapper = ReturnType<typeof show>;

/** The native select. */
const selectOf = (wrapper: Wrapper): HTMLSelectElement =>
    wrapper.find<HTMLSelectElement>('select').element;

/** Chooses an entry as a user does, and waits for the app's answer. */
const choose = async (wrapper: Wrapper, index: number): Promise<void> => {
    const select = selectOf(wrapper);
    select.selectedIndex = index;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    await flushPromises();
};

/** The checkboxes and radios. */
const ticksOf = (wrapper: Wrapper): HTMLInputElement[] =>
    wrapper
        .findAll<HTMLInputElement>('input[type="checkbox"], input[type="radio"]')
        .map(({ element }) => element);

/** Which are ticked, as `010`. */
const ticked = (wrapper: Wrapper): string =>
    ticksOf(wrapper)
        .map(({ checked }) => (checked ? '1' : '0'))
        .join('');

const press = async (wrapper: Wrapper, index: number): Promise<void> => {
    ticksOf(wrapper)[index].click();
    await flushPromises();
};

/** Options with these values. */
const optionsOf = (...values: (string | number)[]) =>
    values.map((value) => ({ value, label: `o${value}` }));

/** Presses a key on an element. */
const key = async (
    element: Element,
    name: string,
    settings: KeyboardEventInit = {}
): Promise<KeyboardEvent> => {
    const event = new KeyboardEvent('keydown', {
        key: name,
        bubbles: true,
        cancelable: true,
        composed: true,
        ...settings
    });
    // Vue leaves out a listener that is as old as the event, to the millisecond.
    await new Promise((resolve) => {
        setTimeout(resolve, 2);
    });
    element.dispatchEvent(event);
    await flushPromises();
    return event;
};

/** Resets the form of the page, and waits until everything has settled. */
const reset = async (wrapper: Wrapper): Promise<void> => {
    wrapper.find<HTMLFormElement>('form').element.reset();
    await new Promise((resolve) => {
        setTimeout(resolve, 5);
    });
    await flushPromises();
};

describe('UiInputSelect', () => {
    const SELECT = '<UiInputSelect v-model="s.v" label="x" :options="s.o" />';

    it('writes a value only where the text is not the same', () => {
        const wrapper = show('<UiInputSelect model-value="Equal" label="x" :options="s.o" />', {
            o: [
                { value: 'Equal', label: 'Equal' },
                { value: 'two  spaces', label: 'two  spaces' },
                { value: ' edge', label: ' edge' },
                { value: 1, label: '1' },
                { value: 2, label: 'two' }
            ]
        });

        expect(wrapper.findAll('option').map((option) => option.attributes('value'))).toEqual([
            undefined,
            'two  spaces',
            ' edge',
            undefined,
            '2'
        ]);
    });

    it('writes each value of a rich one, whose text holds the note', () => {
        const wrapper = show('<UiInputSelect model-value="a" label="x" :options="s.o" />', {
            o: [
                { value: 'a', label: 'a', note: 'n' },
                { value: 'b', label: 'b' }
            ]
        });

        expect(wrapper.find('selectedcontent').exists()).toBe(true);
        expect(wrapper.findAll('option').map((option) => option.attributes('value'))).toEqual([
            'a',
            'b'
        ]);
        expect(wrapper.find('option').text()).toBe('a n');
    });

    it('sends the value with its type, found by its place', async () => {
        const state = reactive({ v: '1', o: optionsOf('1', 1, 2) });
        const wrapper = show(SELECT, state);

        expect(selectOf(wrapper).selectedIndex).toBe(0);

        await choose(wrapper, 1);

        expect(state.v).toBe(1);
        expect(selectOf(wrapper).selectedIndex).toBe(1);
    });

    it('shows the first entry that can be chosen, and sends nothing by itself', async () => {
        const send = vi.fn();
        const wrapper = show(
            '<UiInputSelect label="x" :options="s.o" @update:model-value="s.f" />',
            {
                f: send,
                o: [{ value: 'a', label: 'a', disabled: true }, ...optionsOf('b')]
            }
        );
        collectWarnings();
        await flushPromises();

        expect(selectOf(wrapper).selectedIndex).toBe(1);
        expect(send).not.toHaveBeenCalled();
    });

    it('goes back when the app refuses', async () => {
        const wrapper = show(
            '<UiInputSelect :model-value="s.v" label="x" :options="s.o" @update:model-value="() => {}" />',
            { v: 'a', o: optionsOf('a', 'b') }
        );
        await choose(wrapper, 1);

        expect(selectOf(wrapper).selectedIndex).toBe(0);
    });

    it('keeps a value without an option, and shows it when the option comes', async () => {
        const warnings = collectWarnings();
        const state = reactive({ v: 'c', o: optionsOf('a', 'b') });
        const wrapper = show(SELECT, state);

        expect(selectOf(wrapper).selectedIndex).toBe(-1);

        state.o = optionsOf('a', 'b', 'c');
        await flushPromises();

        expect(selectOf(wrapper).selectedIndex).toBe(2);
        expect(state.v).toBe('c');
        expect(warnings).toEqual([]);
    });

    it('sends `null` for the empty entry of `placeholder`', async () => {
        const state = reactive<{ v: string | null; o: object }>({ v: 'b', o: optionsOf('a', 'b') });
        const wrapper = show(
            '<UiInputSelect v-model="s.v" label="x" placeholder="None" :options="s.o" />',
            state
        );

        expect(selectOf(wrapper).selectedIndex).toBe(2);

        await choose(wrapper, 0);

        expect(state.v).toBeNull();
        expect(selectOf(wrapper).selectedIndex).toBe(0);
    });

    it.each(['readonly', 'loading'])('%s leaves only the held entry to choose', (state) => {
        const wrapper = show(
            `<UiInputSelect model-value="b" label="x" placeholder="None" :options="s.o" ${state} />`,
            { o: optionsOf('a', 'b') }
        );

        expect(
            wrapper.findAll<HTMLOptionElement>('option').map(({ element }) => element.disabled)
        ).toEqual([true, true, false]);
        expect(selectOf(wrapper).disabled).toBe(false);
        expect(wrapper.find('select').attributes('aria-readonly')).toBe(
            state === 'readonly' ? 'true' : undefined
        );
        expect(wrapper.find('.input-select').attributes('aria-busy')).toBe(
            state === 'loading' ? 'true' : undefined
        );
    });

    it('warns when nothing is chosen and nothing says so', () => {
        const warnings = collectWarnings();
        show('<UiInputSelect :model-value="null" label="x" :options="s.o" />', {
            o: optionsOf('a')
        });

        expect(warnings).toEqual([
            'UiInputSelect: nothing is chosen, and no entry says so: give a `placeholder`.'
        ]);
    });
});

describe('UiInputSelect with many options', () => {
    it.each([
        ['', false],
        ['readonly', false],
        ['', true],
        ['readonly', true]
    ])('looks at each a fixed number of times, however many: %s, notes %s', (extra, hasNotes) => {
        const looksFor = (count: number): number => {
            let looks = 0;
            const options = Array.from({ length: count }, (_, value) => ({
                get value() {
                    looks += 1;
                    return value;
                },
                get note() {
                    looks += 1;
                    return hasNotes ? 'n' : undefined;
                },
                label: `o${value}`
            }));
            show(`<UiInputSelect label="x" :model-value="7" ${extra} :options="s" />`, options);
            return looks;
        };

        // Ten times the options, ten times the looks. It was a hundred.
        expect(looksFor(1000) / looksFor(100)).toBeLessThan(12);
    });
});

describe('a missing name', () => {
    it.each([
        ['UiInputSelect', '<UiInputSelect :options="[]" />'],
        ['UiInputSelectList', '<UiInputSelectList :options="[]" />'],
        ['UiInputSelectTags', '<UiInputSelectTags />'],
        ['UiInputSelectChips', '<UiInputSelectChips :options="[]" />']
    ])('of %s warns', (name, template) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual([
            `${name}: it has no name: put it in a UiField or give it a \`label\`.`
        ]);
    });

    // One page each: two apps on one page give the same ids.
    it.each([
        '<label>City <UiInputSelect :options="[]" /></label>',
        '<UiField label="City"><UiInputSelect :options="[]" /></UiField>',
        '<UiField label="City"><UiInputSelectList :options="[]" /></UiField>',
        '<UiField label="City"><UiInputSelectTags /></UiField>',
        '<UiField label="City"><UiInputSelectChips :options="[]" /></UiField>'
    ])('%s has one', (template) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual([]);
    });
});

describe('UiInputSelectList', () => {
    const LIST = '<UiInputSelectList v-model="s.v" label="x" :options="s.o" multiple />';

    it('several: a new list, the newest last', async () => {
        const first = ['b'];
        const state = reactive({ v: first, o: optionsOf('a', 'b', 'c') });
        const wrapper = show(LIST, state);
        await press(wrapper, 0);

        expect(state.v).toEqual(['b', 'a']);
        expect(first).toEqual(['b']);
        expect(ticked(wrapper)).toBe('110');
    });

    it('one: the value with its type, on radios with a name', async () => {
        const state = reactive({ v: null as number | null, o: optionsOf(1, 2) });
        const wrapper = show('<UiInputSelectList v-model="s.v" label="x" :options="s.o" />', state);
        await press(wrapper, 1);

        expect(state.v).toBe(2);
        expect(ticksOf(wrapper)[0].name).not.toBe('');
        expect(ticksOf(wrapper)[0].name).toBe(ticksOf(wrapper)[1].name);
    });

    it('goes back when the app refuses', async () => {
        const wrapper = show(
            '<UiInputSelectList :model-value="[\'a\']" label="x" :options="s.o" multiple @update:model-value="() => {}" />',
            { o: optionsOf('a', 'b') }
        );
        await press(wrapper, 1);

        expect(ticked(wrapper)).toBe('10');
    });

    it('the toggle is described by the tags of what is chosen, then by the Field', async () => {
        const state = reactive({ v: ['c', 'a'], o: optionsOf('a', 'b', 'c') });
        const wrapper = show(
            '<UiField label="City" hint="Help"><UiInputSelectList v-model="s.v" :options="s.o" multiple /></UiField>',
            state
        );
        const describing = () =>
            (wrapper.find('summary').attributes('aria-describedby') ?? '')
                .split(' ')
                .map((id) => document.querySelector(`[id="${id}"]`)?.textContent);

        expect(describing()).toEqual(['oa', 'oc', 'Help']);
        expect(wrapper.findAll('.input-select-tag[id]')).toHaveLength(2);

        state.v = [];
        await nextTick();

        expect(describing()).toEqual(['Help']);
        expect(wrapper.find('.input-select-list').attributes('aria-labelledby')).toBe(
            wrapper.find('summary').attributes('aria-labelledby')?.split(' ', 1)[0]
        );
    });

    it('css-ui ties 24 tags to their rows: the number the next test holds', () => {
        const css = readFileSync(
            'node_modules/@guebbit/css-ui/dist/atoms/input-select.css',
            'utf8'
        );
        const places = [...css.matchAll(/:nth-(?:child|of-type)\((\d+)/g)].map(([, place]) =>
            Number(place)
        );

        expect(Math.max(...places)).toBe(24);
    });

    it.each([
        [24, true, 24, 'chosen'],
        [25, false, 2, '2 chosen']
    ])('of %i options: paired %s', (count, isPaired, tags, words) => {
        const wrapper = show(
            '<UiInputSelectList :model-value="[1, 3]" label="x" :options="s.o" multiple compact />',
            { o: optionsOf(...Array.from({ length: count }, (_, index) => index)) }
        );

        expect(wrapper.find('.input-select-paired').exists()).toBe(isPaired);
        expect(wrapper.findAll('.input-select-tag')).toHaveLength(tags);
        expect(wrapper.find('summary > span:last-child').text()).toBe(words);
        // css-ui's class would write a number of its own.
        expect(wrapper.find('.input-select-count').exists()).toBe(isPaired);
    });

    it('a value of the wrong shape ticks nothing and warns; the next press sends the right one', async () => {
        const warnings = collectWarnings();
        const state = reactive<{ v: unknown; o: object }>({ v: 'a', o: optionsOf('a', 'b') });
        const wrapper = show(LIST, state);

        expect(ticked(wrapper)).toBe('00');
        expect(warnings).toEqual([
            'UiInputSelectList: with `multiple` the value is a list, and it got a single one: nothing is ticked.'
        ]);

        await press(wrapper, 1);

        expect(state.v).toEqual(['b']);
    });

    it('warns about words that do nothing', () => {
        const warnings = collectWarnings();
        show('<UiInputSelectList label="x" :options="[]" removable />');
        show('<UiInputSelectList label="x" :options="[]" multiple required />');

        expect(warnings).toEqual([
            'UiInputSelectList: `removable` does nothing without `multiple`.',
            'UiInputSelectList: `required` does nothing with several values: check the list in your app, and set `status`.'
        ]);
    });

    it('filters by label and note, whatever case and accents, and leaves the value alone', async () => {
        const heard: string[] = [];
        const state = reactive({
            v: ['b'],
            isOpen: true,
            hear: (text: string) => heard.push(text),
            o: [
                { label: 'One', options: [{ value: 'z', label: 'Zürich', note: 'on a lake' }] },
                { label: 'Two', options: [{ value: 'b', label: 'Bergen', note: 'the Märkt' }] }
            ]
        });
        const wrapper = show(
            '<UiInputSelectList v-model="s.v" v-model:open="s.isOpen" label="x" :options="s.o" multiple filterable @filter="s.hear" />',
            state
        );
        const shown = () =>
            wrapper
                .findAll('.input-select-group, .input-select-option')
                .filter((row) => row.attributes('hidden') === undefined)
                .map((row) => row.text());
        const filter = wrapper.find('.input-select-filter');
        await filter.setValue(' ZUR ');

        expect(shown()).toEqual(['One', 'Zürich on a lake']);

        await filter.setValue('markt');

        expect(shown()).toEqual(['Two', 'Bergen the Märkt']);
        expect(state.v).toEqual(['b']);

        state.isOpen = false;
        await flushPromises();

        expect(heard).toEqual([' ZUR ', 'markt', '']);
        expect(shown()).toHaveLength(4);
    });

    it('stays closed while disabled, and opens when it is not', async () => {
        const state = reactive({ off: true });
        const wrapper = show(
            '<UiInputSelectList label="x" :options="[]" open :disabled="s.off" />',
            state
        );
        const details = wrapper.find<HTMLDetailsElement>('details').element;

        expect(details.open).toBe(false);
        expect(wrapper.find('summary').attributes('tabindex')).toBe('-1');

        state.off = false;
        await flushPromises();

        expect(details.open).toBe(true);
    });

    it('listens on the document only while it is open', async () => {
        const added = vi.spyOn(document, 'addEventListener');
        const removed = vi.spyOn(document, 'removeEventListener');
        const count = (spy: typeof added): number =>
            spy.mock.calls.filter(([type]) => type === 'click' || type === 'keydown').length;
        const state = reactive({ isOpen: false });
        const wrapper = show(
            '<UiInputSelectList v-model:open="s.isOpen" label="x" :options="[]" />',
            state
        );

        expect(count(added)).toBe(0);

        state.isOpen = true;
        await flushPromises();

        expect(count(added)).toBe(2);

        removed.mockClear();
        document.body.click();
        await flushPromises();

        expect(state.isOpen).toBe(false);
        expect(count(removed)).toBe(2);

        state.isOpen = true;
        await flushPromises();
        removed.mockClear();
        wrapper.unmount();

        expect(count(removed)).toBe(2);
    });

    it.each(['Escape', 'Enter'])(
        '%s on a row closes it, is used up, and gives the focus back',
        async (name) => {
            const state = reactive({ isOpen: true, o: optionsOf('a') });
            const wrapper = show(
                '<UiInputSelectList v-model:open="s.isOpen" label="x" :options="s.o" multiple />',
                state
            );
            const event = await key(ticksOf(wrapper)[0], name);

            expect(event.defaultPrevented).toBe(true);
            expect(state.isOpen).toBe(false);
            expect(wrapper.find<HTMLDetailsElement>('details').element.open).toBe(false);
            expect(document.activeElement).toBe(wrapper.find('summary').element);
        }
    );

    it('Esc that somebody has used already does not close it', async () => {
        const state = reactive({ isOpen: true, o: optionsOf('a') });
        const wrapper = show(
            `<UiInputSelectList v-model:open="s.isOpen" label="x" :options="s.o">
                <template #icon><i @keydown.esc.prevent /></template>
            </UiInputSelectList>`,
            state
        );
        await key(wrapper.find('i').element, 'Escape');

        expect(state.isOpen).toBe(true);

        await key(ticksOf(wrapper)[0], 'Escape');

        expect(state.isOpen).toBe(false);
    });

    it('Esc closes two that are open, and each stops listening', async () => {
        const removed = vi.spyOn(document, 'removeEventListener');
        const state = reactive({ one: true, two: true, o: optionsOf('a') });
        const wrapper = show(
            `<div>
                <UiInputSelectList v-model:open="s.one" label="x" :options="s.o" />
                <UiInputSelectList v-model:open="s.two" label="y" :options="s.o" />
            </div>`,
            state
        );
        removed.mockClear();
        await key(ticksOf(wrapper)[1], 'Escape');

        expect(state).toMatchObject({ one: false, two: false });
        expect(removed.mock.calls.filter(([type]) => type === 'keydown')).toHaveLength(2);
        // The one that had the focus keeps it, on its toggle.
        expect(document.activeElement).toBe(wrapper.findAll('summary')[1].element);
    });

    it('Esc outside closes it, and is left for others', async () => {
        const state = reactive({ isOpen: true });
        show('<UiInputSelectList v-model:open="s.isOpen" label="x" :options="[]" />', state);
        const event = await key(document.body, 'Escape');

        expect(event.defaultPrevented).toBe(false);
        expect(state.isOpen).toBe(false);
    });

    it('an error of the Field gives the box its class, and each checkbox its state', () => {
        const wrapper = show(
            '<UiField label="City" error="Wrong"><UiInputSelectList :options="s.o" multiple /></UiField>',
            { o: optionsOf('a') }
        );

        expect(wrapper.find('.input-select').classes()).toContain('input-error');
        expect(wrapper.find('.input-select-list').attributes('aria-invalid')).toBe('true');
        expect(ticksOf(wrapper)[0].getAttribute('aria-invalid')).toBe('true');
    });

    it('in a Field its radios ask for an answer, and its checkboxes do not', () => {
        const wrapper = show(
            '<UiField label="City" required><UiInputSelectList :options="s.o" :multiple="s.many" /></UiField>',
            { o: optionsOf('a'), many: false }
        );
        const several = show(
            '<UiField label="City" required><UiInputSelectList :options="s.o" multiple /></UiField>',
            { o: optionsOf('a') }
        );

        expect(ticksOf(wrapper)[0].required).toBe(true);
        expect(ticksOf(several)[0].required).toBe(false);
    });

    it('draws a cross only where it can do something', () => {
        const wrapper = show(
            '<UiInputSelectList :model-value="[\'a\', \'b\']" label="x" :options="s.o" multiple removable />',
            { o: [{ value: 'a', label: 'a', disabled: true }, ...optionsOf('b')] }
        );
        const crosses = wrapper.findAll('.input-select-remove');

        expect(crosses).toHaveLength(1);
        expect(crosses[0].attributes('for')).toBe(ticksOf(wrapper)[1].id);
    });

    it('a slot that draws nothing leaves the label', () => {
        const wrapper = show(
            '<UiInputSelectList :model-value="[\'a\']" label="x" :options="s.o" multiple><template #tag="{ option }"><b v-if="option.value === \'b\'">B!</b></template></UiInputSelectList>',
            { o: optionsOf('a', 'b') }
        );

        expect(wrapper.findAll('.input-select-tag').map((tag) => tag.text())).toEqual(['oa', 'B!']);
    });

    it('popover: the button points at the list, whose own id wins', () => {
        const wrapper = show(
            '<UiInputSelectList id="mine" label="x" :options="[]" popover multiple />'
        );

        expect(wrapper.find('button').attributes('popovertarget')).toBe('mine');
        expect(wrapper.find('.input-select-list').attributes()).toMatchObject({
            id: 'mine',
            popover: '',
            role: 'group'
        });
    });
});

/** Writes a text and presses Enter. */
const add = async (
    wrapper: Wrapper,
    text: string,
    settings?: KeyboardEventInit
): Promise<KeyboardEvent> => {
    const box = wrapper.find<HTMLInputElement>('input[type="text"]').element;
    box.value = text;
    return key(box, 'Enter', settings);
};

/** What a form with two tags sends. */
const sentTags = (extra: string): FormDataEntryValue[] => {
    const wrapper = show(
        `<form><UiInputSelectTags :model-value="['a', 'b']" label="x" name="t" ${extra} /></form>`
    );
    return new FormData(wrapper.find<HTMLFormElement>('form').element).getAll('t');
};

describe('UiInputSelectTags', () => {
    const TAGS = '<UiInputSelectTags v-model="s.v" label="x" name="t" :fixed="s.fixed" />';

    it('adds the trimmed text in a new list, and leaves an empty or present one', async () => {
        const first = ['a'];
        const state = reactive({ v: first, fixed: undefined });
        const wrapper = show(TAGS, state);
        const box = wrapper.find<HTMLInputElement>('input[type="text"]').element;
        const event = await add(wrapper, '  b ');

        expect(event.defaultPrevented).toBe(true);
        expect(state.v).toEqual(['a', 'b']);
        expect(first).toEqual(['a']);
        expect(box.value).toBe('');

        await add(wrapper, 'a');

        expect(box.value).toBe('a');

        await add(wrapper, '   ');

        expect(state.v).toEqual(['a', 'b']);
    });

    it.each([
        ['isComposing', { isComposing: true }],
        ['the code of Safari', { keyCode: 229 }]
    ])('leaves an Enter alone that ends a composed text: %s', async (_, settings) => {
        const state = reactive({ v: [] as string[], fixed: undefined });
        const wrapper = show(TAGS, state);
        const event = await add(wrapper, 'か', settings);

        expect(event.defaultPrevented).toBe(false);
        expect(state.v).toEqual([]);
    });

    it('Backspace takes the last one, not while held, not a fixed one', async () => {
        const state = reactive({ v: ['pin', 'a', 'b'], fixed: ['pin'] });
        const wrapper = show(TAGS, state);
        const box = wrapper.find('input[type="text"]').element;
        await key(box, 'Backspace', { repeat: true });

        expect(state.v).toEqual(['pin', 'a', 'b']);

        await key(box, 'Backspace');
        await key(box, 'Backspace');
        await key(box, 'Backspace');

        expect(state.v).toEqual(['pin']);
        expect(wrapper.find('button').exists()).toBe(false);
    });

    it('keeps the text until the list holds the tag: refused, it stays and can be sent again', async () => {
        const sent: string[][] = [];
        const state = reactive({ v: ['a', 'b'], take: (next: string[]) => sent.push(next) });
        const wrapper = show(
            '<UiInputSelectTags :model-value="s.v" label="x" @update:model-value="s.take" />',
            state
        );
        const box = wrapper.find<HTMLInputElement>('input[type="text"]').element;
        await add(wrapper, 'c');

        expect(box.value).toBe('c');

        await add(wrapper, 'c', { repeat: true });

        expect(sent).toEqual([['a', 'b', 'c']]);

        await add(wrapper, 'c');

        expect(sent).toHaveLength(2);
    });

    /** An app that hears the event and answers when it likes. */
    const LATER =
        '<UiInputSelectTags :model-value="s.v" label="x" @update:model-value="() => {}" />';

    it('keeps the text until the list holds the tag: the app answers later', async () => {
        const state = reactive({ v: ['a'] });
        const wrapper = show(LATER, state);
        const box = wrapper.find<HTMLInputElement>('input[type="text"]').element;
        await add(wrapper, ' c ');
        state.v = ['a', 'z'];
        await nextTick();

        expect(box.value).toBe(' c ');

        state.v = ['a', 'c'];
        await nextTick();

        expect(box.value).toBe('');
    });

    it('never empties what was typed after the tag was sent', async () => {
        const state = reactive({ v: ['a'] });
        const wrapper = show(LATER, state);
        const box = wrapper.find<HTMLInputElement>('input[type="text"]').element;
        await add(wrapper, 'c');
        box.value = 'cat';
        state.v = ['a', 'c'];
        await nextTick();

        expect(box.value).toBe('cat');
    });

    it('removes each of two equal tags by its place, and moves the focus to the next cross', async () => {
        const state = reactive({ v: ['a', 'pin', 'a', 'b'], fixed: ['pin'] });
        const wrapper = show(TAGS, state);
        wrapper.findAll<HTMLButtonElement>('button')[1].element.click();
        await flushPromises();

        expect(state.v).toEqual(['a', 'pin', 'b']);
        expect(document.activeElement?.getAttribute('aria-label')).toBe('Remove b');

        wrapper.findAll<HTMLButtonElement>('button')[1].element.click();
        await flushPromises();

        expect(document.activeElement?.getAttribute('aria-label')).toBe('Remove a');
    });

    it('says on its text box that the tags are wrong', () => {
        const wrapper = show(
            '<div><UiInputSelectTags label="x" status="error" /><UiInputSelectTags label="y" status="success" /></div>'
        );

        expect(
            wrapper.findAll('input[type="text"]').map((box) => box.attributes('aria-invalid'))
        ).toEqual(['true', undefined]);
    });

    it('is required only while there is no tag', async () => {
        const state = reactive({ v: [] as string[] });
        const wrapper = show(
            '<UiField label="x" required><UiInputSelectTags v-model="s.v" /></UiField>',
            state
        );
        const box = wrapper.find<HTMLInputElement>('input[type="text"]').element;

        expect(box.required).toBe(true);

        state.v = ['a'];
        await nextTick();

        expect(box.required).toBe(false);
    });

    it('sends one hidden input for each tag, and none when disabled', () => {
        expect(sentTags('')).toEqual(['a', 'b']);
        expect(sentTags('disabled')).toEqual([]);
    });

    it('says in the name of the cross why a tag is wrong', () => {
        const wrapper = show(
            '<UiInputSelectTags :model-value="[\'a\', \'b\']" label="x" remove-label="Take away" :tag-error="s.why" />',
            { why: (tag: string) => (tag === 'b' ? 'too short' : undefined) }
        );

        expect(wrapper.findAll('button').map((cross) => cross.attributes('aria-label'))).toEqual([
            'Take away a',
            'Take away b, too short'
        ]);
        expect(wrapper.findAll('.input-select-tag-error')).toHaveLength(1);
    });
});

describe('UiInputSelectChips', () => {
    it('holds several unless told otherwise', async () => {
        const state = reactive({ v: ['b'], one: 'a', o: optionsOf('a', 'b') });
        const several = show(
            '<UiInputSelectChips v-model="s.v" label="x" :options="s.o" />',
            state
        );
        const one = show(
            '<UiInputSelectChips v-model="s.one" label="x" :options="s.o" :multiple="false" />',
            state
        );
        await press(several, 0);
        await press(one, 1);

        expect(state.v).toEqual(['b', 'a']);
        expect(state.one).toBe('b');
        expect(several.find('.input-select-chips').attributes('role')).toBe('group');
        expect(one.find('.input-select-chips').attributes('role')).toBe('radiogroup');
    });

    it('fades each chip, not the root too', () => {
        const wrapper = show('<UiInputSelectChips label="x" :options="s.o" disabled />', {
            o: optionsOf('a')
        });

        expect(wrapper.find('.input-select').classes()).not.toContain('disabled');
        expect(ticksOf(wrapper)[0].disabled).toBe(true);
    });
});

/** All four in a form, with what they hold. */
const FORM = `<form>
    <UiInputSelect v-model="s.select" label="a" placeholder="None" :options="s.o" />
    <UiInputSelectList v-model="s.list" label="b" multiple :options="s.o" />
    <UiInputSelectTags v-model="s.tags" label="c" />
    <UiInputSelectChips v-model="s.chips" label="d" :options="s.o" />
</form>`;

/** What it holds at first. */
const firstOf = () => ({
    select: 'b' as string | null,
    list: ['a'],
    tags: ['x'],
    chips: ['b'],
    o: optionsOf('a', 'b')
});

describe('a form', () => {
    it('gives each its first value back at a reset, in value and control', async () => {
        const state = reactive(firstOf());
        const wrapper = show(FORM, state);
        await choose(wrapper, 0);
        await press(wrapper, 1);
        await press(wrapper, 2);
        state.tags = [];
        await nextTick();

        expect(state).toMatchObject({ select: null, list: ['a', 'b'], chips: ['b', 'a'] });

        await reset(wrapper);

        expect(state).toMatchObject({ select: 'b', list: ['a'], tags: ['x'], chips: ['b'] });
        expect(selectOf(wrapper).selectedIndex).toBe(2);
        expect(ticked(wrapper)).toBe('1001');
        expect(wrapper.find('.input-select-tag').text()).toBe('oa');
    });

    it('empties the filter at a reset, with one last event', async () => {
        const heard: string[] = [];
        const wrapper = show(
            `<form><UiInputSelectList open label="x" :options="s.o" filterable @filter="s.hear" /></form>`,
            { o: optionsOf('a', 'b'), hear: (text: string) => heard.push(text) }
        );
        const filter = wrapper.find<HTMLInputElement>('.input-select-filter');
        await filter.setValue('ob');

        expect(wrapper.findAll('.input-select-option[hidden]')).toHaveLength(1);

        await reset(wrapper);

        expect(heard).toEqual(['ob', '']);
        expect(filter.element.value).toBe('');
        expect(wrapper.findAll('.input-select-option[hidden]')).toHaveLength(0);
        // Still open: it was the reset that emptied it, not a closing.
        expect(wrapper.find<HTMLDetailsElement>('details').element.open).toBe(true);
    });
});

describe('from a server', () => {
    it('writes what is chosen, and wakes in silence', async () => {
        const { html, unmount } = await hydrate(page(FORM, firstOf()));

        expect(html).toMatch(/<option value="b" selected[^>]*>ob</);
        expect(html).not.toMatch(/<option value="" selected/);
        expect(html.match(/ checked/g)).toHaveLength(2);
        unmount();
    });

    it('takes over a choice and a tick made before', async () => {
        const state = reactive(firstOf());
        const root = page(FORM, state);
        const place = document.createElement('div');
        place.innerHTML = await renderToString(createSSRApp(root));
        document.body.append(place);
        const select = place.querySelector('select')!;
        select.selectedIndex = 1;
        const chips = [...place.querySelectorAll<HTMLInputElement>('.input-select-chip input')];
        chips[0].checked = true;
        const app = createSSRApp(root);
        app.mount(place);
        await flushPromises();

        expect(state.select).toBe('a');
        expect(state.chips).toEqual(['b', 'a']);
        app.unmount();
        place.remove();
    });

    it('draws an open list open', async () => {
        const html = await renderToString(
            createSSRApp(page('<UiInputSelectList label="x" :options="[]" open />'))
        );

        expect(html).toContain('<details open');
    });
});
