/**
 * `UiCardInfoHover`: where its one tab stop is, what is drawn and what is left out. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import { UiCardInfoHover, type UiCardInfoHoverProps } from '@guebbit/vue-ui/card-info-hover';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const PICTURE = { src: '/a.svg', alt: 'A boat' };

/** A card with a text. */
const card = (props: UiCardInfoHoverProps = {}, attrs: Record<string, unknown> = {}): VueWrapper =>
    mount(UiCardInfoHover, { props, attrs, slots: { default: () => <p>Text</p> } });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCardInfoHover, Icon: { template: '<svg class="mine" />' } },
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** What a tab reaches: the card, its text, or nothing. */
const stopOf = (wrapper: VueWrapper): string => {
    const stops = wrapper.findAll('[tabindex]');
    expect(stops.length).toBeLessThan(2);
    const [stop] = stops;
    if (!stop) return 'none';
    expect(stop.attributes('tabindex')).toBe('0');
    return stop.classes('card-content') ? 'text' : 'card';
};

const COLUMNS: UiCardInfoHoverProps[] = [
    {},
    { scrollable: true },
    { focusable: true },
    { focusable: false },
    { scrollable: true, focusable: true },
    { scrollable: true, focusable: false }
];

describe('the one tab stop', () => {
    it.each<[string, UiCardInfoHoverProps, string[]]>([
        ['without `animate`', {}, ['card', 'text', 'card', 'none', 'text', 'text']],
        ['on hover', { animate: 'hover' }, ['card', 'text', 'card', 'none', 'text', 'text']],
        ['always open', { animate: 'always' }, ['none', 'text', 'card', 'none', 'text', 'text']],
        [
            'active',
            { animate: 'active', active: true },
            ['none', 'text', 'card', 'none', 'text', 'text']
        ],
        ['not active yet', { animate: 'active' }, Array.from({ length: 6 }, () => 'none')],
        ['disabled', { disabled: true }, Array.from({ length: 6 }, () => 'none')],
        [
            'disabled and always open',
            { disabled: true, animate: 'always' },
            Array.from({ length: 6 }, () => 'none')
        ]
    ])('%s', (_, state, stops) => {
        collectWarnings();
        expect(COLUMNS.map((column) => stopOf(card({ ...state, ...column })))).toEqual(stops);
    });

    it('comes and goes with `active`', async () => {
        const wrapper = card({ animate: 'active', scrollable: true });
        expect(stopOf(wrapper)).toBe('none');

        await wrapper.setProps({ active: true });
        expect(stopOf(wrapper)).toBe('text');

        await wrapper.setProps({ active: false });
        expect(stopOf(wrapper)).toBe('none');
    });

    it.each([{}, { focusable: true }, { scrollable: true }])(
        'is nowhere without a text: %o',
        (props) => {
            expect(stopOf(mount(UiCardInfoHover, { props: { title: 'Sail', ...props } }))).toBe(
                'none'
            );
        }
    );

    it("gives way to the app's own `tabindex`", () => {
        expect(card({}, { tabindex: -1 }).attributes('tabindex')).toBe('-1');
    });

    it.each([true, false])('warns once when `focusable` is %s beside `scrollable`', async (on) => {
        const warnings = collectWarnings();
        const wrapper = card({ scrollable: true, focusable: on });
        await wrapper.setProps({ title: 'Sail' });

        expect(warnings).toEqual([expect.stringContaining('`focusable` does nothing')]);
    });

    it('does not warn about one of them alone', () => {
        const warnings = collectWarnings();
        card({ focusable: false });
        card({ scrollable: true });

        expect(warnings).toEqual([]);
    });
});

describe('the name', () => {
    it.each<[string, UiCardInfoHoverProps, boolean]>([
        ['the card', {}, false],
        ['the text when that is the stop', { scrollable: true }, true],
        ['the card again when it is disabled', { scrollable: true, disabled: true }, false]
    ])('is on %s', (_, props, isOnText) => {
        const wrapper = card({ label: 'About sailing', ...props });
        const text = wrapper.get('.card-content');
        const [named, other] = isOnText ? [text, wrapper] : [wrapper, text];

        expect(named.attributes()).toMatchObject({ role: 'group', 'aria-label': 'About sailing' });
        expect(other.attributes('role')).toBeUndefined();
        expect(other.attributes('aria-label')).toBeUndefined();
    });

    it('writes no group without a word', () => {
        expect(card({ label: ' ' }).attributes('role')).toBeUndefined();
    });
});

describe('what it draws', () => {
    it('is a bare card with nothing set', () => {
        expect(htmlOf('<UiCardInfoHover />')).toBe('<div class="card-info-hover"></div>');
    });

    it('starts with the title when there is no icon', () => {
        expect(htmlOf('<UiCardInfoHover title="Sail" :heading-level="2" />')).toBe(
            '<div class="card-info-hover"><div class="card-header"><h2 class="card-title">Sail</h2></div></div>'
        );
    });

    it('takes the icon over the picture, and the picture when the slot is empty', () => {
        const wrapper = mount(
            page(
                `<UiCardInfoHover v-for="on in [true, false]" :image="{ src: '/a.svg', alt: '' }"><template #icon><Icon v-if="on" /></template></UiCardInfoHover>`
            )
        );
        const [withIcon, without] = wrapper.findAll('.icon-wrapper');

        expect(withIcon.html({ raw: true })).toContain('<svg class="mine card-icon"></svg>');
        expect(withIcon.find('img').exists()).toBe(false);
        expect(without.find('svg').exists()).toBe(false);
        expect(without.get('img').attributes('src')).toBe('/a.svg');
    });

    it('gives a picture no class, from the prop or the slot', () => {
        expect(card({ image: PICTURE }).get('img').attributes()).toEqual(PICTURE);
        expect(
            htmlOf(
                '<UiCardInfoHover><template #icon><img alt="" src="/b.svg"></template></UiCardInfoHover>'
            )
        ).toContain('<div class="icon-wrapper"><img alt="" src="/b.svg"></div>');
    });

    it('takes the slot `title` over the prop, and the prop when the slot is empty', () => {
        const slot = `<UiCardInfoHover title="Prop"><template #title><b v-if="ON">Slot</b></template></UiCardInfoHover>`;

        expect(htmlOf(slot.replace('ON', 'true'))).toContain(
            '<h3 class="card-title"><b>Slot</b></h3>'
        );
        expect(htmlOf(slot.replace('ON', 'false'))).toContain('<h3 class="card-title">Prop</h3>');
    });

    it('draws no box for a text that is not there', () => {
        expect(htmlOf('<UiCardInfoHover><p v-if="false" /></UiCardInfoHover>')).toBe(
            '<div class="card-info-hover"></div>'
        );
    });

    it('puts everything of the app on the root', () => {
        const wrapper = card(
            {
                as: 'article',
                vars: { 'icon-size': '64px' },
                border: [{ side: 'top', when: 'always' }, { when: 'hover' }]
            },
            { id: 'sail', class: 'mine', style: 'height: 260px' }
        );

        expect(wrapper.html()).toMatch(/^<article/);
        expect(wrapper.attributes()).toEqual({
            id: 'sail',
            class: 'card-info-hover border-top-active border-on-hover mine',
            style: '--card-info-hover-icon-size: 64px; height: 260px;',
            tabindex: '0'
        });
    });

    it('wakes up without a mismatch', async () => {
        const { place, unmount } = await hydrate({
            render: () => (
                <UiCardInfoHover title="Sail" image={PICTURE} label="Sail" scrollable>
                    <p>Text</p>
                </UiCardInfoHover>
            )
        });

        expect(place.querySelector('.card-content')?.getAttribute('aria-label')).toBe('Sail');
        unmount();
    });
});
