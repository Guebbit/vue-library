/**
 * `UiCardImageSlash`: picture, actions and text, what is left out, and the warning about a fourth
 * action. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiCardImageSlash, type UiCardImageSlashProps } from '@guebbit/vue-ui/card-image-slash';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const PICTURE = `{ src: '/a.svg', alt: '' }`;

/** A card with a title. */
const card = (props: UiCardImageSlashProps = {}, attrs: Record<string, unknown> = {}): VueWrapper =>
    mount(UiCardImageSlash, { props: { title: 'Mirror Lake', ...props }, attrs });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCardImageSlash },
    props: { count: { type: Number, default: 0 } },
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('what it draws', () => {
    it('is a bare card with nothing set', () => {
        expect(htmlOf('<UiCardImageSlash />')).toBe('<div class="card-image-slash"></div>');
    });

    it('draws a heading of the level asked, and a subtitle that is none', () => {
        expect(
            htmlOf('<UiCardImageSlash title="Lake" :heading-level="2" subtitle="On foot" />')
        ).toBe(
            '<div class="card-image-slash"><div class="card-content"><h2 class="card-title">Lake</h2><p class="card-subtitle">On foot</p></div></div>'
        );
    });

    it.each(['title', 'subtitle'])(
        'takes the slot `%s` over the prop, and the prop when the slot is empty',
        (name) => {
            const slot = `<UiCardImageSlash ${name}="Prop"><template #${name}><b v-if="ON">Slot</b></template></UiCardImageSlash>`;

            expect(htmlOf(slot.replace('ON', 'true'))).toContain('"><b>Slot</b></');
            expect(htmlOf(slot.replace('ON', 'true'))).not.toContain('Prop');
            expect(htmlOf(slot.replace('ON', 'false'))).toContain('">Prop</');
        }
    );

    it('takes the slot `media` over `image`, with the class once on its own element', () => {
        const slot = `<UiCardImageSlash :image="${PICTURE}"><template #media><video v-if="ON" class="card-background" /></template></UiCardImageSlash>`;

        expect(htmlOf(slot.replace('ON', 'true'))).toBe(
            '<div class="card-image-slash"><div class="card-media-wrapper"><video class="card-background"></video></div></div>'
        );
        expect(htmlOf(slot.replace('ON', 'false'))).toBe(
            '<div class="card-image-slash"><div class="card-media-wrapper"><img src="/a.svg" alt="" class="card-background"></div></div>'
        );
    });

    it('keeps the half of the picture for actions alone, and leaves it out for none', () => {
        const slot = `<UiCardImageSlash><template #actions><i v-if="ON" /></template></UiCardImageSlash>`;

        expect(htmlOf(slot.replace('ON', 'true'))).toBe(
            '<div class="card-image-slash"><div class="card-media-wrapper"><div class="card-actions"><i></i></div></div></div>'
        );
        expect(htmlOf(slot.replace('ON', 'false'))).toBe('<div class="card-image-slash"></div>');
    });

    it('writes no class for what css-ui does by itself', () => {
        expect(card({ direction: 'media-left', variant: 'filled' }).classes()).toEqual([
            'card-image-slash'
        ]);
        expect(card({ direction: 'media-right' }).classes()).toContain('card-media-right');
    });

    it('takes one border and a list', () => {
        expect(card({ border: { when: 'hover' } }).classes()).toContain('border-on-hover');
        expect(
            card({
                border: [
                    { side: 'top', when: 'always' },
                    { side: 'left', when: 'active' }
                ]
            }).classes()
        ).toEqual(['card-image-slash', 'border-top-active', 'border-left-on-active']);
    });

    it('writes `active` and `disabled` as looks, without ARIA', () => {
        expect(card({ active: true, disabled: true }).attributes()).toEqual({
            class: 'card-image-slash active disabled'
        });
    });

    it('puts everything of the app on the root', async () => {
        const click = vi.fn();
        const wrapper = card(
            { as: 'article', vars: { height: '240px' } },
            { style: 'width: 30em', 'aria-label': 'Lake', onClick: click }
        );
        await wrapper.trigger('click');

        expect(wrapper.html()).toMatch(/^<article/);
        expect(wrapper.attributes()).toEqual({
            class: 'card-image-slash',
            style: '--card-image-slash-height: 240px; width: 30em;',
            'aria-label': 'Lake'
        });
        expect(click).toHaveBeenCalledTimes(1);
    });

    it('wakes up without a mismatch', async () => {
        const { place, unmount } = await hydrate({
            render: () => (
                <UiCardImageSlash
                    title="Lake"
                    image={{ src: '/a.svg', alt: '' }}
                    v-slots={{ actions: () => <button type="button">Like</button> }}
                />
            )
        });

        expect(place.querySelector('.card-actions button')).not.toBeNull();
        unmount();
    });
});

describe('the number of actions', () => {
    const template =
        '<UiCardImageSlash><template #actions><i v-for="n in count" :key="n" /><b v-if="false" /></template></UiCardImageSlash>';

    it('is three without a word', () => {
        const warnings = collectWarnings();
        mount(page(template), { props: { count: 3 } });

        expect(warnings).toEqual([]);
    });

    it('is warned about once from the fourth on, also when it comes later', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(page(template), { props: { count: 3 } });

        await wrapper.setProps({ count: 4 });
        await wrapper.setProps({ count: 5 });

        expect(warnings).toEqual([
            'UiCardImageSlash: only three actions are shown, the others are hidden.'
        ]);
    });
});
