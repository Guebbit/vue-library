/**
 * `UiDisclosure` and `UiDisclosureGroup`: that `open` and the element stay equal, what the app is
 * told, what a group gives its rows, and the warnings. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; keys and focus are `tests/browser/keyboard/disclosure.spec.ts`.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { type Component, defineComponent, reactive } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiDisclosure, UiDisclosureGroup } from '@guebbit/vue-ui/disclosure';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object): Component =>
    defineComponent({
        components: { UiDisclosure, UiDisclosureGroup },
        setup: () => ({ s: state }),
        template
    });

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

const show = (template: string, state: object = {}): VueWrapper => {
    const wrapper = mount(page(template, state), { attachTo: document.body }) as VueWrapper;
    mounted.push(wrapper);
    return wrapper;
};

/** Waits for the native `toggle`, a task of its own, and for what follows from it. */
const settle = async (): Promise<void> => {
    await flushPromises();
    await new Promise((resolve) => {
        setTimeout(resolve, 5);
    });
    await flushPromises();
};

/** The rows of a drawing. */
const rowsOf = (wrapper: VueWrapper): HTMLDetailsElement[] =>
    wrapper.findAll<HTMLDetailsElement>('details').map(({ element }) => element);

/** Which rows are open, as `010`. */
const openOf = (wrapper: VueWrapper): string =>
    rowsOf(wrapper)
        .map(({ open }) => (open ? '1' : '0'))
        .join('');

/** Presses a title row as a user does. */
const press = async (wrapper: VueWrapper, index = 0): Promise<void> => {
    wrapper.findAll<HTMLElement>('summary')[index].element.click();
    await settle();
};

describe('open', () => {
    it('goes both ways with `v-model`, and only the user’s change is sent', async () => {
        const sent = vi.fn();
        const state = reactive({ open: false, sent });
        const wrapper = show(
            '<UiDisclosure v-model:open="s.open" @update:open="s.sent" label="A">x</UiDisclosure>',
            state
        );

        await press(wrapper);
        expect([openOf(wrapper), state.open]).toEqual(['1', true]);
        expect(sent.mock.calls).toEqual([[true]]);

        state.open = false;
        await settle();
        expect(openOf(wrapper)).toBe('0');
        expect(sent).toHaveBeenCalledOnce();
    });

    it('is kept without `v-model`, and still sent', async () => {
        const sent = vi.fn();
        const wrapper = show('<UiDisclosure label="A" @toggle="s.sent">x</UiDisclosure>', { sent });
        const row = wrapper.getComponent(UiDisclosure as Component);

        await press(wrapper);
        await press(wrapper);

        expect(openOf(wrapper)).toBe('0');
        expect(row.emitted('update:open')).toEqual([[true], [false]]);
        // The native event of the app is there too.
        expect(sent).toHaveBeenCalledTimes(2);
    });

    it('without a listener is only the first value', async () => {
        const wrapper = show('<UiDisclosure label="A" open>x</UiDisclosure>');

        expect(openOf(wrapper)).toBe('1');
        await press(wrapper);
        expect(openOf(wrapper)).toBe('0');
    });

    it.each([true, false])('a change the app refuses is undone, from %s', async (open) => {
        const sent = vi.fn();
        const wrapper = show(
            '<UiDisclosure label="A" :open="s.open" @update:open="s.sent">x</UiDisclosure>',
            { open, sent }
        );

        await press(wrapper);

        expect(sent.mock.calls).toEqual([[!open]]);
        expect(rowsOf(wrapper)[0].open).toBe(open);
    });

    it('ignores the `toggle` of something inside', async () => {
        const sent = vi.fn();
        const wrapper = show(
            '<UiDisclosure label="A" open @update:open="s.sent"><i /></UiDisclosure>',
            { sent }
        );

        rowsOf(wrapper)[0].open = false;
        wrapper.get('i').element.dispatchEvent(new Event('toggle', { bubbles: true }));

        expect(sent).not.toHaveBeenCalled();
        await settle();
    });
});

it('disabled does not answer the user, but the app', async () => {
    const state = reactive({ open: false, disabled: true });
    const wrapper = show(
        '<UiDisclosure v-model:open="s.open" :disabled="s.disabled" label="A">x</UiDisclosure>',
        state
    );
    const summary = wrapper.get('summary');

    expect([summary.attributes('tabindex'), summary.attributes('aria-disabled')]).toEqual([
        '-1',
        'true'
    ]);
    await press(wrapper);
    expect([openOf(wrapper), state.open]).toEqual(['0', false]);

    state.open = true;
    await settle();
    expect(openOf(wrapper)).toBe('1');

    state.disabled = false;
    await settle();
    expect(Object.keys(summary.attributes())).toEqual(['class']);
    await press(wrapper);
    expect(state.open).toBe(false);
});

describe('a group', () => {
    const ROWS = `
        <UiDisclosure v-model:open="s.first" label="1">x</UiDisclosure>
        <UiDisclosure v-model:open="s.second" label="2">x</UiDisclosure>`;

    it('keeps one open, and tells the row that closes', async () => {
        const state = reactive({ first: true, second: false });
        const wrapper = show(`<UiDisclosureGroup>${ROWS}</UiDisclosureGroup>`, state);

        await press(wrapper, 1);

        expect(openOf(wrapper)).toBe('01');
        expect(state).toEqual({ first: false, second: true });
    });

    it('with `multiple` writes no name and lets them all open', async () => {
        const state = reactive({ first: true, second: false });
        const wrapper = show(`<UiDisclosureGroup multiple>${ROWS}</UiDisclosureGroup>`, state);

        await press(wrapper, 1);

        expect(openOf(wrapper)).toBe('11');
        expect(rowsOf(wrapper).map((row) => row.hasAttribute('name'))).toEqual([false, false]);
    });

    it('one value can stand for the group', async () => {
        const state = reactive({
            day: 1,
            set(row: number, open: boolean) {
                if (open) state.day = row;
                else if (state.day === row) state.day = 0;
            }
        });
        const wrapper = show(
            `<UiDisclosureGroup>
                <UiDisclosure v-for="n in 3" :key="n" :label="String(n)" :open="s.day === n"
                    @update:open="(open) => s.set(n, open)">x</UiDisclosure>
            </UiDisclosureGroup>`,
            state
        );

        await press(wrapper, 2);
        expect([openOf(wrapper), state.day]).toEqual(['001', 3]);
        await press(wrapper, 2);
        expect([openOf(wrapper), state.day]).toEqual(['000', 0]);
    });

    it('has a name of its own; a given one wins, and a row’s own over both', () => {
        const names = rowsOf(
            show(`
                <UiDisclosureGroup><UiDisclosure label="1" /></UiDisclosureGroup>
                <UiDisclosureGroup><UiDisclosure label="2" /></UiDisclosureGroup>
                <UiDisclosureGroup name="mine">
                    <UiDisclosure label="3" /><UiDisclosure label="4" name="other" />
                </UiDisclosureGroup>`)
        ).map(({ name }) => name);

        expect(names[0]).toBeTruthy();
        expect(names[0]).not.toBe(names[1]);
        expect(names.slice(2)).toEqual(['mine', 'other']);
    });

    it('gives its look to its rows, and a row’s own wins', () => {
        const [first, second] = rowsOf(
            show(`
                <UiDisclosureGroup variant="tonal" sign="plus" :animate="['hover', 'active']" color="primary">
                    <UiDisclosure label="1" />
                    <UiDisclosure label="2" variant="plain" sign="chevron" animate="hover" color="error" />
                </UiDisclosureGroup>`)
        ).map((row) => row.className);

        expect(first).toBe(
            'disclosure disclosure-tonal disclosure-plus animate-on-hover animate-on-active use-primary'
        );
        expect(second).toBe('disclosure disclosure-plain animate-on-hover use-error');
    });

    it('is not the group of what stands inside a row', () => {
        const [outer, inner, other] = rowsOf(
            show(`
                <UiDisclosureGroup name="outer" variant="tonal">
                    <UiDisclosure label="1">
                        <UiDisclosure label="2" />
                        <UiDisclosureGroup name="inner"><UiDisclosure label="3" /></UiDisclosureGroup>
                    </UiDisclosure>
                </UiDisclosureGroup>`)
        );

        expect(outer.name).toBe('outer');
        expect([inner.className, inner.hasAttribute('name')]).toEqual(['disclosure', false]);
        expect([other.className, other.name]).toEqual(['disclosure', 'inner']);
    });
});

describe('from the server', () => {
    it('wakes up in silence, open or closed', async () => {
        const { html, unmount } = await hydrate(() => (
            <UiDisclosureGroup>
                <UiDisclosure label="1" open>
                    x
                </UiDisclosure>
                <UiDisclosure label="2">x</UiDisclosure>
            </UiDisclosureGroup>
        ));

        expect(html.match(/ open[ >]/g)).toHaveLength(1);
        unmount();
    });

    it('keeps what the user opened before, and tells it once', async () => {
        const sent = vi.fn();
        const { place, unmount } = await hydrate({
            render: () => (
                <UiDisclosure label="1" onUpdate:open={sent} onVnodeBeforeMount={openByHand}>
                    x
                </UiDisclosure>
            )
        });
        await settle();

        expect(place.querySelector('details')?.open).toBe(true);
        expect(sent.mock.calls).toEqual([[true]]);
        unmount();
    });
});

/** The user is faster than the page's script. */
function openByHand(): void {
    const row = document.querySelector('details');
    if (row) row.open = true;
}

describe('the slots', () => {
    it('`label` wins over the prop, unless it draws nothing', () => {
        const wrapper = show(`
            <UiDisclosure label="Prop"><template #label><b>Slot</b></template></UiDisclosure>
            <UiDisclosure label="Prop"><template #label><b v-if="false">Slot</b></template></UiDisclosure>`);

        expect(wrapper.findAll('summary').map((row) => row.text())).toEqual(['Slot', 'Prop']);
    });

    it('nothing to open draws no content', () => {
        const wrapper = show(`
            <UiDisclosure label="1" />
            <UiDisclosure label="2"><i v-if="false" /></UiDisclosure>
            <UiDisclosure label="3">x</UiDisclosure>`);

        expect(rowsOf(wrapper).map((row) => row.childElementCount)).toEqual([1, 1, 2]);
    });
});

describe('warns once', () => {
    it('two rows that come later and start open', async () => {
        const warnings = collectWarnings();
        const state = reactive({ rows: 1, multiple: false });
        const wrapper = show(
            `<UiDisclosureGroup :multiple="s.multiple">
                <UiDisclosure v-for="n in s.rows" :key="n" :label="String(n)" open />
            </UiDisclosureGroup>`,
            state
        );
        await settle();
        state.rows = 2;
        await settle();

        // The second one closes the first, as a press on it does.
        expect(warnings).toEqual([]);

        state.rows = 4;
        await settle();

        expect(warnings).toEqual([expect.stringContaining('two rows start open')]);
        wrapper.unmount();
    });

    it('nothing when a group with rows open becomes one of one row', async () => {
        const warnings = collectWarnings();
        const state = reactive({ multiple: true });
        show(
            `<UiDisclosureGroup :multiple="s.multiple">
                <UiDisclosure v-for="n in 2" :key="n" :label="String(n)" open />
            </UiDisclosureGroup>`,
            state
        );
        await settle();
        state.multiple = false;
        await settle();

        expect(warnings).toEqual([]);
    });

    it('nothing when rows deeper in the group come one after the other', async () => {
        const warnings = collectWarnings();
        const state = reactive({ rows: 1, color: undefined as 'primary' | undefined });
        const Rows = defineComponent({
            components: { UiDisclosure },
            setup: () => ({ s: state }),
            template: '<UiDisclosure v-for="n in s.rows" :key="n" :label="String(n)" open />'
        });
        const wrapper = mount(
            () => (
                <UiDisclosureGroup color={state.color}>
                    <Rows />
                </UiDisclosureGroup>
            ),
            { attachTo: document.body }
        );
        await settle();
        // The group itself is not drawn again for any of these.
        for (const rows of [0, 1, 0, 1, 2, 3]) {
            state.rows = rows;
            await settle();
        }
        state.color = 'primary';
        await settle();

        expect(warnings).toEqual([]);
        wrapper.unmount();
    });

    it.each([
        ['no name', '<UiDisclosure>x</UiDisclosure>', 'has no name'],
        [
            'a slot that draws nothing',
            '<UiDisclosure><template #label><b v-if="false" /></template></UiDisclosure>',
            'has no name'
        ],
        [
            'two rows open at the start',
            '<UiDisclosureGroup><UiDisclosure label="1" open /><UiDisclosure label="2" open /></UiDisclosureGroup>',
            'two rows start open'
        ],
        [
            '`multiple` with `name`',
            '<UiDisclosureGroup multiple name="x"><UiDisclosure label="1" /></UiDisclosureGroup>',
            '`name` is not used with `multiple`'
        ]
    ])('%s', async (_, template, words) => {
        const warnings = collectWarnings();
        show(template);
        await settle();

        expect(warnings).toEqual([expect.stringContaining(words)]);
    });

    it('not about two open rows with `multiple`, or where one has another name', async () => {
        const warnings = collectWarnings();
        show(`
            <UiDisclosureGroup multiple>
                <UiDisclosure label="1" open /><UiDisclosure label="2" open />
            </UiDisclosureGroup>
            <UiDisclosureGroup>
                <UiDisclosure label="1" open /><UiDisclosure label="2" open name="other" />
            </UiDisclosureGroup>`);
        await settle();

        expect(warnings).toEqual([]);
    });
});

it('takes attributes, class and variables on the `<details>`', () => {
    const wrapper = show(
        `<UiDisclosure id="x" class="mine" style="margin: 1px" label="1" :vars="{ padding: '8px' }" />`
    );
    const row = wrapper.get<HTMLElement>('#x');

    expect(row.element.tagName).toBe('DETAILS');
    expect(row.classes()).toEqual(['disclosure', 'mine']);
    expect(row.element.style.margin).toBe('1px');
    expect(row.element.style.getPropertyValue('--disclosure-padding')).toBe('8px');
});
