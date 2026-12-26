/**
 * `UiCardImageHover`: where its one tab stop is in every state, its name, and its two boxes. That the
 * markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import { UiCardImageHover, type UiCardImageHoverProps } from '@guebbit/vue-ui/card-image-hover';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const card = (props: Partial<UiCardImageHoverProps> = {}, attrs: Record<string, unknown> = {}) =>
    mount(UiCardImageHover, { props: { height: '9em', ...props }, attrs });

/** The card, the panel, or nothing: where Tab stops. */
const stopOf = (props: Partial<UiCardImageHoverProps>): 'card' | 'panel' | undefined => {
    const wrapper = card(props);
    const stops = wrapper.findAll('[tabindex]');
    expect(stops.length).toBeLessThan(2);
    if (stops.length === 0) return undefined;
    expect(stops[0].attributes('tabindex')).toBe('0');
    return stops[0].classes('card-content') ? 'panel' : 'card';
};

/** An app's page, compiled as a template, without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

const page = (template: string): Component => ({
    components: { UiCardImageHover },
    data: () => ({ moth: { src: '/moth.svg', alt: 'Moth' } }),
    template
});

type Stop = ReturnType<typeof stopOf>;

/** A state, then the stop with nothing set, `scrollable`, `focusable` and `:focusable="false"`. */
const STATES: [Partial<UiCardImageHoverProps>, Stop, Stop, Stop, Stop][] = [
    [{}, 'card', 'panel', 'card', undefined],
    [{ animate: 'hover' }, 'card', 'panel', 'card', undefined],
    [{ animate: 'always' }, undefined, 'panel', 'card', undefined],
    [{ animate: 'active', active: true }, undefined, 'panel', 'card', undefined],
    [{ animate: 'active' }, undefined, undefined, undefined, undefined],
    [{ disabled: true }, undefined, undefined, undefined, undefined],
    [{ disabled: true, animate: 'always' }, undefined, undefined, undefined, undefined],
    [
        { disabled: true, animate: 'active', active: true },
        undefined,
        undefined,
        undefined,
        undefined
    ],
    [{ open: true }, undefined, 'panel', 'card', undefined],
    [{ open: true, disabled: true }, undefined, 'panel', 'card', undefined],
    [{ open: true, animate: 'active' }, undefined, 'panel', 'card', undefined]
];

describe('the tab stop', () => {
    it.each(STATES)('of %j', (state, unset, scrollable, focusable, unfocusable) => {
        const warnings = collectWarnings();

        expect(stopOf(state)).toBe(unset);
        expect(stopOf({ ...state, scrollable: true })).toBe(scrollable);
        expect(stopOf({ ...state, focusable: true })).toBe(focusable);
        expect(stopOf({ ...state, focusable: false })).toBe(unfocusable);
        expect(warnings).toEqual([]);

        expect(stopOf({ ...state, scrollable: true, focusable: true })).toBe(scrollable);
        expect(stopOf({ ...state, scrollable: true, focusable: false })).toBe(scrollable);
        expect(warnings).toEqual([expect.stringContaining('together with `scrollable`')]);
    });

    it('comes and goes with `active`', async () => {
        const wrapper = card({ animate: 'active', scrollable: true });
        expect(wrapper.find('[tabindex]').exists()).toBe(false);

        await wrapper.setProps({ active: true });
        expect(wrapper.get('.card-content').attributes('tabindex')).toBe('0');

        await wrapper.setProps({ active: false });
        expect(wrapper.find('[tabindex]').exists()).toBe(false);
    });

    it('is the app’s, where the app writes one', () => {
        expect(card({}, { tabindex: -1 }).attributes('tabindex')).toBe('-1');
    });
});

describe('the name', () => {
    const named = { role: 'group', 'aria-label': 'Koi' };

    it('stands where Tab stops, else on the card', () => {
        expect(card({ label: 'Koi' }).attributes()).toMatchObject(named);
        expect(card({ label: 'Koi', animate: 'always' }).attributes()).toMatchObject(named);

        const long = card({ label: 'Koi', scrollable: true });
        expect(long.get('.card-content').attributes()).toMatchObject(named);
        expect(long.attributes()).not.toHaveProperty('role');
    });

    it('is not written when it is blank', () => {
        expect(card({ label: ' ' }).attributes()).not.toHaveProperty('role');
    });
});

describe('the boxes', () => {
    it('are always both there', () => {
        expect(htmlOf('<UiCardImageHover height="9em" />')).toBe(
            '<div class="card-image-hover" style="height: 9em;" tabindex="0"><div class="card-media"></div><div class="card-content"></div></div>'
        );
    });

    it('take the slot `media` over the picture, and add no class to it', () => {
        const media = '<UiCardImageHover height="9em" :image="moth"><template #media>IN</template>';

        expect(htmlOf(`${media.replace('IN', '<svg />')}</UiCardImageHover>`)).toContain(
            '<div class="card-media"><svg></svg></div>'
        );
        expect(
            htmlOf(`${media.replace('IN', '<svg v-if="false" />')}</UiCardImageHover>`)
        ).toContain('<div class="card-media"><img src="/moth.svg" alt="Moth"></div>');
    });
});

describe('the root', () => {
    it('writes a class for each state, and no ARIA', () => {
        expect(
            card({ open: true, active: true, disabled: true, contained: true, animate: 'always' })
                .classes()
                .toSorted()
        ).toEqual([
            'active',
            'animate-active',
            'card-image-hover',
            'card-image-hover-contained',
            'disabled',
            'mobile-active'
        ]);
        expect(card({ open: false }).classes()).toEqual(['card-image-hover']);
    });

    it('has a height beside the variables, and the app’s own wins', () => {
        const wrapper = card(
            { vars: { duration: '1s' } },
            { id: 'koi', class: 'mine', style: 'height: 20em' }
        );

        expect(card({ vars: { duration: '1s' } }).attributes('style')).toBe(
            'height: 9em; --card-image-hover-duration: 1s;'
        );
        expect(wrapper.attributes()).toMatchObject({ id: 'koi', class: 'card-image-hover mine' });
        expect(wrapper.attributes('style')).toContain('height: 20em');
        expect(wrapper.attributes('style')).not.toContain('9em');
    });

    it('wakes up as the server wrote it', async () => {
        const { html, unmount } = await hydrate({
            render: () => (
                <UiCardImageHover height="9em" as="article" scrollable label="Koi">
                    <p>Text</p>
                </UiCardImageHover>
            )
        });

        expect(html).toContain('<div class="card-content" tabindex="0" role="group"');
        expect(html).toMatch(/^<article [^>]*style="height:9em/);
        unmount();
    });
});
