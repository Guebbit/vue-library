/**
 * `UiPopover` where no popover opens: what stands inside the box, its attributes, and that nothing
 * throws. jsdom has no `showPopover`, as Firefox before 125. Everything that opens is
 * `tests/browser/keyboard/popover.spec.ts`; that the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { type Component, defineComponent, h, reactive } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiPopover } from '@guebbit/vue-ui/popover';
import { asStub } from '../../support/stub';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A component of the app's, for a slot. */
const Word = defineComponent({ render: () => h('b', 'word') });

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object): Component =>
    defineComponent({ components: { UiPopover, Word }, setup: () => ({ s: state }), template });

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

/** The classes of what stands directly in the box; none when the text stands there by itself. */
const partsOf = (inside: string, props = ''): string[] =>
    show(`<UiPopover id="a" ${props}>${inside}</UiPopover>`)
        .findAll('.popover > *')
        .map(({ element }) => element.className);

describe('a text', () => {
    it.each([
        ['a few words', 'A few words', ''],
        ['120 letters', 'x'.repeat(120), ''],
        ['words beside a `v-if` that is false', 'A few<b v-if="false">!</b> words', '']
    ])('stands in the box by itself: %s', (_, inside, props) => {
        expect(partsOf(inside, props)).toEqual([]);
    });

    it.each([
        ['an element', '<p>A</p>', ''],
        ['a component', '<Word />', ''],
        ['121 letters', 'x'.repeat(121), ''],
        ['121 letters in pieces', `${'x'.repeat(60)}{{ '${'y'.repeat(61)}' }}`, '']
    ])('gets the part that scrolls: %s', (_, inside, props) => {
        expect(partsOf(inside, props)).toEqual(['popover-content']);
    });

    it('gets the part beside a title or actions', () => {
        expect(partsOf('A few words', 'title="T"')).toEqual(['popover-header', 'popover-content']);
        expect(partsOf('A few words<template #actions><i /></template>')).toEqual([
            'popover-content',
            'popover-footer'
        ]);
    });

    it('takes attributes beside css-ui’s class, and then stands in its part at any length', () => {
        const wrapper = show(
            `<UiPopover id="a" :content-attrs="{ class: 'mine', style: { gap: '1px' }, tabindex: 0 }">x</UiPopover>`
        );

        expect(wrapper.get('.popover > *').attributes()).toEqual({
            class: 'popover-content mine',
            style: 'gap: 1px;',
            tabindex: '0'
        });
    });

    it('that is not there draws nothing', () => {
        expect(show('<UiPopover id="a" />').get('.popover').element.childElementCount).toBe(0);
        expect(partsOf('<b v-if="false" />', 'title="T"')).toEqual(['popover-header']);
    });
});

it('the title is the slot before the prop, unless it draws nothing, at its level', () => {
    const wrapper = show(`
        <UiPopover id="a" title="Prop"><template #title><b>Slot</b></template></UiPopover>
        <UiPopover id="b" title="Prop" :heading-level="2"><template #title><b v-if="false" /></template></UiPopover>`);

    expect(
        wrapper
            .findAll('.popover-header')
            .map(({ element }) => [element.tagName, element.textContent])
    ).toEqual([
        ['H3', 'Slot'],
        ['H2', 'Prop']
    ]);
});

describe('the attributes', () => {
    it('`popover` is there, not with `inPage`, and the app’s own wins', () => {
        const wrapper = show(`
            <UiPopover id="a">x</UiPopover>
            <UiPopover in-page>x</UiPopover>
            <UiPopover id="b" popover="manual">x</UiPopover>`);

        expect(
            wrapper
                .findAll('.popover')
                .map((box) => [box.attributes('popover'), box.attributes('id')])
        ).toEqual([
            ['', 'a'],
            [undefined, undefined],
            ['manual', 'b']
        ]);
    });

    it('of the app land on the box, beside ours', () => {
        const toggle = vi.fn();
        const box = show(
            `<UiPopover id="a" class="mine" style="margin: 1px" role="dialog" color="primary"
                :vars="{ padding: '8px' }" @toggle="s.toggle">x</UiPopover>`,
            { toggle }
        ).get<HTMLElement>('.popover');
        box.element.dispatchEvent(new Event('toggle'));

        expect(box.classes()).toEqual(['popover', 'use-primary', 'mine']);
        expect(box.attributes('role')).toBe('dialog');
        expect(box.element.style.margin).toBe('1px');
        expect(box.element.style.getPropertyValue('--popover-padding')).toBe('8px');
        expect(toggle).toHaveBeenCalledOnce();
    });
});

describe('where the browser has no popover', () => {
    it('the model does nothing, and nothing is sent', async () => {
        const sent = vi.fn();
        const warnings = collectWarnings();
        const state = reactive({ open: true, isThere: true, sent });
        show(
            '<UiPopover v-if="s.isThere" id="a" :open="s.open" @update:open="s.sent">x</UiPopover>',
            state
        );

        for (const open of [false, true]) {
            state.open = open;
            await flushPromises();
        }
        state.isThere = false;
        await flushPromises();

        expect(sent).not.toHaveBeenCalled();
        expect(warnings).toEqual([]);
    });

    it('left by KeepAlive it says once that it is closed', async () => {
        const sent = vi.fn();
        const state = reactive({ open: true, isThere: true, sent });
        show(
            `<KeepAlive>
                <UiPopover v-if="s.isThere" id="a" v-model:open="s.open" @update:open="s.sent">x</UiPopover>
            </KeepAlive>`,
            state
        );

        state.isThere = false;
        await flushPromises();

        expect(sent.mock.calls).toEqual([[false]]);
        expect(state.open).toBe(false);
    });
});

describe('opened by the model', () => {
    /** What `showPopover` was given, in a jsdom that gets one. */
    const sources: unknown[] = [];

    /** jsdom has no `CSS.escape` and draws no boxes either. */
    const stubBrowser = (): void => {
        vi.stubGlobal('CSS', { escape: (text: string) => text });
        const { matches } = Element.prototype;
        vi.spyOn(Element.prototype, 'matches').mockImplementation(function matchesOpen(
            this: Element,
            selector: string
        ) {
            return selector === ':popover-open'
                ? (this as HTMLElement).dataset.open === 'yes'
                : matches.call(this, selector);
        });
        vi.spyOn(Element.prototype, 'getClientRects').mockImplementation(function drawnOnly(
            this: Element
        ) {
            return asStub<DOMRectList>(this.hasAttribute('hidden') ? [] : [{}]);
        });
        Object.assign(HTMLElement.prototype, {
            showPopover(this: HTMLElement, { source }: { source?: HTMLElement }) {
                this.dataset.open = 'yes';
                sources.push(source?.textContent);
            },
            hidePopover(this: HTMLElement) {
                delete this.dataset.open;
            }
        });
    };

    afterEach(() => {
        for (const wrapper of mounted.splice(0)) wrapper.unmount();
        sources.length = 0;
        Reflect.deleteProperty(HTMLElement.prototype, 'showPopover');
        Reflect.deleteProperty(HTMLElement.prototype, 'hidePopover');
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it.each([
        [
            'the first that is drawn',
            '<button popovertarget="a" hidden>1</button><button popovertarget="a">2</button>',
            '2'
        ],
        [
            'one that only closes it does not count',
            '<button popovertarget="a" popovertargetaction="hide">1</button><button commandfor="a">2</button>',
            '2'
        ],
        ['one inside does not count', '<button interestfor="a">3</button>', '3']
    ])('stands at its button: %s', async (_, buttons, source) => {
        stubBrowser();
        const state = reactive({ open: false });
        show(
            `<UiPopover id="a" :open="s.open"><button popovertarget="a">in</button></UiPopover>${buttons}`,
            state
        );

        state.open = true;
        await flushPromises();

        expect(sources).toEqual([source]);
    });

    it('stands at the button with the focus, if there are several', async () => {
        stubBrowser();
        const state = reactive({ open: false });
        const wrapper = show(
            '<button popovertarget="a">1</button><button popovertarget="a">2</button><UiPopover id="a" :open="s.open" />',
            state
        );
        wrapper.findAll<HTMLElement>('button')[1].element.focus();

        state.open = true;
        await flushPromises();

        expect(sources).toEqual(['2']);
    });

    it('without a button it opens, and warns once', () => {
        stubBrowser();
        const warnings = collectWarnings();
        show('<UiPopover id="a" open />');

        expect(sources).toEqual([undefined]);
        expect(warnings).toEqual([expect.stringContaining('`commandfor="a" command="--open"`')]);
    });
});

it('the server draws it closed, and it wakes up in silence', async () => {
    const { html, unmount } = await hydrate(() => (
        <UiPopover id="a" open title="T">
            x
        </UiPopover>
    ));

    expect(html).toContain('<div popover');
    expect(html).not.toMatch(/ open/);
    unmount();
});

it('warns once about `open` with `inPage`', () => {
    const warnings = collectWarnings();
    show('<UiPopover in-page :open="true">x</UiPopover><UiPopover in-page>x</UiPopover>');

    expect(warnings).toEqual([expect.stringContaining('leave out `open`')]);
});
