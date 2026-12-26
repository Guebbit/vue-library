/**
 * `UiButtonExpressive`: what only script decides. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the shared state is `use-button-state.spec.tsx`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiButtonExpressive } from '@guebbit/vue-ui/button-expressive';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with the button at hand. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiButtonExpressive },
    setup,
    template
});

/** One button with these props, mounted. */
const button = (props: string, content = 'Go') =>
    mount(page(`<UiButtonExpressive ${props}>${content}</UiButtonExpressive>`));

/** Its html without Vue's comments. */
const htmlOf = (props: string, content?: string): string =>
    button(props, content)
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** css-ui's class that opens doors on hover. */
const OPEN_ON_HOVER = 'highlight-rollup-doors-open-on-hover';

describe('what makes it move', () => {
    it('writes `openOn` in place of `animate` on doors', () => {
        collectWarnings();
        const classes = button('effect="doors" open-on="hover" animate="hover"').classes();

        expect(classes).toContain(OPEN_ON_HOVER);
        expect(classes).not.toContain('animate-on-hover');
    });

    it('leaves `openOn` out without doors, and keeps `animate`', () => {
        collectWarnings();
        const classes = button('effect="rollup" open-on="hover" animate="hover"').classes();

        expect(classes).not.toContain(OPEN_ON_HOVER);
        expect(classes).toContain('animate-on-hover');
    });

    it.each([
        ['pressed effect="rollup" animate="active"', true],
        ['pressed effect="doors" open-on="active"', true],
        ['pressed effect="rollup" animate="hover"', false],
        [':pressed="false" effect="rollup" animate="active"', false]
    ])('%s: class active %s', (props, isActive) => {
        const wrapper = button(props);

        expect(wrapper.classes('active')).toBe(isActive);
        expect(wrapper.attributes('aria-pressed')).toBe(String(!props.startsWith(':')));
    });

    it.each([
        ['effect="rollup" animate="active"', true],
        ['effect="doors" open-on="active"', true],
        ['effect="rollup" animate="hover"', false]
    ])('the link to the open page, %s: class active %s', (props, isActive) => {
        const link = button(`href="/x" current ${props}`);

        expect(link.attributes('aria-current')).toBe('page');
        expect(link.classes('active')).toBe(isActive);
    });
});

describe('the icon', () => {
    it.each([
        ['an svg', '', '<svg />', '<svg class="button-icon"></svg>'],
        ['a picture', '', '<img alt="">', '<img alt="" class="button-image">'],
        ['an svg in a chip', 'chip', '<svg />', '<span class="text-icon"><svg></svg></span>'],
        ['nothing in a chip', 'chip', '<svg v-if="false" />', '']
    ])('%s', (_, props, icon, drawn) => {
        expect(htmlOf(props, `<template #icon>${icon}</template>Go`)).toMatch(
            new RegExp(`^<button [^>]+>${drawn}Go</button>$`)
        );
    });
});

describe('misuse', () => {
    it.each([
        ['effect="rollup" animate="hover" size="xs"', 'too small an area to tap'],
        ['effect="rollup" animate="hover" push-down', '`pushDown` does nothing'],
        ['effect="rollup" animate="hover" open-on="hover"', '`openOn` is only for'],
        ['effect="doors" animate="hover" open-on="hover"', '`openOn` takes the place of `animate`'],
        ['invert animate="hover"', '`invert` swaps the colours'],
        ['effect="rollup"', '`effect` never shows without `animate`'],
        ['push-down', '`pushDown` never shows without `animate`'],
        ['effect="doors"', '`effect` never shows without `animate` or `openOn`']
    ])('%s warns once', (props, message) => {
        const warnings = collectWarnings();
        const one = `<UiButtonExpressive ${props}>Go</UiButtonExpressive>`;

        mount(page(`<div>${one}${one}</div>`));

        expect(warnings).toEqual([expect.stringContaining(message)]);
    });

    it.each([
        'effect="rollup" animate="hover" size="sm" invert',
        'effect="doors" open-on="hover"',
        'effect="doors" animate="hover"',
        'size="xs" push-down solid animate="hover"',
        ':effect="null" :open-on="null" size="xs" push-down animate="hover"'
    ])('%s is right', (props) => {
        const warnings = collectWarnings();

        button(props);

        expect(warnings).toEqual([]);
    });

    it('speaks of a pair that comes later, and of `animate` that is switched off later', async () => {
        const warnings = collectWarnings();
        const animate = ref<string | undefined>('hover');
        const size = ref('sm');
        mount(
            page(
                '<UiButtonExpressive effect="rollup" :animate="animate" :size="size">Go</UiButtonExpressive>',
                () => ({ animate, size })
            )
        );

        expect(warnings).toEqual([]);

        size.value = 'xs';
        await nextTick();
        animate.value = undefined;
        await nextTick();

        expect(warnings).toEqual([
            expect.stringContaining('too small an area to tap'),
            'UiButtonExpressive: `effect` never shows without `animate`.'
        ]);
    });
});

it('a disabled link does not run the app’s click', async () => {
    const onClick = vi.fn();
    const link = mount(
        page(
            '<UiButtonExpressive href="#x" disabled @click="onClick">Go</UiButtonExpressive>',
            () => ({
                onClick
            })
        ),
        { attachTo: document.body }
    ).get('a');

    await link.trigger('click');

    expect(onClick).not.toHaveBeenCalled();
    expect(link.attributes('href')).toBeUndefined();
    expect(link.attributes('aria-disabled')).toBe('true');
});

it('comes from the server as it is, and wakes up without a word', async () => {
    const warnings = collectWarnings();
    const { html, unmount } = await hydrate(
        page(
            '<UiButtonExpressive chip effect="doors" open-on="active" pressed><template #icon><svg /></template>Go</UiButtonExpressive>'
        )
    );

    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('highlight-rollup-doors-open-on-active');
    expect(warnings).toEqual([]);

    unmount();
});
