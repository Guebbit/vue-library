/**
 * `UiPanelBento`, `UiPanelBentoTile` and `UiPanelBentoScene`: what a tile draws and in which order,
 * when its media is hidden from screen readers, its root, and each warning. That the markup equals
 * css-ui's is `tests/contract/markup.spec.ts`; focus and light are
 * `tests/browser/keyboard/panel-bento.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, defineComponent, reactive } from 'vue';
import { afterEach, describe, expect, it } from 'vitest';
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui/panel-bento';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile },
        setup: () => ({ s: state }),
        template
    });

let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Mounts a page in the document. */
const show = (template: string, state?: object) => {
    const wrapper = mount(page(template, state), { attachTo: document.body });
    mounted.push(wrapper);
    return wrapper;
};

/** Without Vue's comments. */
const plain = (html: string): string => html.replaceAll(/<!--.*?-->/g, '');

/** One tile in a grid. */
const inGrid = (props: string, slots = ''): string =>
    `<UiPanelBento><UiPanelBentoTile ${props}>${slots}</UiPanelBentoTile></UiPanelBento>`;

/** The tile alone, as html. */
const tileOf = (props: string, slots = ''): string =>
    plain(show(inGrid(props, slots)).get('.bento-tile').html({ raw: true }));

const PICTURE = ":image=\"{ src: '/a.svg', alt: 'A' }\"";

const LINE = '<UiPanelBentoScene kind="line" />';

describe('UiPanelBentoTile: what it draws', () => {
    it.each(['', 'overline="" title="" text=""'])('is empty with `%s`', (props) => {
        expect(tileOf(props)).toBe('<div class="bento-tile"></div>');
    });

    it('is empty with slots that hold nothing', () => {
        expect(
            tileOf(
                '',
                '<template #title> </template><template #media><i v-if="false" /></template>'
            )
        ).toBe('<div class="bento-tile"></div>');
    });

    it('draws the texts, the free content, then the media', () => {
        expect(tileOf(`overline="O" title="T" text="X" ${PICTURE}`, '<u>own</u>')).toBe(
            '<div class="bento-tile"><p class="bento-label">O</p><h3 class="bento-title">T</h3>' +
                '<p class="bento-text">X</p><u>own</u>' +
                '<div class="bento-media"><img src="/a.svg" alt="A"></div></div>'
        );
    });

    it('draws the media first with `media-placement="top"`', () => {
        expect(tileOf(`title="T" media-placement="top" ${PICTURE}`)).toBe(
            '<div class="bento-tile"><div class="bento-media"><img src="/a.svg" alt="A"></div>' +
                '<h3 class="bento-title">T</h3></div>'
        );
    });

    it('the slots win over `title` and `image`', () => {
        expect(
            tileOf(
                `title="T" :heading-level="2" ${PICTURE}`,
                '<template #title><b>own</b></template><template #media><u>own</u></template>'
            )
        ).toBe(
            '<div class="bento-tile"><h2 class="bento-title"><b>own</b></h2>' +
                '<div class="bento-media"><u>own</u></div></div>'
        );
    });

    it('keeps what the app put inside when a text comes later', async () => {
        const state = reactive({ title: '' });
        const wrapper = show(
            inGrid(':overline="s.title" :title="s.title" :text="s.title"', '<input id="own">'),
            state
        );
        const own = wrapper.get('#own').element;

        state.title = 'T';
        await flushPromises();

        expect(wrapper.get('h3').text()).toBe('T');
        expect(wrapper.get('#own').element === own).toBe(true);
    });
});

describe('UiPanelBentoTile: the media and screen readers', () => {
    it.each([
        ['a scene', LINE, 'true'],
        ['a scene behind `v-if`', '<UiPanelBentoScene v-if="true" kind="line" />', 'true'],
        [
            'scenes from `v-for`',
            '<UiPanelBentoScene v-for="n in 2" :key="n" kind="line" />',
            'true'
        ],
        ['a scene with a comment', `<!-- why -->${LINE}`, 'true'],
        ['a picture', '<img src="/a.svg" alt="A">', undefined],
        ['a scene beside a text', `${LINE}Six months`, undefined],
        ['a scene beside a picture', `${LINE}<img src="/a.svg" alt="A">`, undefined]
    ])('%s: hidden is %s', (_, content, hidden) => {
        const media = show(inGrid('', `<template #media>${content}</template>`)).get(
            '.bento-media'
        );

        expect(media.attributes('aria-hidden')).toBe(hidden);
    });

    it('a picture in `image` is not hidden', () => {
        expect(show(inGrid(PICTURE)).get('.bento-media').attributes()).toEqual({
            class: 'bento-media'
        });
    });
});

describe('UiPanelBentoTile: its root', () => {
    it.each([
        ['disabled', '<div class="bento-tile disabled"></div>'],
        [
            'href="#x" disabled aria-label="X"',
            '<a role="link" aria-disabled="true" class="bento-tile" aria-label="X"></a>'
        ],
        [
            'href="#x" current aria-label="X"',
            '<a href="#x" aria-current="page" class="bento-tile" aria-label="X"></a>'
        ],
        ['active animate="always"', '<div class="bento-tile animate-active active"></div>'],
        [
            'as="article" span="large" filled',
            '<article class="bento-tile bento-large bento-filled"></article>'
        ]
    ])('with `%s`', (props, html) => {
        expect(tileOf(props)).toBe(html);
    });
});

describe('UiPanelBentoScene', () => {
    it.each([
        ['kind="line"', 1],
        ['kind="orbit"', 3],
        ['kind="chat"', 3],
        ['kind="toggles"', 3],
        ['kind="bars"', 6],
        ['kind="bars" :bars="5"', 5],
        ['kind="bars" :bars="7"', 7],
        ['kind="bars" :bars="null"', 6]
    ])('with `%s` it has %i empty pieces', (props, count) => {
        expect(show(`<UiPanelBentoScene ${props} />`).findAll('i:empty')).toHaveLength(count);
    });

    it('ignores `bars` with another drawing, and warns', () => {
        const warnings = collectWarnings();

        expect(show('<UiPanelBentoScene kind="orbit" :bars="7" />').findAll('i')).toHaveLength(3);
        expect(warnings).toEqual(['UiPanelBentoScene: `bars` does nothing without `kind="bars"`.']);
    });
});

const OUTSIDE =
    'UiPanelBentoTile: must be a direct child of `UiPanelBento`, which counts its tiles.';

const LIST =
    'UiPanelBentoTile: `as="ul"` on the grid and `as="li"` on every tile belong together. In a list, put a link inside the tile.';

describe('UiPanelBentoTile: its warnings', () => {
    it.each([
        ['alone', '<UiPanelBentoTile title="T" />', [OUTSIDE]],
        [
            'in an element of the app',
            '<UiPanelBento><div><UiPanelBentoTile /><UiPanelBentoTile /></div></UiPanelBento>',
            [OUTSIDE]
        ],
        ['`li` in a `div`', inGrid('as="li"'), [LIST]],
        ['no `li` in a `ul`', '<UiPanelBento as="ul"><UiPanelBentoTile /></UiPanelBento>', [LIST]],
        [
            'a link in a `ul`',
            '<UiPanelBento as="ul"><UiPanelBentoTile href="#x" title="T" /></UiPanelBento>',
            [LIST]
        ],
        [
            'a link in a link',
            inGrid('href="#x"', '<template #title><span><button>b</button></span></template>'),
            [
                'UiPanelBentoTile: a link cannot hold another link or a control. Put the two side by side, or leave out `href` and `to`.'
            ]
        ],
        [
            'right, in a list',
            '<UiPanelBento as="ul"><UiPanelBentoTile as="li" /></UiPanelBento>',
            []
        ],
        ['right, behind `v-if`', inGrid('v-if="true"'), []]
    ])('%s', (_, template, expected) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual(expected);
    });
});

describe('UiPanelBento', () => {
    it('writes its options, variables and attributes on the grid', () => {
        const wrapper = mount(() => (
            <UiPanelBento
                as="ul"
                variant="tonal"
                animate="hover"
                color="primary"
                id="g"
                class="mine"
                style="color: red"
                vars={{ gap: '4px' }}
            />
        ));

        expect(wrapper.html()).toMatch(/^<ul/);
        expect(wrapper.attributes()).toEqual({
            id: 'g',
            class: 'panel-bento panel-bento-tonal animate-on-hover use-primary mine',
            style: '--panel-bento-gap: 4px; color: red;'
        });
    });

    it('takes over its own html from the server without a warning', async () => {
        const { html, unmount } = await hydrate(
            page(
                inGrid(
                    'v-for="n in 3" :key="n" href="#x" title="T"',
                    `<template #media>${LINE}</template>`
                )
            )
        );

        expect(html.match(/aria-hidden="true"/g)).toHaveLength(3);

        unmount();
    });
});
