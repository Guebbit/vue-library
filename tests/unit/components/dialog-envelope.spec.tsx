/**
 * `UiDialogEnvelope` and `UiDialogEnvelopeOpener`: what stands in the letter, the text on the seal,
 * and the warnings. Opening and closing have their cases in `dialog.spec.tsx`, with the same
 * functions; the browser's part is `tests/browser/keyboard/dialog-envelope.spec.ts`.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { type Component, defineComponent, reactive } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiDialogEnvelope, UiDialogEnvelopeOpener } from '@guebbit/vue-ui/dialog-envelope';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

const show = (template: string, state: object = {}): VueWrapper => {
    const page: Component = defineComponent({
        components: { UiDialogEnvelope, UiDialogEnvelopeOpener },
        setup: () => ({ s: state }),
        template
    });
    const wrapper = mount(page, { attachTo: document.body }) as VueWrapper;
    mounted.push(wrapper);
    return wrapper;
};

/** The classes of what stands directly in the letter. */
const letterOf = (wrapper: VueWrapper): string[] =>
    wrapper.findAll('.dialog-envelope-letter > *').map((part) => part.classes().join(' '));

/** The text css-ui draws on the seal, as it stands in `style`. */
const sealOf = (wrapper: VueWrapper, selector: string): string =>
    wrapper
        .get<HTMLElement>(selector)
        .element.style.getPropertyValue('--dialog-envelope-seal')
        .trim();

describe('the letter', () => {
    it('is there with its cross alone', () => {
        const wrapper = show('<UiDialogEnvelope id="a" label="L" />');

        expect(wrapper.get('dialog').attributes()).toEqual({
            id: 'a',
            class: 'dialog-envelope',
            'aria-label': 'L'
        });
        expect(wrapper.get('.dialog-envelope-letter').element.tagName).toBe('DIV');
        expect(letterOf(wrapper)).toEqual(['dialog-header']);
        expect(wrapper.find('.dialog-close').exists()).toBe(true);
    });

    it.each([
        ['nothing', '', 'DIV', 'FOOTER', null],
        ['the actions', 'form-scope="actions"', 'DIV', 'FORM', null],
        ['the whole letter', 'form-scope="all"', 'FORM', 'FOOTER', 'a']
    ])('the form is %s', (_, scope, letter, footer, crossTarget) => {
        const wrapper = show(
            `<UiDialogEnvelope id="a" label="L" ${scope}>x<template #actions><i /></template></UiDialogEnvelope>`
        );
        const cross = wrapper.get('.dialog-close');

        expect(wrapper.get('.dialog-envelope-letter').element.tagName).toBe(letter);
        expect(wrapper.get('.dialog-footer').element.tagName).toBe(footer);
        expect(cross.attributes('commandfor') ?? null).toBe(crossTarget);
        // As a submit button it would be the first one of the letter.
        expect(cross.attributes('type') ?? null).toBe(crossTarget && 'button');
    });

    it('has the picture first: the slot, else `image`', () => {
        const props = `label="L" no-close :image="{ src: '/a.svg', alt: 'A' }"`;
        const byProp = show(`<UiDialogEnvelope ${props}>x</UiDialogEnvelope>`);
        const bySlot = show(
            `<UiDialogEnvelope ${props}><template #media><svg /></template>x</UiDialogEnvelope>`
        );
        const byEmptySlot = show(
            `<UiDialogEnvelope ${props}><template #media><svg v-if="false" /></template>x</UiDialogEnvelope>`
        );

        expect(letterOf(byProp)).toEqual(['dialog-envelope-media', 'dialog-content']);
        expect(byProp.get('img').attributes()).toMatchObject({ src: '/a.svg', alt: 'A' });
        expect(bySlot.find('img').exists()).toBe(false);
        expect(bySlot.get('svg').attributes('class')).toBe('dialog-envelope-media');
        expect(byEmptySlot.find('img').exists()).toBe(true);
    });
});

describe('the seal', () => {
    it.each([
        ['a letter', 'M', "'M'"],
        ['a quote and a backslash', "O'N\\", String.raw`'O\'N\\'`],
        ['a line break', 'a\nb', "'a b'"],
        ['nothing', '', '']
    ])('with %s', (_, seal, text) => {
        const wrapper = show(
            '<UiDialogEnvelopeOpener :seal="s.seal">x</UiDialogEnvelopeOpener><UiDialogEnvelope label="L" :seal="s.seal" />',
            { seal }
        );

        expect(sealOf(wrapper, 'dialog')).toBe(text);
        expect(sealOf(wrapper, 'button')).toBe(text);
    });

    it('stands beside the variables of the app', () => {
        const wrapper = show(
            `<UiDialogEnvelope label="L" seal="M" :vars="{ width: '20em' }" style="margin: 1px" />`
        );
        const { style } = wrapper.get<HTMLElement>('dialog').element;

        expect(sealOf(wrapper, 'dialog')).toBe("'M'");
        expect(style.getPropertyValue('--dialog-envelope-width')).toBe('20em');
        expect(style.margin).toBe('1px');
    });
});

it('opens by the model, and its cross closes it', async () => {
    const closed = vi.fn();
    const state = reactive({ open: false, closed });
    const wrapper = show(
        '<UiDialogEnvelope v-model:open="s.open" label="L" form-scope="all" @close="s.closed" />',
        state
    );
    const dialog = wrapper.get<HTMLDialogElement>('dialog').element;

    state.open = true;
    await flushPromises();
    expect(dialog.open).toBe(true);

    wrapper.get<HTMLElement>('.dialog-close').element.click();
    await flushPromises();
    await vi.waitFor(() => {
        expect(closed.mock.calls).toEqual([['']]);
    });
    expect([dialog.open, state.open]).toEqual([false, false]);
});

describe('the opener', () => {
    it('is a button, and takes the app’s attributes', () => {
        const button = show(
            `<UiDialogEnvelopeOpener airmail animate="hover" color="primary" commandfor="a" command="show-modal"
                class="mine" style="margin: 1px">x</UiDialogEnvelopeOpener>`
        ).get('button');

        expect(button.attributes()).toMatchObject({
            type: 'button',
            commandfor: 'a',
            command: 'show-modal',
            style: 'margin: 1px;'
        });
        expect(button.classes().toSorted()).toEqual([
            'animate-on-hover',
            'dialog-envelope-airmail',
            'dialog-envelope-opener',
            'mine',
            'use-primary'
        ]);
    });

    it('disabled is the attribute, and it does nothing', () => {
        const clicked = vi.fn();
        const button = show(
            '<UiDialogEnvelopeOpener disabled @click="s.clicked">x</UiDialogEnvelopeOpener>',
            { clicked }
        ).get<HTMLElement>('button');
        button.element.click();

        expect(button.attributes('disabled')).toBeDefined();
        expect(button.classes()).toEqual(['dialog-envelope-opener']);
        expect(clicked).not.toHaveBeenCalled();
    });
});

describe('warnings', () => {
    it.each([
        ['a letter without a name', '<UiDialogEnvelope />', /^UiDialogEnvelope: .*no name/],
        [
            'a letter in a form',
            '<form><UiDialogEnvelope label="L" /></form>',
            /^UiDialogEnvelope: .*outside the `<form>`/
        ],
        [
            'an opener without words',
            '<UiDialogEnvelopeOpener seal="M" />',
            /^UiDialogEnvelopeOpener: .*no name/
        ]
    ])('%s: once', (_, template, text) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual([expect.stringMatching(text)]);
    });

    it('none for an opener with a `label`', () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiDialogEnvelopeOpener seal="A" label="From Ada" />');

        expect(wrapper.get('button').attributes('aria-label')).toBe('From Ada');
        expect(warnings).toEqual([]);
    });
});

it.each([
    ['closed', {}, false],
    ['open in the page', { nonModal: true, open: true }, true]
])('the server draws it %s, and it wakes up in silence', async (_, props, isOpen) => {
    const { html, unmount } = await hydrate({
        render: () => (
            <div>
                <UiDialogEnvelopeOpener seal="M">x</UiDialogEnvelopeOpener>
                <UiDialogEnvelope title="T" seal="M" {...props} />
            </div>
        )
    });

    expect(/<dialog[^>]* open/.test(html)).toBe(isOpen);
    unmount();
});
