/**
 * `UiCardFoil`: its three plates and what leaves them out, the seal that needs a picture, and the
 * root. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiCardFoil, type UiCardFoilProps } from '@guebbit/vue-ui/card-foil';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const MOTH = { src: '/moth.svg', alt: 'Moth' };

const card = (
    props: UiCardFoilProps = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) => mount(UiCardFoil, { props, attrs, slots });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCardFoil },
    data: () => ({ moth: MOTH, off: false }),
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** A picture, and a slot `media` that draws one or nothing. */
const media = (isOn: boolean) =>
    htmlOf(
        `<UiCardFoil :image="moth"><template #media><svg v-if="${isOn}" /></template></UiCardFoil>`
    );

/** A title, and a slot `title` that draws one or nothing. */
const title = (isOn: boolean) =>
    htmlOf(
        `<UiCardFoil title="Prop" :heading-level="2"><template #title><i v-if="${isOn}">Slot</i></template></UiCardFoil>`
    );

/** Two letters for the seal. */
const emblem = () => 'II';

describe('the plates', () => {
    it.each([
        ['nothing is set', '<UiCardFoil />'],
        [
            'everything is empty',
            '<UiCardFoil number="" rarity="" title="" text="" :details="[]"><i v-if="off" /><template #media><i v-if="off" /></template><template #emblem><i v-if="off" /></template><template #title> </template></UiCardFoil>'
        ]
    ])('are left out when %s', (_, template) => {
        expect(htmlOf(template)).toBe('<div class="card-foil"></div>');
    });

    it('stand in css-ui’s order, with the default slot last', () => {
        expect(
            htmlOf(
                '<UiCardFoil number="1" rarity="Rare" title="Moth" text="Flies" :details="[{ label: \'Sky\', value: \'Air\' }]" :image="moth"><template #emblem>II</template><b>More</b></UiCardFoil>'
            )
        ).toBe(
            '<div class="card-foil"><div class="card-foil-header"><span class="card-foil-number">1</span><span class="card-foil-rarity">Rare</span></div>' +
                '<div class="card-foil-media"><img src="/moth.svg" alt="Moth"><span class="card-foil-emblem">II</span></div>' +
                '<div class="card-foil-content"><h3 class="card-foil-title">Moth</h3><p class="card-foil-text">Flies</p><dl class="card-foil-facts"><div><dt>Sky</dt><dd>Air</dd></div></dl><b>More</b></div></div>'
        );
    });

    it('draw a rarity alone', () => {
        expect(card({ rarity: 'Rare' }).get('.card-foil-header').element.children).toHaveLength(1);
    });

    it('take the slot `media` over the picture, without a class on either', () => {
        expect(media(true)).toContain('<div class="card-foil-media"><svg></svg></div>');
        expect(media(false)).toContain('<img src="/moth.svg" alt="Moth">');
    });

    it('take the slot `title` over the prop, at the asked level', () => {
        expect(title(true)).toContain('<h2 class="card-foil-title"><i>Slot</i></h2>');
        expect(title(false)).toContain('<h2 class="card-foil-title">Prop</h2>');
    });

    it('keep what is typed in the slot while the others come and go', async () => {
        const wrapper = mount(
            {
                components: { UiCardFoil },
                props: { on: Boolean },
                data: () => ({ moth: MOTH }),
                template:
                    '<UiCardFoil :number="on ? \'1\' : undefined" :title="on ? \'Moth\' : undefined" :image="on ? undefined : moth"><input></UiCardFoil>'
            },
            { props: { on: false } }
        );
        const input = wrapper.get('input').element;
        await wrapper.setProps({ on: true });

        expect(wrapper.find('h3').exists()).toBe(true);
        expect(wrapper.find('img').exists()).toBe(false);
        expect(wrapper.get('input').element).toBe(input);
    });
});

describe('the emblem', () => {
    it('is not drawn without a picture, and warns once', async () => {
        const warnings = collectWarnings();
        const wrapper = card({}, {}, { emblem });
        await wrapper.setProps({ metal: true });

        expect(wrapper.html({ raw: true })).not.toContain('II');
        expect(warnings).toEqual([expect.stringContaining('`emblem` needs a picture')]);
    });

    it('is drawn on the slot `media`, without a warning', () => {
        const warnings = collectWarnings();
        const wrapper = card({}, {}, { emblem, media: () => <svg /> });

        expect(wrapper.get('.card-foil-media > .card-foil-emblem').text()).toBe('II');
        expect(warnings).toEqual([]);
    });
});

describe('the root', () => {
    it('writes no class for `bands`, and takes the other looks together', () => {
        expect(card({ pattern: 'bands' }).classes()).toEqual(['card-foil']);
        expect(
            card({ pattern: 'cracked', metal: true, frameOnly: true }).classes().toSorted()
        ).toEqual(['card-foil', 'card-foil-cracked', 'card-foil-frame', 'card-foil-metal']);
    });

    it('is off by a class as a block', () => {
        expect(card({ disabled: true }).attributes()).toEqual({ class: 'card-foil disabled' });
    });

    it('is off as a link by its ARIA state alone, and does not send the click', () => {
        const onClick = vi.fn();
        const wrapper = card({ disabled: true, href: '#koi', title: 'Koi' }, { onClick });
        (wrapper.element as HTMLElement).click();

        expect(wrapper.attributes()).toEqual({
            class: 'card-foil',
            role: 'link',
            'aria-disabled': 'true'
        });
        expect(onClick).not.toHaveBeenCalled();
    });

    it('has the tag of `as`, and a link wins over it', () => {
        collectWarnings();

        expect(card({ as: 'article' }).find('article.card-foil').exists()).toBe(true);
        expect(
            card({ as: 'article', href: '#koi', title: 'Koi' }).find('a.card-foil').exists()
        ).toBe(true);
    });

    it('is `active` as the open page only where the motion answers to it', () => {
        const open = { href: '#here', current: true, title: 'Koi' };
        const chosen = card({ ...open, animate: 'active' });

        expect(chosen.classes()).toContain('active');
        expect(chosen.attributes('aria-current')).toBe('page');
        expect(card({ ...open, animate: 'hover' }).classes()).not.toContain('active');
        expect(card({ active: true }).attributes()).toEqual({ class: 'card-foil active' });
    });

    it.each([
        ['#koi', 1],
        [undefined, 0]
    ])('with href %s and a button in the slot warns %i times', async (href, count) => {
        const warnings = collectWarnings();
        const wrapper = card({ href, title: 'Koi' }, {}, { default: () => <button>Go</button> });
        await wrapper.setProps({ metal: true });

        expect(warnings).toHaveLength(count);
    });

    it('takes everything of the app', () => {
        expect(
            card(
                { vars: { tilt: '4deg' } },
                { id: 'koi', class: 'mine', style: 'width: 20em', 'aria-label': 'Koi' }
            ).attributes()
        ).toEqual({
            id: 'koi',
            class: 'card-foil mine',
            style: '--card-foil-tilt: 4deg; width: 20em;',
            'aria-label': 'Koi'
        });
    });

    it('wakes up as the server wrote it, as a link with details', async () => {
        const { html, unmount } = await hydrate({
            render: () => (
                <UiCardFoil
                    title="Koi"
                    image={MOTH}
                    details={[{ label: 'Sky', value: 'Air' }]}
                    href="#koi"
                />
            )
        });

        expect(html).toContain('<dt>Sky</dt>');
        expect(html).not.toMatch(/(class|style)=""/);
        unmount();
    });
});
