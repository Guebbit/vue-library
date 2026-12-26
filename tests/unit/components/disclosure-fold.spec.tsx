/**
 * `UiDisclosureFold`: which elements become panels, that opening is wired, and the warnings. The
 * open model has its cases in `disclosure.spec.tsx`; that the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { type Component, defineComponent, reactive } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiDisclosure, UiDisclosureGroup } from '@guebbit/vue-ui/disclosure';
import { UiDisclosureFold } from '@guebbit/vue-ui/disclosure-fold';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A component of an app with one root element. */
const OnePanel = defineComponent({ template: '<section class="own">one</section>' });

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Draws an app's page, with its state as `s`. */
const show = (template: string, state: object = {}): VueWrapper => {
    const page: Component = defineComponent({
        components: { UiDisclosure, UiDisclosureGroup, UiDisclosureFold, OnePanel },
        setup: () => ({ s: state }),
        template
    });
    const wrapper = mount(page, { attachTo: document.body }) as VueWrapper;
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

const rowOf = (wrapper: VueWrapper, index = 0): HTMLDetailsElement =>
    wrapper.findAll<HTMLDetailsElement>('details')[index].element;

const press = async (wrapper: VueWrapper, index = 0): Promise<void> => {
    wrapper.findAll<HTMLElement>('summary')[index].element.click();
    await settle();
};

/** The classes of what stands directly in the content, one text per element. */
const panelsOf = (wrapper: VueWrapper): string[] =>
    wrapper.findAll('.disclosure-content > *').map((panel) => panel.classes().join(' '));

it('`v-model:open` goes both ways, and only the user’s change is sent', async () => {
    const sent = vi.fn();
    const state = reactive({ open: false, sent });
    const wrapper = show(
        '<UiDisclosureFold v-model:open="s.open" @update:open="s.sent" label="A">x</UiDisclosureFold>',
        state
    );

    await press(wrapper);
    expect([rowOf(wrapper).open, state.open]).toEqual([true, true]);

    state.open = false;
    await settle();
    expect(rowOf(wrapper).open).toBe(false);
    expect(sent.mock.calls).toEqual([[true]]);
});

describe('panels', () => {
    it('are the top elements of the slot, however they came there', async () => {
        const state = reactive({ steps: ['a', 'b'] });
        const wrapper = show(
            `<UiDisclosureFold label="A"><template #panels>
                <p v-for="step in s.steps" :key="step">{{ step }}</p>
                <div class="mine disclosure-fold-panel"><b>deep</b></div>
                <OnePanel />
                <i v-if="false" />
            </template></UiDisclosureFold>`,
            state
        );
        const PANEL = 'disclosure-fold-panel';

        expect(panelsOf(wrapper)).toEqual([PANEL, PANEL, `mine ${PANEL}`, `own ${PANEL}`]);

        state.steps.push('c');
        await flushPromises();
        expect(panelsOf(wrapper)).toHaveLength(5);
        expect(wrapper.get('b').attributes()).toEqual({});
    });

    it('win over the default slot, unless they draw nothing', () => {
        const both = show(
            '<UiDisclosureFold label="A"><template #panels><p>1</p></template><template #default><i>2</i></template></UiDisclosureFold>'
        );
        const none = show(
            '<UiDisclosureFold label="A"><template #panels><p v-if="false" /></template><template #default><i>2</i></template></UiDisclosureFold>'
        );

        expect(both.get('.disclosure-content').text()).toBe('1');
        expect(none.get('.disclosure-content').text()).toBe('2');
        // One sheet has no panels: a word in it stays a word.
        expect(panelsOf(none)).toEqual(['']);
    });

    it('and no default slot either: there is no content', () => {
        const wrapper = show(
            '<UiDisclosureFold label="A"><template #panels><p v-if="false" /></template></UiDisclosureFold>'
        );

        expect(wrapper.find('.disclosure-content').exists()).toBe(false);
    });
});

it('the slot `label` wins over the prop, unless it draws nothing', () => {
    const wrapper = show(`
        <UiDisclosureFold label="Prop"><template #label><b>Slot</b></template></UiDisclosureFold>
        <UiDisclosureFold label="Prop"><template #label><b v-if="false" /></template></UiDisclosureFold>`);

    expect(wrapper.findAll('summary').map((title) => title.text())).toEqual(['Slot', 'Prop']);
});

it('disabled does not answer the user, but the app', async () => {
    const state = reactive({ open: false, disabled: true });
    const wrapper = show(
        '<UiDisclosureFold v-model:open="s.open" :disabled="s.disabled" label="A">x</UiDisclosureFold>',
        state
    );

    await press(wrapper);
    expect([rowOf(wrapper).open, state.open]).toEqual([false, false]);
    expect(wrapper.get('summary').attributes()).toMatchObject({
        tabindex: '-1',
        'aria-disabled': 'true'
    });

    state.open = true;
    await settle();
    expect(rowOf(wrapper).open).toBe(true);

    state.disabled = false;
    await settle();
    expect(Object.keys(wrapper.get('summary').attributes())).toEqual(['class']);
});

it('a sheet in a panel says nothing to the one around it', async () => {
    const [outer, inner] = [vi.fn(), vi.fn()];
    const wrapper = show(
        `<UiDisclosureFold label="A" open @update:open="s.outer"><template #panels>
            <div><UiDisclosureFold label="B" @update:open="s.inner">x</UiDisclosureFold></div>
        </template></UiDisclosureFold>`,
        { outer, inner }
    );

    await press(wrapper, 1);

    expect(rowOf(wrapper, 1).open).toBe(true);
    expect(inner.mock.calls).toEqual([[true]]);
    expect(outer).not.toHaveBeenCalled();
});

describe('warns once', () => {
    it.each([
        ['no name', '<UiDisclosureFold>x</UiDisclosureFold>', 'has no name'],
        [
            'inside a group',
            '<UiDisclosureGroup><UiDisclosureFold label="A" /><UiDisclosureFold label="B" /></UiDisclosureGroup>',
            'does not fit in a `UiDisclosureGroup`'
        ]
    ])('%s', async (_, template, words) => {
        const warnings = collectWarnings();
        show(template);
        await settle();

        expect(warnings).toEqual([expect.stringContaining(words)]);
    });

    it('not about a sheet in the content of a row', async () => {
        const warnings = collectWarnings();
        show(
            '<UiDisclosureGroup><UiDisclosure label="A"><UiDisclosureFold label="B" /></UiDisclosure></UiDisclosureGroup>'
        );
        await settle();

        expect(warnings).toEqual([]);
    });
});

it('takes attributes, class, listeners and variables on the `<details>`', async () => {
    const toggled = vi.fn();
    const wrapper = show(
        `<UiDisclosureFold id="x" name="pile" class="mine" style="margin: 1px" label="1"
            :vars="{ bend: '8px', hue: -12 }" @toggle="s.toggled" />`,
        { toggled }
    );
    const sheet = wrapper.get<HTMLElement>('#x');
    await press(wrapper);

    expect(sheet.attributes('name')).toBe('pile');
    expect(sheet.classes()).toEqual(['disclosure-fold', 'mine']);
    expect(sheet.element.style.margin).toBe('1px');
    expect(sheet.element.style.getPropertyValue('--disclosure-fold-bend')).toBe('8px');
    expect(sheet.element.style.getPropertyValue('--disclosure-fold-hue')).toBe('-12');
    expect(toggled).toHaveBeenCalledOnce();
});

/** The user is faster than the page's script. */
const openByHand = (): void => {
    const row = document.querySelector('details');
    if (row) row.open = true;
};

it.each([false, true])('wakes up in silence, opened by hand before: %s', async (isOpened) => {
    const sent = vi.fn();
    const { place, unmount } = await hydrate({
        render: () => (
            <UiDisclosureFold
                label="1"
                onUpdate:open={sent}
                {...(isOpened && { onVnodeBeforeMount: openByHand })}
            >
                {{ panels: () => [<p>a</p>, <p>b</p>] }}
            </UiDisclosureFold>
        )
    });
    await settle();

    expect(place.querySelector('details')?.open).toBe(isOpened);
    expect(place.querySelectorAll('.disclosure-fold-panel')).toHaveLength(2);
    expect(sent.mock.calls).toEqual(isOpened ? [[true]] : []);
    unmount();
});
