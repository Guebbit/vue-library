/**
 * `UiCard`: where each prop and slot is drawn, what is left out, and what it warns about. That the
 * markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, nextTick, ref } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { UiCard } from '@guebbit/vue-ui/card';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCard, Icon: { template: '<svg class="mine" />' } },
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** What stands directly under the card, by the first class of each, or its tag. */
const childrenOf = (template: string): string[] =>
    [...mount(page(template)).get('.card').element.children].map(
        ({ classList, tagName }) => classList.item(0) ?? tagName.toLowerCase()
    );

const PICTURE = `{ src: '/a.svg', alt: '' }`;

const OTHER = `{ src: '/b.svg', alt: '' }`;

/** One element in each slot. */
const EVERY_SLOT = `
    <template #alert><svg /></template>
    <template #background><video class="in-background" /></template>
    <template #media><video class="in-media" /></template>
    <template #root><i class="belt" /></template>
    <template #header>H</template>
    <template #default>D</template>
    <template #footer>F</template>
    <template #corner><svg /></template>`;

describe('the order under the root', () => {
    it('is alert, pictures, the free slot, the sections, the corner', () => {
        expect(
            childrenOf(
                `<UiCard alert="top" title="T" :background="${PICTURE}" :image="${PICTURE}">${EVERY_SLOT}</UiCard>`
            )
        ).toEqual([
            'card-alert',
            'card-background',
            'in-background',
            'card-media',
            'in-media',
            'belt',
            'card-header',
            'card-content',
            'card-footer',
            'card-actions'
        ]);
    });

    it.each([
        'direction="column"',
        'direction="row"',
        'direction="row-reverse"',
        'direction="media-left"',
        'direction="media-right"',
        'alert="top"',
        'alert="bottom"',
        'alert="left"',
        'alert="right"'
    ])('keeps the slot `root` directly under the card with %s', (option) => {
        const wrapper = mount(page(`<UiCard ${option} title="T">${EVERY_SLOT}</UiCard>`));
        collectWarnings();

        expect(wrapper.findAll('.card > .belt')).toHaveLength(1);
    });

    it.each([
        ['two sections beside a picture', 'direction="media-left"', '<p>D</p>', ['div']],
        ['two sections beside an alert', 'alert="right"', '<p>D</p>', ['div']],
        ['one section beside a picture', 'direction="media-right"', '', ['card-header']],
        ['two sections in a row', 'direction="row"', '<p>D</p>', ['card-header', 'card-content']],
        ['two sections under an alert', 'alert="top"', '<p>D</p>', ['card-header', 'card-content']]
    ])('%s', (_, option, content, children) => {
        expect(
            childrenOf(`<UiCard ${option} title="T" title-placement="header">${content}</UiCard>`)
        ).toEqual(children);
    });
});

describe('what is empty', () => {
    it('writes one class and nothing else when nothing is set', () => {
        expect(htmlOf('<UiCard />')).toBe('<div class="card"></div>');
    });

    it.each(['<b v-if="false" />', '<!-- later -->', '{{ " " }}'])(
        'draws no part for slots that hold %s',
        (nothing) => {
            const warnings = collectWarnings();
            const slots = [
                'default',
                'title',
                'subtitle',
                'header',
                'footer',
                'actions',
                'corner',
                'alert',
                'media',
                'background',
                'root'
            ]
                .map((name) => `<template #${name}>${nothing}</template>`)
                .join('');

            expect(
                childrenOf(
                    `<UiCard direction="media-left" media-zoom animate="hover">${slots}</UiCard>`
                )
            ).toEqual([]);
            expect(warnings).toEqual([]);
        }
    );

    it('writes no empty class and no empty style on the server', async () => {
        const html = await renderToString(
            createSSRApp(
                page(
                    `<UiCard alert="left" title="T" subtitle="S" title-placement="header" :image="${PICTURE}" :active-image="${OTHER}">${EVERY_SLOT}</UiCard>`
                )
            )
        );

        expect(html).toContain('card-content');
        expect(html).not.toMatch(/(class|style)=""/);
    });
});

describe('title and subtitle', () => {
    it('are a heading of the asked level and a quiet line', () => {
        expect(htmlOf('<UiCard title="T" subtitle="S" :heading-level="2" />')).toBe(
            '<div class="card"><div class="card-content"><h2 class="card-title">T</h2><div class="card-subtitle">S</div></div></div>'
        );
    });

    it('stand in one heading in the header, a space between them', () => {
        expect(htmlOf('<UiCard title="T" subtitle="S" title-placement="header" />')).toBe(
            '<div class="card"><div class="card-header"><h3 class="card-title">T <span class="card-subtitle">S</span></h3></div></div>'
        );
    });

    it('leaves the subtitle in the content when there is no title', () => {
        expect(htmlOf('<UiCard subtitle="S" title-placement="header" />')).toBe(
            '<div class="card"><div class="card-content"><div class="card-subtitle">S</div></div></div>'
        );
    });

    it('the slots win over the props', () => {
        const wrapper = mount(
            page(
                '<UiCard title="prop" subtitle="prop"><template #title><b>slot</b></template><template #subtitle>line</template></UiCard>'
            )
        );

        expect(wrapper.get('h3.card-title > b').text()).toBe('slot');
        expect(wrapper.text()).not.toContain('prop');
        expect(wrapper.get('.card-subtitle').text()).toBe('line');
    });
});

describe('the actions', () => {
    it.each([
        ['footer', '.card-footer.card-section-end > .card-actions'],
        ['header', '.card-header.card-section-end > .card-actions'],
        ['content', '.card-content > .card-actions.card-section-end']
    ])('stand in the %s, which holds their alignment', (placement, place) => {
        const wrapper = mount(
            page(
                `<UiCard title="T" actions-placement="${placement}" actions-align="end"><template #actions><button /></template></UiCard>`
            )
        );

        expect(wrapper.find(place).exists()).toBe(true);
        expect(wrapper.findAll('.card-section-end')).toHaveLength(1);
        expect(wrapper.classes()).not.toContain('card-section-end');
    });

    it('align nothing when there are none', () => {
        expect(htmlOf('<UiCard actions-align="end"><template #footer>F</template></UiCard>')).toBe(
            '<div class="card"><div class="card-footer">F</div></div>'
        );
    });

    it('give the icon class to an svg and a picture, never to a component', () => {
        expect(
            htmlOf(
                '<UiCard><template #actions><svg /><img alt=""><svg class="card-icon" /><Icon /><button /></template></UiCard>'
            )
        ).toBe(
            '<div class="card"><div class="card-footer"><div class="card-actions"><svg class="card-icon"></svg><img alt="" class="card-icon"><svg class="card-icon"></svg><svg class="mine"></svg><button></button></div></div></div>'
        );
    });

    it('in the alert, a component is an icon and a picture is not', () => {
        expect(
            htmlOf('<UiCard alert="top"><template #alert><Icon /><img alt=""></template></UiCard>')
        ).toBe(
            '<div class="card card-alert-top"><div class="card-alert"><svg class="mine card-icon"></svg><img alt=""></div></div>'
        );
    });
});

describe('the pictures', () => {
    it.each([
        ['one', `:image="${PICTURE}"`, '<img src="/a.svg" alt="" class="card-media">'],
        [
            'one that grows',
            `media-zoom :image="${PICTURE}"`,
            '<div class="card-media"><img src="/a.svg" alt=""></div>'
        ],
        [
            'a second over the first',
            `:image="${PICTURE}" :active-image="${OTHER}"`,
            '<div class="card-media"><img src="/a.svg" alt=""><img src="/b.svg" alt="" class="show-on-active"></div>'
        ],
        [
            'a second behind the text',
            `:background="${PICTURE}" :active-image="${OTHER}"`,
            '<img src="/a.svg" alt="" class="card-background"><img src="/b.svg" alt="" class="card-background show-on-active">'
        ]
    ])('%s', (_, props, drawn) => {
        const className = props.startsWith('media-zoom') ? 'card card-media-zoom' : 'card';

        expect(htmlOf(`<UiCard ${props} />`)).toBe(`<div class="${className}">${drawn}</div>`);
    });

    it('puts the app’s media in one box when it grows, without a class of its own', () => {
        expect(htmlOf('<UiCard media-zoom><template #media><video /></template></UiCard>')).toBe(
            '<div class="card card-media-zoom"><div class="card-media"><video></video></div></div>'
        );
    });
});

describe('a link', () => {
    it('is one `a`, and loses its address when disabled', () => {
        const link = mount(() => <UiCard href="/x" target="_blank" title="T" />);
        const off = mount(() => <UiCard href="/x" disabled title="T" />);

        expect(link.html()).toContain('<a href="/x" class="card" target="_blank">');
        expect(off.attributes()).toEqual({
            class: 'card',
            role: 'link',
            'aria-disabled': 'true'
        });
        expect(mount(() => <UiCard disabled title="T" />).classes()).toContain('disabled');
    });

    it.each([
        ['active', true],
        ['hover', false],
        ['always', false]
    ] as const)('that is current, with animate="%s"', (animate, isActive) => {
        const wrapper = mount(() => <UiCard href="/x" current animate={animate} />);

        expect(wrapper.attributes('aria-current')).toBe('page');
        expect(wrapper.classes('active')).toBe(isActive);
    });
});

describe('the content section', () => {
    it('takes attributes of its own beside its class', () => {
        const wrapper = mount(() => (
            <UiCard
                title="T"
                contentAttrs={{ class: 'mine', style: 'padding: 1px', id: 'c' }}
                vars={{ padding: '12px' }}
                style="color: red"
            />
        ));

        expect(wrapper.get('.card-content').attributes()).toEqual({
            class: 'card-content mine',
            style: 'padding: 1px;',
            id: 'c'
        });
        expect(wrapper.attributes('style')).toBe('--card-padding: 12px; color: red;');
    });
});

it('takes over its own html from the server without a warning', async () => {
    const card = page(
        `<UiCard alert="left" title="T" subtitle="S" title-placement="header" :image="${PICTURE}">${EVERY_SLOT}</UiCard>`
    );
    document.body.innerHTML = await renderToString(createSSRApp(card));
    const drawn = document.body.outerHTML;

    createSSRApp(card).mount(document.body);

    expect(document.body.outerHTML).toBe(drawn);
});

it('keeps what the user typed when a header comes later, and a footer', async () => {
    const isLate = ref(false);
    const wrapper = mount(
        defineComponent({
            components: { UiCard },
            setup: () => ({ isLate }),
            template:
                '<UiCard><template v-if="isLate" #header>H</template><input><template v-if="isLate" #footer>F</template></UiCard>'
        })
    );
    const field = wrapper.get('input');
    await field.setValue('typed');

    isLate.value = true;
    await nextTick();

    expect(wrapper.get('.card-header').text()).toBe('H');
    expect(wrapper.get('.card-footer').text()).toBe('F');
    expect(wrapper.get('input').element).toBe(field.element);
    expect(wrapper.get('input').element.value).toBe('typed');
});

it.each([
    ['Text', false],
    ['Text<template #footer>F</template>', true]
])('beside a picture %s stands in a plain box: %s', (inner, isBoxed) => {
    const card = mount(page(`<UiCard direction="media-left">${inner}</UiCard>`));

    expect(card.find('.card > div:not([class])').exists()).toBe(isBoxed);
});

describe('misuse', () => {
    it.each([
        ['push-down', 'pushDown'],
        ['media-zoom', 'mediaZoom'],
        [`:active-image="${PICTURE}"`, 'activeImage']
    ])('%s without `animate` warns', (attribute, option) => {
        const warnings = collectWarnings();

        mount(page(`<UiCard ${attribute}>Text</UiCard>`));

        expect(warnings).toEqual([`UiCard: \`${option}\` never shows without \`animate\`.`]);

        warnings.length = 0;
        mount(page(`<UiCard ${attribute} animate="hover">Text</UiCard>`));

        expect(warnings).toEqual([]);
    });

    it('a link without a name warns', () => {
        const warnings = collectWarnings();

        mount(page('<UiCard href="/x"><template #media><svg /></template></UiCard>'));

        expect(warnings).toEqual([
            'UiCard: a link without words has no name for a screen reader: write words in it, or set `aria-label`.'
        ]);
    });

    it('`as` on a link warns, and says where the tag goes', () => {
        const warnings = collectWarnings();

        const wrapper = mount(page('<UiCard as="li" title="T" href="/x" />'));

        expect(wrapper.html()).toMatch(/^<a /);
        expect(warnings).toEqual([
            'UiCard: `as="li"` does nothing with `href` or `to`: it is an `<a>`. Put the `<li>` around it.'
        ]);
    });

    it('an alert without a place warns once and is drawn', () => {
        const warnings = collectWarnings();
        const template = '<UiCard><template #alert><svg /></template></UiCard>';

        const wrapper = mount(page(`<div>${template}${template}</div>`));

        expect(wrapper.findAll('.card-alert')).toHaveLength(2);
        expect(warnings).toEqual([expect.stringContaining('the slot `alert` has no place')]);
    });

    it('a control inside a link warns, an icon does not', () => {
        const warnings = collectWarnings();

        mount(page('<UiCard title="T" href="/x"><template #actions><svg /></template></UiCard>'));

        expect(warnings).toEqual([]);

        mount(
            page('<UiCard title="T" href="/x"><template #actions><button /></template></UiCard>')
        );

        expect(warnings).toEqual([expect.stringContaining('a link cannot hold another link')]);
    });

    it('a control in a card that is no link is right', () => {
        const warnings = collectWarnings();

        mount(page('<UiCard><template #actions><button /></template></UiCard>'));

        expect(warnings).toEqual([]);
    });
});
