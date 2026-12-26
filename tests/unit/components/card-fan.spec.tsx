/**
 * `UiCardFan` and `UiCardFanCard`: which slot is up, the open page, the slot `item`, and a fan that is
 * off. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { createMemoryHistory, createRouter, type Router } from 'vue-router';
import {
    UiCardFan,
    UiCardFanCard,
    type UiCardFanCardProps,
    type UiCardFanItem
} from '@guebbit/vue-ui/card-fan';
import { asStub } from '../../support/stub';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const LAKE = { title: 'Lake', href: '#lake' };

const PEAK = { title: 'Peak', href: '#peak' };

/** Three pages of an app. */
const PAGES: UiCardFanItem[] = [
    { title: 'Home', to: '/' },
    { title: 'Walks', to: '/walks' },
    { title: 'Huts', to: '/huts' }
];

const fan = (
    items: readonly UiCardFanItem[],
    props: Record<string, unknown> = {},
    item?: (scope: Record<string, unknown>) => unknown
) =>
    mount(UiCardFanAny, {
        props: { items, ...props },
        slots: item ? { item } : {}
    }) as VueWrapper;

/** The fan without its item type, which `mount` cannot carry. */
const UiCardFanAny = asStub<Component>(UiCardFan);

const card = (
    props: UiCardFanCardProps = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) => mount(UiCardFanCard, { props, attrs, slots });

/** An app's page, compiled as a template. */
const page = (template: string, data: Record<string, unknown> = {}): Component => ({
    components: { UiCardFan, UiCardFanCard },
    data: () => data,
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string, data?: Record<string, unknown>): string =>
    mount(page(template, data))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** A card with a picture and something in the slot `media`. */
const media = (inner: string) =>
    htmlOf(
        `<UiCardFanCard :image="{ src: '/a.svg', alt: 'A' }"><template #media>${inner}</template></UiCardFanCard>`
    );

/** A router at the first page. */
const openRouter = async (): Promise<Router> => {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: ['/', '/walks', '/huts'].map((path) => ({
            path,
            component: { render: () => null }
        }))
    });
    await router.push('/');
    return router;
};

/** The cards that are up, and those marked as the open page. */
const markedIn = (place: Element): string[][] =>
    ['li.active', '[aria-current="page"]'].map((selector) =>
        [...place.querySelectorAll(selector)].map((element) => element.textContent)
    );

describe('the list', () => {
    it('is empty without cards, and says nothing', () => {
        const warnings = collectWarnings();

        expect(
            fan([])
                .html({ raw: true })
                .replaceAll(/<!--.*?-->/g, '')
        ).toBe('<ul class="card-fan"></ul>');
        expect(warnings).toEqual([]);
    });

    it('writes nothing that was not asked for, on the server either', async () => {
        const { html, unmount } = await hydrate({ render: () => <UiCardFan items={[LAKE]} /> });

        expect(html.replaceAll(/<!--.*?-->/g, '')).toBe(
            '<ul class="card-fan"><li><a href="#lake" class="card-fan-card"><strong class="card-fan-title">Lake</strong></a></li></ul>'
        );
        unmount();
    });

    it('has the name in `label`, and none when that is blank', () => {
        expect(fan([LAKE], { label: 'Walks' }).attributes('aria-label')).toBe('Walks');
        expect(fan([LAKE], { label: ' ' }).attributes()).toEqual({ class: 'card-fan' });
    });

    it('skips a card that is not there yet', () => {
        const items = [LAKE, null, PEAK] as readonly UiCardFanItem[];

        expect(
            fan(items)
                .findAll('li')
                .map((slot) => slot.text())
        ).toEqual(['Lake', 'Peak']);
    });

    it('moves the same elements with `itemKey`', async () => {
        const wrapper = fan([LAKE, PEAK], { itemKey: (item: UiCardFanItem) => item.title });
        const [lake, peak] = wrapper.findAll('li').map((slot) => slot.element);
        await wrapper.setProps({ items: [PEAK, LAKE] });

        expect(wrapper.findAll('li').map((slot) => slot.element)).toEqual([peak, lake]);
        expect(lake.textContent).toBe('Lake');
    });
});

describe('a card without a link', () => {
    it('is a plain element, and warns once', async () => {
        const warnings = collectWarnings();
        const wrapper = fan([{ title: 'Lake' }, { title: 'Peak' }]);
        await wrapper.setProps({ closed: true });

        expect(
            wrapper
                .get('li > *')
                .html({ raw: true })
                .replaceAll(/<!--.*?-->/g, '')
        ).toBe('<div class="card-fan-card"><strong class="card-fan-title">Lake</strong></div>');
        expect(warnings).toEqual([expect.stringContaining('neither `href` nor `to`')]);
    });

    it('and a link without a name, warn once each', async () => {
        const warnings = collectWarnings();
        const nameless = { title: '', href: '#a', image: { src: '/a.svg', alt: '' } };
        const wrapper = fan([nameless, { ...nameless, title: ' ' }, LAKE]);
        await wrapper.setProps({ closed: true });

        expect(warnings).toEqual([
            'UiCardFan: a link without words has no name for a screen reader: give the item a `title`.'
        ]);
    });

    it.each([
        ['its picture names it', { title: '', href: '#a', image: { src: '/a.svg', alt: 'Lake' } }],
        ['the slot `item` draws it', { title: '', href: '#a' }]
    ])('needs no title when %s', (words, item) => {
        const warnings = collectWarnings();
        fan([item], {}, words.startsWith('the slot') ? () => <a href="#a">Go</a> : undefined);

        expect(warnings).toEqual([]);
    });

    it('is fine when the slot `item` draws it', () => {
        const warnings = collectWarnings();
        fan([{ title: 'Lake' }], {}, () => <button>Go</button>);

        expect(warnings).toEqual([]);
    });
});

describe('the card that is up', () => {
    it('is marked on its slot: by `active` alone without ARIA, by `current` with it', () => {
        const wrapper = fan([{ ...LAKE, active: true }, { ...PEAK, current: true }, LAKE]);

        expect(markedIn(wrapper.element as Element)).toEqual([['Lake', 'Peak'], ['Peak']]);
        expect(wrapper.findAll('li')[2].attributes()).toEqual({});
    });

    it('is the open page on the server too, and moves with the route', async () => {
        const router = await openRouter();
        const { html, place, unmount } = await hydrate(
            { render: () => <UiCardFan items={PAGES} label="Pages" /> },
            (app) => app.use(router)
        );

        expect(html).toMatch(/<li class="active"><a[^>]* aria-current="page"[^>]*>/);
        expect(markedIn(place)).toEqual([['Home'], ['Home']]);

        await router.push('/walks');
        await flushPromises();
        expect(markedIn(place)).toEqual([['Walks'], ['Walks']]);
        unmount();
    });

    it('is never the open page with `current` false', async () => {
        const router = await openRouter();
        const { place, unmount } = await hydrate(
            { render: () => <UiCardFan items={[{ ...PAGES[0], current: false }]} /> },
            (app) => app.use(router)
        );

        expect(markedIn(place)).toEqual([[], []]);
        unmount();
    });
});

describe('the slot `item`', () => {
    it('is told all about its card', async () => {
        const router = await openRouter();
        const item = vi.fn(() => <b />);
        const items = [LAKE, { ...PEAK, active: true }, PAGES[0]];
        mount(UiCardFanAny, {
            props: { items, disabled: true },
            slots: { item },
            global: { plugins: [router] }
        });

        expect(item.mock.calls).toEqual([
            [{ item: LAKE, index: 0, active: false, current: false, disabled: true }],
            [{ item: items[1], index: 1, active: true, current: false, disabled: true }],
            [{ item: items[2], index: 2, active: true, current: true, disabled: true }]
        ]);
    });

    it('gives an item the built-in face where it draws nothing', () => {
        expect(
            htmlOf(
                '<UiCardFan :items="items"><template #item="{ item, index }"><b v-if="index">{{ item.title }}</b></template></UiCardFan>',
                { items: [LAKE, PEAK] }
            )
        ).toBe(
            '<ul class="card-fan"><li><a href="#lake" class="card-fan-card"><strong class="card-fan-title">Lake</strong></a></li><li><b>Peak</b></li></ul>'
        );
    });

    it('follows what the app changes in it', async () => {
        const wrapper = mount(
            {
                components: { UiCardFan },
                props: { price: String },
                data: () => ({ items: [LAKE] }),
                template:
                    '<UiCardFan :items="items"><template #item><b>{{ price }}</b></template></UiCardFan>'
            },
            { props: { price: '40' } }
        );
        await wrapper.setProps({ price: '55' });

        expect(wrapper.get('b').text()).toBe('55');
    });
});

describe('a fan that is off', () => {
    it('has links that lead nowhere', () => {
        const wrapper = fan([LAKE, PEAK], { disabled: true });

        expect(wrapper.classes()).toEqual(['card-fan', 'disabled']);
        for (const link of wrapper.findAll('a'))
            expect(link.attributes()).toEqual({
                class: 'card-fan-card',
                role: 'link',
                'aria-disabled': 'true'
            });
    });
});

describe('`UiCardFanCard`', () => {
    it('takes the slot `media` over the picture, and gives either the class', () => {
        expect(media('<svg />')).toBe(
            '<div class="card-fan-card"><svg class="card-fan-media"></svg></div>'
        );
        expect(media('<i v-for="n in 2" class="card-fan-media" />')).toBe(
            '<div class="card-fan-card"><i class="card-fan-media"></i><i class="card-fan-media"></i></div>'
        );
        expect(media('<svg v-if="false" />')).toBe(
            '<div class="card-fan-card"><img src="/a.svg" alt="A" class="card-fan-media"></div>'
        );
    });

    it('draws the default slot after the text', () => {
        expect(htmlOf('<UiCardFanCard title="Lake" text="Row out">€ 40</UiCardFanCard>')).toBe(
            '<div class="card-fan-card"><strong class="card-fan-title">Lake</strong><span class="card-fan-text">Row out</span>€ 40</div>'
        );
    });

    it('has the tag of `as`, and a link wins over it', () => {
        collectWarnings();

        expect(card({ as: 'article' }).find('article.card-fan-card').exists()).toBe(true);
        expect(
            card({ ...LAKE, as: 'article' })
                .find('a.card-fan-card')
                .exists()
        ).toBe(true);
    });

    it('is off as a link, without its click, and unchanged as a block', () => {
        const onClick = vi.fn();
        const link = card({ ...LAKE, disabled: true }, { onClick });
        (link.element as HTMLElement).click();

        expect(link.attributes()).toEqual({
            class: 'card-fan-card',
            role: 'link',
            'aria-disabled': 'true'
        });
        expect(onClick).not.toHaveBeenCalled();
        expect(card({ disabled: true }).attributes()).toEqual({ class: 'card-fan-card' });
    });

    it.each([
        ['#lake', 1],
        [undefined, 0]
    ])('with href %s and a link inside warns %i times', async (href, count) => {
        const warnings = collectWarnings();
        const wrapper = card({ title: 'Lake', href }, {}, { default: () => <a href="#x">X</a> });
        await wrapper.setProps({ text: 'Row out' });

        expect(warnings).toHaveLength(count);
    });
});
