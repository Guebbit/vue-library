/**
 * `UiCardBook`: cover and spine from one title and one picture, and its states as a block and as a
 * link. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import { UiCardBook, type UiCardBookProps } from '@guebbit/vue-ui/card-book';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const PICTURE = { src: '/a.svg', alt: 'Dunes' };

/** A book with a title and a picture. */
const book = (props: Omit<UiCardBookProps, 'title'> = {}, attrs: Record<string, unknown> = {}) =>
    mount(UiCardBook, { props: { title: 'Red Dunes', image: PICTURE, ...props }, attrs });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCardBook },
    template
});

/** One of its two sides without Vue's comments. */
const sideOf = (wrapper: VueWrapper, side: 'cover' | 'spine'): string =>
    wrapper
        .get(`.book-${side}`)
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** A book with one thing in each slot, or with slots that draw nothing. */
const filled = (isFilled: boolean) =>
    mount(UiCardBook, {
        props: { title: 'Prop', overline: 'Prop', image: { src: '/a.svg', alt: '' } },
        slots: {
            overline: `<b v-if="${isFilled}">O</b>`,
            title: `<b v-if="${isFilled}">T</b>`,
            default: `<p v-if="${isFilled}">D</p>`,
            media: `<video v-if="${isFilled}" class="film" />`,
            footer: `<b v-if="${isFilled}">F</b>`,
            icon: `<svg v-if="${isFilled}" class="mine" />`
        }
    });

describe('cover and spine', () => {
    it('come from one title and one picture', () => {
        const wrapper = book();

        expect(sideOf(wrapper, 'cover')).toBe(
            '<div class="book-cover"><div class="card-content"><h3 class="card-title">Red Dunes</h3></div><img src="/a.svg" alt="Dunes" class="card-media"></div>'
        );
        expect(sideOf(wrapper, 'spine')).toBe(
            '<div class="book-spine" aria-hidden="true"><div class="card-header">Red Dunes</div><img src="/a.svg" alt="" class="card-background"></div>'
        );
        expect(wrapper.attributes()).toEqual({ class: 'card-book' });
    });

    it('take the slots over the props; the spine keeps the text and the picture', () => {
        const wrapper = filled(true);

        expect(sideOf(wrapper, 'cover').replaceAll(/>\s+</g, '><')).toBe(
            '<div class="book-cover"><div class="card-header"><b>O</b></div><div class="card-content"><h3 class="card-title"><b>T</b></h3><p>D</p></div><video class="film card-media"></video><div class="card-footer"><b>F</b></div></div>'
        );
        expect(sideOf(wrapper, 'spine')).toBe(
            '<div class="book-spine" aria-hidden="true"><div class="card-header">Prop</div><img src="/a.svg" alt="" class="card-background"><div class="card-footer"><svg class="mine card-icon"></svg></div></div>'
        );
    });

    it('take the props when the slots draw nothing', () => {
        const wrapper = filled(false);

        expect(sideOf(wrapper, 'cover')).toBe(
            '<div class="book-cover"><div class="card-header">Prop</div><div class="card-content"><h3 class="card-title">Prop</h3></div><img src="/a.svg" alt="" class="card-media"></div>'
        );
        expect(sideOf(wrapper, 'spine')).not.toContain('card-footer');
    });

    it('can differ: `spineTitle`, `spineImage`', () => {
        const spine = sideOf(
            book({ spineTitle: 'Dunes', spineImage: { src: '/b.svg', alt: 'Never read' } }),
            'spine'
        );
        expect(spine).toContain('<div class="card-header">Dunes</div>');
        expect(spine).toContain('<img src="/b.svg" alt="" class="card-background">');

        expect(sideOf(book({ spineTitle: '' }), 'spine')).not.toContain('card-header');
    });

    it('warn once without a picture, and draw the title', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(UiCardBook, { props: { title: 'Red Dunes' } });
        await wrapper.setProps({ overline: 'Vol. 1' });

        expect(warnings).toEqual([expect.stringContaining('it gives the book its size')]);
        expect(wrapper.find('img').exists()).toBe(false);
        expect(wrapper.get('h3').text()).toBe('Red Dunes');
    });

    it('do not warn when the slot `media` holds the picture', () => {
        const warnings = collectWarnings();
        mount(page('<UiCardBook title="A"><template #media><video /></template></UiCardBook>'));

        expect(warnings).toEqual([]);
    });
});

describe('its states', () => {
    it.each<[string, Omit<UiCardBookProps, 'title'>, Record<string, string>]>([
        ['a link', { href: '/x' }, { href: '/x', class: 'card-book' }],
        [
            'the open page',
            { href: '/x', current: true, animate: 'active' },
            { href: '/x', 'aria-current': 'page', class: 'card-book animate-on-active active' }
        ],
        [
            'the open page, turned on hover',
            { href: '/x', current: true, animate: 'hover' },
            { href: '/x', 'aria-current': 'page', class: 'card-book animate-on-hover' }
        ],
        [
            'a disabled link',
            { href: '/x', disabled: true },
            { role: 'link', 'aria-disabled': 'true', class: 'card-book' }
        ],
        ['a disabled block', { disabled: true }, { class: 'card-book disabled' }],
        [
            'an active block with a role',
            { active: true, color: 'primary' },
            { class: 'card-book active use-primary' }
        ]
    ])('as %s', (_, props, attributes) => {
        expect(book(props).attributes()).toEqual(attributes);
    });

    it('puts everything of the app on the root', () => {
        const wrapper = book(
            { as: 'article', vars: { tilt: '10deg' } },
            { id: 'dunes', class: 'mine', style: 'width: 150px', tabindex: 0 }
        );

        expect(wrapper.html()).toMatch(/^<article/);
        expect(wrapper.attributes()).toEqual({
            id: 'dunes',
            class: 'card-book mine',
            style: '--card-book-tilt: 10deg; width: 150px;',
            tabindex: '0'
        });
    });

    it('warns about a link inside a link', () => {
        const warnings = collectWarnings();
        mount(
            page(
                `<UiCardBook title="A" href="/x" :image="{ src: '/a.svg', alt: '' }"><template #footer><a href="/y">B</a></template></UiCardBook>`
            )
        );

        expect(warnings).toHaveLength(1);
    });

    it('wakes up without a mismatch', async () => {
        const { place, unmount } = await hydrate({
            render: () => (
                <UiCardBook title="Red Dunes" image={PICTURE} href="/x" overline="Vol. 1" />
            )
        });

        expect(place.querySelectorAll('img')).toHaveLength(2);
        unmount();
    });
});
