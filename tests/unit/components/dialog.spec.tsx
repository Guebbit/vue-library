/**
 * `UiDialog` where there is no real dialog: its markup in each form, its names, the events that are
 * not its own, the warnings, and the stand-ins for the methods jsdom lacks. Everything that opens
 * for real is `tests/browser/keyboard/dialog.spec.ts`; that the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { type Component, defineComponent, reactive } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiDialog } from '@guebbit/vue-ui/dialog';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object): Component =>
    defineComponent({ components: { UiDialog }, setup: () => ({ s: state }), template });

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Attached to the page, or nothing opens. */
const show = (template: string, state: object = {}): VueWrapper => {
    const wrapper = mount(page(template, state), { attachTo: document.body }) as VueWrapper;
    mounted.push(wrapper);
    return wrapper;
};

/** The tags inside the dialog, as `header(form) div footer`. */
const shapeOf = (wrapper: VueWrapper): string => {
    const describeAll = (parent: Element): string =>
        [...parent.children]
            .map((child) => {
                const inside = child.localName === 'button' ? '' : describeAll(child);
                return child.localName + (inside && `(${inside})`);
            })
            .join(' ');
    return describeAll(wrapper.get('dialog').element);
};

/** What the dialog sent, in order. */
const listenTo = () => {
    const sent: unknown[][] = [];
    return {
        sent,
        onOpen: (open: boolean) => sent.push(['update:open', open]),
        onClose: (value: string) => sent.push(['close', value])
    };
};

describe('the parts', () => {
    it('are left out when they are empty', () => {
        const wrapper = show('<UiDialog label="Menu" />');
        const dialog = wrapper.get('dialog');

        expect(shapeOf(wrapper)).toBe('header(form(button))');
        expect(Object.keys(dialog.attributes()).toSorted()).toEqual(['aria-label', 'class', 'id']);
        expect(dialog.attributes('aria-label')).toBe('Menu');
    });

    it.each([
        ['', 'header(h3 form(button)) div(p) footer(i)'],
        ['form-scope="actions"', 'header(h3 form(button)) div(p) form(i)'],
        ['form-scope="all"', 'form(header(h3 button) div(p) footer(i))'],
        ['no-close', 'header(h3) div(p) footer(i)'],
        [':heading-level="2" content-as="nav"', 'header(h2 form(button)) nav(p) footer(i)']
    ])('with %s', (props, shape) => {
        const wrapper = show(
            `<UiDialog title="T" ${props}><p>x</p><template #actions><i /></template></UiDialog>`
        );

        expect(shapeOf(wrapper)).toBe(shape);
        expect(
            wrapper.findAll('form').every((form) => form.attributes('method') === 'dialog')
        ).toBe(true);
    });

    it('have no header without a title and a cross', () => {
        expect(shapeOf(show('<UiDialog label="L" no-close><p>x</p></UiDialog>'))).toBe('div(p)');
    });

    it('the cross is a submit button in its own form, and a plain one inside the app’s', () => {
        const own = show('<UiDialog title="T" id="a" close-label="Chiudi" />').get('button');
        const inside = show('<UiDialog title="T" id="b" form-scope="all" />').get('button');

        expect(own.attributes()).toEqual({ class: 'dialog-close', 'aria-label': 'Chiudi' });
        expect(inside.attributes()).toEqual({
            type: 'button',
            class: 'dialog-close',
            'aria-label': 'Close',
            commandfor: 'b',
            command: 'close'
        });
        // Or css-ui draws no cross.
        expect(own.element.childNodes).toHaveLength(0);
    });

    it('the content takes attributes beside css-ui’s class', () => {
        const content = show(
            `<UiDialog title="T" :content-attrs="{ class: 'mine', style: { gap: '1px' }, tabindex: 0 }">x</UiDialog>`
        ).get('.dialog-content');

        expect(content.attributes()).toEqual({
            class: 'dialog-content mine',
            style: 'gap: 1px;',
            tabindex: '0'
        });
    });
});

describe('the name', () => {
    it('is the heading, whatever `label` says', () => {
        const dialog = show('<UiDialog title="Trip" label="Other" />').get('dialog');

        expect(dialog.attributes('aria-label')).toBeUndefined();
        expect(dialog.get('h3').attributes('id')).toBe(dialog.attributes('aria-labelledby'));
    });

    it('is the slot `title` before the prop, unless it draws nothing', () => {
        const wrapper = show(`
            <UiDialog title="Prop"><template #title><b>Slot</b></template></UiDialog>
            <UiDialog title="Prop"><template #title><b v-if="false">Slot</b></template></UiDialog>`);

        expect(wrapper.findAll('h3').map((title) => title.text())).toEqual(['Slot', 'Prop']);
    });
});

it('takes the app’s attributes, class and variables on the `<dialog>`', async () => {
    const submit = vi.fn((event: Event) => {
        event.preventDefault();
    });
    const wrapper = show(
        `<UiDialog class="mine" role="alertdialog" title="T" form-scope="all" color="primary"
            :vars="{ width: '20em' }" @submit="s.submit" />`,
        { submit }
    );
    const dialog = wrapper.get<HTMLDialogElement>('dialog');
    await wrapper.get('form').trigger('submit');

    expect(dialog.classes()).toEqual(['dialog', 'use-primary', 'mine']);
    expect(dialog.attributes('role')).toBe('alertdialog');
    expect(dialog.element.style.getPropertyValue('--dialog-width')).toBe('20em');
    expect(submit).toHaveBeenCalledOnce();
});

it('the cross’s own `submit` reaches nobody', async () => {
    const submit = vi.fn();
    const wrapper = show('<UiDialog title="T" @submit="s.submit" />', { submit });
    wrapper.get('form').element.addEventListener('submit', (event) => {
        event.preventDefault();
    });

    await wrapper.get('form').trigger('submit');

    expect(submit).not.toHaveBeenCalled();
});

describe('where the methods are missing', () => {
    it('the attribute follows the model, and `close` comes once', async () => {
        const { sent, onOpen, onClose } = listenTo();
        const state = reactive({ open: false, onOpen, onClose });
        const wrapper = show(
            '<UiDialog title="T" v-model:open="s.open" @update:open="s.onOpen" @close="s.onClose" />',
            state
        );
        const { element } = wrapper.get<HTMLDialogElement>('dialog');

        state.open = true;
        await flushPromises();
        expect(element.open).toBe(true);
        expect(sent).toEqual([]);

        state.open = false;
        await flushPromises();
        expect(element.open).toBe(false);
        expect(sent).toEqual([['close', '']]);
    });

    it('one that starts open opens after mount, and the cross closes it', async () => {
        const { sent, onOpen, onClose } = listenTo();
        const state = reactive({ open: true, onOpen, onClose });
        const wrapper = show(
            '<UiDialog title="T" form-scope="all" v-model:open="s.open" @update:open="s.onOpen" @close="s.onClose" />',
            state
        );
        const { element } = wrapper.get<HTMLDialogElement>('dialog');
        expect(element.open).toBe(true);

        wrapper.get<HTMLElement>('.dialog-close').element.click();
        await flushPromises();

        expect([element.open, state.open]).toEqual([false, false]);
        expect(sent).toEqual([
            ['update:open', false],
            ['close', '']
        ]);
    });

    it('a refused closing is undone', async () => {
        const { sent, onOpen, onClose } = listenTo();
        const wrapper = show(
            '<UiDialog title="T" form-scope="all" :open="true" @update:open="s.onOpen" @close="s.onClose" />',
            { onOpen, onClose }
        );

        const dialog = wrapper.get<HTMLDialogElement>('dialog').element;
        wrapper.get<HTMLElement>('.dialog-close').element.click();

        // That it was closed is read from what was sent: it is opened again so soon that a look at
        // the dialog in between may come too late.
        await vi.waitFor(() => {
            expect(sent).toHaveLength(2);
            expect(dialog.open).toBe(true);
        });
        expect(sent).toEqual([
            ['update:open', false],
            ['close', '']
        ]);
    });

    it('taking an open one away sends nothing', async () => {
        const { sent, onOpen, onClose } = listenTo();
        const state = reactive({ isThere: true, onOpen, onClose });
        show(
            '<UiDialog v-if="s.isThere" title="T" :open="true" @update:open="s.onOpen" @close="s.onClose" />',
            state
        );

        state.isThere = false;
        await flushPromises();

        expect(document.querySelector('dialog')).toBeNull();
        expect(sent).toEqual([]);
    });
});

it('ignores the events of what stands inside', async () => {
    const { sent, onOpen, onClose } = listenTo();
    const wrapper = show(
        '<UiDialog title="T" closedby="none" :open="true" @update:open="s.onOpen" @close="s.onClose"><input /></UiDialog>',
        { onOpen, onClose }
    );
    const inside = wrapper.get('input').element;

    for (const type of ['toggle', 'close', 'beforetoggle'])
        inside.dispatchEvent(new Event(type, { bubbles: true }));
    const cancel = new Event('cancel', { bubbles: true, cancelable: true });
    inside.dispatchEvent(cancel);
    await flushPromises();

    expect(sent).toEqual([]);
    expect(cancel.defaultPrevented).toBe(false);
});

describe('warns once', () => {
    it.each([
        ['no name', '<UiDialog>x</UiDialog>', 'it has no name'],
        ['an empty label', '<UiDialog label=" ">x</UiDialog>', 'it has no name'],
        ['inside a form', '<form><UiDialog title="T" /></form>', 'put it outside the `<form>`']
    ])('%s', (_, template, words) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual([expect.stringContaining(words)]);
    });

    it('not where the app names it itself', () => {
        const warnings = collectWarnings();
        show('<UiDialog aria-label="Menu" /><UiDialog aria-labelledby="x" />');

        expect(warnings).toEqual([]);
    });
});

/** The opening tag of the `<dialog>` in the server's HTML, after a hydration that must be silent. */
const openTags = async (props: object): Promise<string | undefined> => {
    const { html, unmount } = await hydrate(() => (
        <UiDialog title="T" {...props}>
            x
        </UiDialog>
    ));
    unmount();
    return /<dialog[^>]*>/.exec(html)?.[0];
};

it('the server draws only a non-modal one open, and it wakes up in silence', async () => {
    expect(await openTags({ open: true })).not.toMatch(/ open/);
    expect(await openTags({ open: true, nonModal: true })).toMatch(/ open/);
    expect(await openTags({ nonModal: true })).not.toMatch(/ open/);
});
