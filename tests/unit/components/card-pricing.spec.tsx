/**
 * `UiCardPricing` and its group: how a price is written, and css-ui's order of the parts with any of
 * them missing. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import {
    UiCardPricing,
    UiCardPricingGroup,
    type UiCardPricingProps
} from '@guebbit/vue-ui/card-pricing';
import { type PricePieces, pricePieces } from '../../../src/components/card-pricing/price-pieces';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A plan from JavaScript. */
const plan = (
    props: UiCardPricingProps = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) => mount(UiCardPricing, { props, attrs, slots });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCardPricing, UiCardPricingGroup },
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** The text of the price, as it is copied; `undefined` without one. */
const priceOf = (props: UiCardPricingProps): string | undefined => {
    const price = plan(props).find('.card-price');
    return price.exists() ? price.text() : undefined;
};

/** Every prop that draws something, by the class or tag it draws. */
const FILLED = {
    badge: 'Popular',
    title: 'Team',
    subtitle: 'For teams',
    price: 29,
    text: 'Text',
    features: ['One'],
    note: 'Note'
} as const satisfies UiCardPricingProps;

/** What stands in a plan: its boxes, and in each the pieces of text in order. */
const outline = (props: UiCardPricingProps): string[] => {
    const wrapper = plan(
        props,
        {},
        { default: () => 'Slot', actions: () => 'Go', footer: () => 'Foot' }
    );
    return [...(wrapper.element as HTMLElement).children].map((box) => {
        const words = [...box.querySelectorAll('*'), box]
            .flatMap(({ childNodes }) => [...childNodes])
            .filter(({ nodeType }) => nodeType === Node.TEXT_NODE)
            .toSorted((one, two) =>
                one.compareDocumentPosition(two) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            )
            .map(({ textContent }) => textContent?.trim())
            .filter(Boolean);
        return `${box.className}: ${words.join(' ')}`;
    });
};

describe('the pieces of a price', () => {
    const before = { isCurrencyAfter: false };
    const after = { isCurrencyAfter: true };

    it.each<[string, Parameters<typeof pricePieces>, PricePieces]>([
        ['0 is a price', [0, 'EUR'], { currency: '€', figure: '0', ...before }],
        ['an empty text is none', ['', 'EUR'], { currency: 'EUR', figure: undefined, ...before }],
        ['nor is `null`', [null, 'EUR'], { currency: 'EUR', figure: undefined, ...before }],
        ['a whole number', [29, 'EUR'], { currency: '€', figure: '29', ...before }],
        [
            'the decimals of a currency',
            [29.5, 'EUR'],
            { currency: '€', figure: '29.50', ...before }
        ],
        ['a yen has none', [29.5, 'JPY'], { currency: '¥', figure: '30', ...before }],
        ['a plain number', [29.5], { currency: undefined, figure: '29.5', ...before }],
        ['the minus goes with the figure', [-5, 'EUR'], { currency: '€', figure: '-5', ...before }],
        ['a text beside a code', ['29', 'EUR'], { currency: 'EUR', figure: '29', ...before }],
        ['a sign beside a number', [1234, '€'], { currency: '€', figure: '1,234', ...before }],
        ['small letters are no code', [29, 'eur'], { currency: 'eur', figure: '29', ...before }],
        ['a code nobody uses', [29, 'XYZ'], { currency: 'XYZ', figure: '29', ...before }],
        ['Italian', [29, 'EUR', undefined, 'it'], { currency: '€', figure: '29', ...after }],
        [
            'told to stand before',
            [29, 'EUR', 'start', 'it'],
            { currency: '€', figure: '29', ...before }
        ],
        ['told to stand after', [29, 'EUR', 'end'], { currency: '€', figure: '29', ...after }],
        ['a text, told so too', ['Free', '€', 'end'], { currency: '€', figure: 'Free', ...after }]
    ])('%s', (_, given, pieces) => {
        expect(pricePieces(...given)).toEqual(pieces);
    });

    it('keeps the signs of the language', () => {
        // A narrow space, which a reader does not see and a copied text holds.
        expect(pricePieces(1234.5, 'EUR', undefined, 'fr').figure).toBe('1\u{202F}234,50');
    });

    it.each([NaN, Infinity])('%s is no price', (price) => {
        expect(pricePieces(price, 'EUR').figure).toBeUndefined();
    });

    it('writes in English for a language nobody knows, and says so', () => {
        const warnings = collectWarnings();

        expect(pricePieces(29, 'EUR', undefined, 'en_US').figure).toBe('29');
        // The name of the component, not of a function that no app has written.
        expect(warnings).toEqual([
            expect.stringContaining('UiCardPricing: unknown locale "en_US"')
        ]);
    });
});

describe('the price', () => {
    it('is one phrase, with a space between its pieces', () => {
        const month = { price: 29, currency: 'EUR', period: '/ month' };

        expect(priceOf(month)).toBe('€ 29 / month');
        expect(priceOf({ ...month, locale: 'it' })).toBe('29 € / month');
        expect(priceOf({ price: 0 })).toBe('0');
    });

    it.each<UiCardPricingProps>([{}, { price: '' }, { price: ' ' }])(
        'is not there with %o, nor are currency and period',
        (props) => {
            expect(
                plan({ ...props, currency: 'EUR', period: '/ month' }).findAll('*')
            ).toHaveLength(1);
        }
    );

    it('is left out with one warning when it is not finite', async () => {
        const warnings = collectWarnings();
        const wrapper = plan({ title: 'Team', price: NaN, currency: 'EUR' });
        await wrapper.setProps({ badge: 'New' });

        expect(wrapper.find('.card-price').exists()).toBe(false);
        expect(warnings).toEqual([
            'UiCardPricing: `price` is not a finite number: no price is drawn.'
        ]);
    });

    it('gives its figure to the slot, which stands in its place alone', () => {
        const price = vi.fn(({ figure }: { figure?: string }) => <strong>{figure}</strong>);
        const wrapper = plan({ price: 29.5, currency: 'EUR', period: '/ month' }, {}, { price });

        expect(price).toHaveBeenCalledWith({ figure: '29.50' });
        expect(wrapper.get('.card-price').text()).toBe('€ 29.50 / month');
        expect(wrapper.get('strong').text()).toBe('29.50');
    });

    it('is drawn from the slot alone, with the currency before it', () => {
        const price = vi.fn(() => 'Soon');
        const wrapper = plan({ currency: '€' }, {}, { price });

        expect(price).toHaveBeenCalledWith({ figure: undefined });
        expect(wrapper.get('.card-price').text()).toBe('€ Soon');
    });
});

describe('the order of the parts', () => {
    it('is two blocks, list, buttons and footer in a column', () => {
        expect(outline(FILLED)).toEqual([
            'card-content: Popular Team For teams 29',
            'card-content: Text Slot',
            'card-pricing-features: One',
            'card-actions: Go Note',
            'card-footer: Foot'
        ]);
    });

    it('is a band and one block with the title on top', () => {
        expect(outline({ ...FILLED, titlePlacement: 'header' })).toEqual([
            'card-header card-title: Team',
            'card-content: Popular For teams 29 Text Slot',
            'card-pricing-features: One',
            'card-actions: Go Note',
            'card-footer: Foot'
        ]);
    });

    it('is a block, the list and the price box in a wide plan', () => {
        const wide = { ...FILLED, layout: 'wide' } as const;

        expect(outline(wide)).toEqual([
            'card-content: Popular Team For teams Text Slot',
            'card-pricing-features: One',
            'card-pricing-aside: 29 Go Note',
            'card-footer: Foot'
        ]);
        expect(
            plan(wide, {}, { actions: () => 'Go' })
                .get('.card-pricing-aside')
                .html({ raw: true })
        ).toContain('<div class="card-actions">Go</div><p class="card-subtitle">Note</p>');
    });

    const words = {
        badge: 'Popular',
        title: 'Team',
        subtitle: 'For teams',
        price: '29',
        text: 'Text',
        features: 'One',
        note: 'Note'
    };

    it.each(
        Object.entries(words).flatMap(([prop, word]) =>
            [{}, { titlePlacement: 'header' as const }, { layout: 'wide' as const }].map(
                (form) => ({ prop, word, form })
            )
        )
    )('stays without $prop in $form', ({ prop, word, form }) => {
        const all = outline({ ...FILLED, ...form });
        // Without a title there is no band, so its one block becomes two.
        const base = prop === 'title' && form.titlePlacement ? outline(FILLED) : all;
        const expected = base
            .map((box) =>
                box.replace(word === 'Team' ? / Team/ : new RegExp(` ${word}(?= |$)`), '')
            )
            .filter((box) => !box.endsWith(':'));

        expect(outline({ ...FILLED, ...form, [prop]: undefined })).toEqual(expected);
    });

    it('has the badge next to the name', () => {
        const next = '<span class="card-pricing-label">Popular</span>';

        expect(plan(FILLED).html({ raw: true })).toContain(`${next}<h3 class="card-title">`);
        expect(plan({ ...FILLED, titlePlacement: 'header' }).html({ raw: true })).toContain(
            `Team</h3><div class="card-content">${next}`
        );
    });

    it('has no box for nothing', () => {
        expect(
            htmlOf(
                '<UiCardPricing :features="[]" title=""><b v-if="false" /><template #title><b v-if="false" /></template><template #actions><b v-if="false" /></template><template #footer> </template></UiCardPricing>'
            )
        ).toBe('<div class="card-pricing"></div>');
    });

    it.each([
        [{}, '<div class="card-actions"><p class="card-subtitle">Note</p></div>'],
        [
            { layout: 'wide' },
            '<div class="card-pricing-aside"><p class="card-subtitle">Note</p></div>'
        ]
    ] as const)('has the note alone with %o', (form, html) => {
        const children = plan({ note: 'Note', ...form }).findAll('.card-pricing > *');

        expect(
            children.map((child) => child.html({ raw: true }).replaceAll(/<!--.*?-->/g, ''))
        ).toEqual([html]);
    });

    it('keeps the title of a wide plan in the text, with one warning', async () => {
        const warnings = collectWarnings();
        const wrapper = plan({ title: 'Team', layout: 'wide', titlePlacement: 'header' });
        await wrapper.setProps({ badge: 'New' });

        expect(wrapper.find('.card-header').exists()).toBe(false);
        expect(wrapper.get('.card-content > .card-title').text()).toBe('Team');
        expect(warnings).toEqual([expect.stringContaining('a wide plan has no band')]);
    });

    it('keeps what is typed in the text while the parts around it come and go', async () => {
        const wrapper = mount(
            {
                components: { UiCardPricing },
                props: { on: Boolean },
                template: `<UiCardPricing :title="on ? 'Team' : undefined" :price="on ? 29 : undefined" :features="on ? ['One'] : []" :text="on ? 'Text' : undefined"><input></UiCardPricing>`
            },
            { props: { on: false } }
        );
        const input = wrapper.get('input').element;
        await wrapper.setProps({ on: true });

        expect(wrapper.findAll('.card-pricing > *')).toHaveLength(3);
        expect(wrapper.get('input').element).toBe(input);
    });
});

describe('the slots', () => {
    const template = `<UiCardPricing title="Prop" :price="29" :features="['One', 'Two']">
        <template #title><b v-if="ON">Slot</b></template>
        <template #price="{ figure }"><b v-if="ON">only {{ figure }}</b></template>
        <template #feature="{ feature, index }"><b v-if="ON && index === 1">{{ index }} {{ feature }}</b></template>
    </UiCardPricing>`;

    it('win over their props', () => {
        const html = htmlOf(template.replaceAll('ON', 'true'));

        expect(html).toContain('<h3 class="card-title"><b>Slot</b></h3>');
        expect(html).toContain('<div class="card-price"><b>only 29</b></div>');
        expect(html).toContain('<li>One</li><li><b>1 Two</b></li>');
    });

    it('give the props back where they draw nothing', () => {
        const html = htmlOf(template.replaceAll('ON', 'false'));

        expect(html).toContain('<h3 class="card-title">Prop</h3>');
        expect(html).toContain('<div class="card-price">29</div>');
        expect(html).toContain('<li>One</li><li>Two</li>');
    });
});

describe('the root', () => {
    it.each(['outlined', 'plain'] as const)(
        'warns once about a featured plan with %s',
        async (variant) => {
            const warnings = collectWarnings();
            const wrapper = plan({ featured: true, variant });
            await wrapper.setProps({ badge: 'New' });

            expect(wrapper.classes()).toEqual([
                'card-pricing',
                'card-pricing-featured',
                `card-${variant}`
            ]);
            expect(warnings).toEqual([expect.stringContaining('no use on a `featured` plan')]);
        }
    );

    it('takes everything of the app and is never a link', () => {
        const wrapper = plan(
            { as: 'article', headingLevel: 2, title: 'Team', vars: { 'price-size': '2em' } },
            { id: 'team', class: 'mine', style: 'width: 20em' }
        );

        expect(wrapper.html()).toMatch(/^<article /);
        expect(wrapper.find('h2').exists()).toBe(true);
        expect(wrapper.attributes()).toEqual({
            id: 'team',
            class: 'card-pricing mine',
            style: '--card-pricing-price-size: 2em; width: 20em;'
        });
    });
});

describe('the group', () => {
    it('has the plans as its children, with nothing between', () => {
        const wrapper = mount(
            page(
                `<UiCardPricingGroup id="plans" :vars="{ 'group-gap': '1em' }"><UiCardPricing v-for="name in ['A', 'B', 'C']" :key="name" :title="name" /></UiCardPricingGroup>`
            )
        );

        expect(wrapper.findAll('.card-pricing-group > .card-pricing')).toHaveLength(3);
        expect(wrapper.attributes()).toEqual({
            id: 'plans',
            class: 'card-pricing-group',
            style: '--card-pricing-group-gap: 1em;'
        });
    });
});

/** The text of every price in it. */
const prices = (root: HTMLElement): (string | null)[] =>
    [...root.querySelectorAll('.card-price')].map(({ textContent }) => textContent);

describe('on the server', () => {
    it.each(['en', 'it', 'fr', 'ar'])(
        'writes the price the browser keeps, in %s',
        async (locale) => {
            const { html, place, unmount } = await hydrate({
                render: () => (
                    <UiCardPricingGroup>
                        <UiCardPricing
                            {...FILLED}
                            price={1234.5}
                            currency="EUR"
                            period="/ 1"
                            locale={locale}
                        />
                        <UiCardPricing
                            {...FILLED}
                            layout="wide"
                            price={99}
                            currency="EUR"
                            locale={locale}
                        >
                            <p>Text</p>
                        </UiCardPricing>
                    </UiCardPricingGroup>
                )
            });
            const sent = document.createElement('div');
            sent.innerHTML = html;

            expect(prices(place)).toEqual(prices(sent));
            expect(prices(place)[0]).toContain('€');
            expect(html).not.toMatch(/(class|style)=""/);
            unmount();
        }
    );
});
