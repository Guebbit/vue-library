/**
 * `UiCardOverflow`: the order of its pictures and sections, and what is left out. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import { UiCardOverflow, type UiCardOverflowProps } from '@guebbit/vue-ui/card-overflow';
import { hydrate } from '../../support/unit/hydrate';

const PICTURE = `{ src: '/a.svg', alt: '' }`;

/** A card with a title. */
const card = (props: UiCardOverflowProps = {}, attrs: Record<string, unknown> = {}): VueWrapper =>
    mount(UiCardOverflow, { props: { title: 'Deep Drift', ...props }, attrs });

/** Its html without Vue's comments. */
const htmlOf = (template: string): string => {
    const page: Component = { components: { UiCardOverflow }, template };
    return mount(page)
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');
};

describe('what it draws', () => {
    it('is a bare card with nothing set', () => {
        expect(htmlOf('<UiCardOverflow />')).toBe('<div class="card-overflow"></div>');
    });

    it('draws background, picture, header, text and footer in this order', () => {
        expect(
            htmlOf(
                `<UiCardOverflow title="T" :image="${PICTURE}" :background="{ src: '/b.svg', alt: '' }"><template #footer>F</template><template #header>H</template><p>D</p></UiCardOverflow>`
            )
        ).toBe(
            '<div class="card-overflow"><img src="/b.svg" alt="" class="card-background"><img src="/a.svg" alt="" class="card-media"><div class="card-header">H</div><div class="card-content"><h3 class="card-title">T</h3><p>D</p></div><div class="card-footer">F</div></div>'
        );
    });

    it.each([
        ['media', 'image', 'card-media'],
        ['background', 'background', 'card-background']
    ])('takes the slot `%s` over the prop `%s`', (slot, prop, className) => {
        const template = `<UiCardOverflow :${prop}="${PICTURE}"><template #${slot}><video v-if="ON" class="film ${className}" /></template></UiCardOverflow>`;

        expect(htmlOf(template.replace('ON', 'true'))).toBe(
            `<div class="card-overflow"><video class="film ${className}"></video></div>`
        );
        expect(htmlOf(template.replace('ON', 'false'))).toBe(
            `<div class="card-overflow"><img src="/a.svg" alt="" class="${className}"></div>`
        );
    });

    it('takes the slot `title` over the prop, and the prop when the slot is empty', () => {
        const slot = `<UiCardOverflow title="Prop" :heading-level="2"><template #title><b v-if="ON">Slot</b></template></UiCardOverflow>`;

        expect(htmlOf(slot.replace('ON', 'true'))).toContain(
            '<h2 class="card-title"><b>Slot</b></h2>'
        );
        expect(htmlOf(slot.replace('ON', 'false'))).toContain('<h2 class="card-title">Prop</h2>');
    });

    it('draws the text without a title', () => {
        expect(htmlOf('<UiCardOverflow><p>D</p></UiCardOverflow>')).toBe(
            '<div class="card-overflow"><div class="card-content"><p>D</p></div></div>'
        );
    });

    it('draws no box for a section that draws nothing', () => {
        expect(
            htmlOf(
                '<UiCardOverflow title=""><i v-if="false" /><template #header><i v-if="false" /></template><template #footer><i v-if="false" /></template></UiCardOverflow>'
            )
        ).toBe('<div class="card-overflow"></div>');
    });

    it('writes the looks as classes: `overlay`, one border and a list', () => {
        expect(
            card({ overlay: true, disabled: true, border: { when: 'hover' } }).attributes()
        ).toEqual({ class: 'card-overflow card-overlay border-on-hover disabled' });
        expect(
            card({
                border: [
                    { side: 'top', when: 'always' },
                    { side: 'left', when: 'active' }
                ]
            }).classes()
        ).toEqual(['card-overflow', 'border-top-active', 'border-left-on-active']);
    });

    it('puts everything of the app on the root', () => {
        const wrapper = card(
            { as: 'article', vars: { 'overlay-opacity': 0.4 } },
            { id: 'drift', style: 'margin: 1em', 'aria-label': 'Drift' }
        );

        expect(wrapper.html()).toMatch(/^<article/);
        expect(wrapper.attributes()).toEqual({
            id: 'drift',
            class: 'card-overflow',
            style: '--card-overflow-overlay-opacity: 0.4; margin: 1em;',
            'aria-label': 'Drift'
        });
    });

    it('wakes up without a mismatch', async () => {
        const picture = { src: '/a.svg', alt: '' };
        const { place, unmount } = await hydrate({
            render: () => (
                <UiCardOverflow title="Deep Drift" image={picture} background={picture} overlay>
                    <p>Text</p>
                </UiCardOverflow>
            )
        });

        expect(place.querySelectorAll('img')).toHaveLength(2);
        unmount();
    });
});
