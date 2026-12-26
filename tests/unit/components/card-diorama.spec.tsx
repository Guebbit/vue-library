/**
 * `UiCardDiorama`: its planes and their depth, the tags of a block and of a link, and what is off.
 * That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiCardDiorama, type UiCardDioramaProps } from '@guebbit/vue-ui/card-diorama';
import { asStub } from '../../support/stub';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

type Layers = NonNullable<UiCardDioramaProps['layers']>;

const SKY = { src: '/sky.svg', alt: '' };

const HILLS = { src: '/hills.svg', alt: '' };

const SCENE: Layers = [SKY, HILLS];

/** The same picture so many times: what a server may send and the types refuse. */
const scene = (length: number): Layers => asStub<Layers>(Array.from({ length }, () => SKY));

const card = (
    props: UiCardDioramaProps = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) => mount(UiCardDiorama, { props, attrs, slots });

/** Its html without Vue's comments. */
const clean = (html: string): string => html.replaceAll(/<!--.*?-->/g, '');

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCardDiorama, Plane: { template: '<i />' } },
    data: () => ({ scene: SCENE, off: false }),
    template
});

/** What it draws. */
const htmlOf = (template: string): string => clean(mount(page(template)).html({ raw: true }));

/** The names of the elements inside the root, in order. */
const tagsIn = (props: UiCardDioramaProps): string[] =>
    card(props)
        .findAll('*')
        .slice(1)
        .map((element) => element.element.localName);

/** A title, and a slot `title` that draws one or nothing. */
const title = (isOn: boolean) =>
    htmlOf(
        `<UiCardDiorama title="Prop"><template #title><i v-if="${isOn}">Slot</i></template></UiCardDiorama>`
    );

describe('the tags', () => {
    const texts = { overline: 'Lakes', title: 'Orvelle', layers: SCENE };

    it('are only the root when nothing is set, or all is empty', () => {
        const empty = '<article class="card-diorama"></article>';

        expect(htmlOf('<UiCardDiorama />')).toBe(empty);
        expect(
            htmlOf(
                '<UiCardDiorama overline="" title=""><b v-if="off" /><template #title><b v-if="off" /></template><template #layers><b v-if="off" /></template></UiCardDiorama>'
            )
        ).toBe(empty);
    });

    it('are a paragraph and a heading in a block', () => {
        expect(tagsIn({ ...texts, headingLevel: 2 })).toEqual(['img', 'img', 'div', 'p', 'h2']);
        expect(card({ as: 'div' }).find('div.card-diorama').exists()).toBe(true);
    });

    it('are text-level in a link, whatever `as` and `headingLevel` say', () => {
        collectWarnings();

        expect(tagsIn({ ...texts, href: '#lake', as: 'div', headingLevel: 2 })).toEqual([
            'img',
            'img',
            'span',
            'span',
            'strong'
        ]);
    });

    it('take the slot `title` over the prop', () => {
        expect(title(true)).toContain('<h3 class="card-diorama-title"><i>Slot</i></h3>');
        expect(title(false)).toContain('<h3 class="card-diorama-title">Prop</h3>');
    });
});

describe('the planes', () => {
    it('have a depth only where one is given, `0` included', () => {
        const wrapper = card({
            layers: [{ ...SKY, depth: 0 }, { ...HILLS, depth: -1 }, SKY]
        });

        expect(wrapper.findAll('img').map((plane) => plane.attributes())).toEqual([
            { ...SKY, class: 'card-diorama-layer', style: '--card-diorama-depth: 0;' },
            { ...HILLS, class: 'card-diorama-layer', style: '--card-diorama-depth: -1;' },
            { ...SKY, class: 'card-diorama-layer' }
        ]);
    });

    it('skip a gap', () => {
        const warnings = collectWarnings();

        expect(card({ layers: [SKY, HILLS, undefined] }).findAll('img')).toHaveLength(2);
        expect(warnings).toEqual([]);
    });

    it.each([0, 1, 6])('are drawn as given when they are %i, with one warning', async (count) => {
        const warnings = collectWarnings();
        const wrapper = card({ layers: scene(count) });
        await wrapper.setProps({ reverse: true });

        expect(wrapper.findAll('img')).toHaveLength(count);
        expect(warnings).toEqual([
            expect.stringContaining(`two to five pictures, and got ${count}`)
        ]);
    });

    it('come from the slot, each with the class once', () => {
        const warnings = collectWarnings();

        expect(
            htmlOf(
                '<UiCardDiorama :layers="[]"><template #layers><svg /><b v-for="n in 2" class="card-diorama-layer" /><Plane /></template></UiCardDiorama>'
            )
        ).toBe(
            '<article class="card-diorama"><svg class="card-diorama-layer"></svg><b class="card-diorama-layer"></b><b class="card-diorama-layer"></b><i class="card-diorama-layer"></i></article>'
        );
        expect(warnings).toEqual([]);
    });

    it('come from the prop when the slot draws nothing', () => {
        expect(
            htmlOf(
                '<UiCardDiorama :layers="scene"><template #layers><svg v-if="off" /></template></UiCardDiorama>'
            )
        ).toContain('<img src="/sky.svg" alt="" class="card-diorama-layer">');
    });
});

describe('`animate="once"`', () => {
    it.each([
        [false, 1],
        [true, 0]
    ])('with drift %s warns %i times', async (drift, count) => {
        const warnings = collectWarnings();
        const wrapper = card({ animate: 'once', drift });
        await wrapper.setProps({ reverse: true });

        expect(warnings).toHaveLength(count);
    });
});

describe('the root', () => {
    it('is off by a class as a block', () => {
        expect(card({ disabled: true }).attributes()).toEqual({ class: 'card-diorama disabled' });
    });

    it('is off as a link by its ARIA state alone, and does not send the click', () => {
        const onClick = vi.fn();
        const wrapper = card({ disabled: true, href: '#lake', title: 'Lake' }, { onClick });
        (wrapper.element as HTMLElement).click();

        expect(wrapper.attributes()).toEqual({
            class: 'card-diorama',
            role: 'link',
            'aria-disabled': 'true'
        });
        expect(onClick).not.toHaveBeenCalled();
    });

    it('is `active` as the open page only where the motion answers to it', () => {
        const open = { href: '#here', current: true, title: 'Lake' };
        const chosen = card({ ...open, animate: 'active' });

        expect(chosen.classes()).toContain('active');
        expect(chosen.attributes('aria-current')).toBe('page');
        expect(card({ ...open, animate: 'hover' }).classes()).not.toContain('active');
        expect(card({ active: true }).attributes()).toEqual({ class: 'card-diorama active' });
    });

    it.each([
        ['#lake', 1],
        [undefined, 0]
    ])('with href %s and a link in the text warns %i times', async (href, count) => {
        const warnings = collectWarnings();
        const wrapper = card({ href, title: 'Lake' }, {}, { default: () => <a href="#x">X</a> });
        await wrapper.setProps({ reverse: true });

        expect(warnings).toHaveLength(count);
    });

    it('takes everything of the app', () => {
        expect(
            card(
                { vars: { turn: '9deg' } },
                { id: 'lake', class: 'mine', style: 'width: 20em', tabindex: 0 }
            ).attributes()
        ).toEqual({
            id: 'lake',
            class: 'card-diorama mine',
            style: '--card-diorama-turn: 9deg; width: 20em;',
            tabindex: '0'
        });
    });

    it('wakes up as the server wrote it, as a link with a text', async () => {
        const { html, unmount } = await hydrate({
            render: () => (
                <UiCardDiorama layers={SCENE} overline="Lakes" title="Orvelle" href="#lake">
                    <span>Four nights</span>
                </UiCardDiorama>
            )
        });

        expect(html).toContain('<strong class="card-diorama-title">Orvelle</strong>');
        expect(html).not.toMatch(/(class|style)=""/);
        unmount();
    });

    it('keeps what is typed in the text while pictures and title come', async () => {
        const wrapper = mount(
            {
                components: { UiCardDiorama },
                props: { on: Boolean },
                data: () => ({ scene: SCENE }),
                template:
                    '<UiCardDiorama :layers="on ? scene : undefined" :title="on ? \'Lake\' : undefined"><input></UiCardDiorama>'
            },
            { props: { on: false } }
        );
        const input = wrapper.get('input').element;
        await wrapper.setProps({ on: true });

        expect(wrapper.findAll('img')).toHaveLength(2);
        expect(wrapper.get('input').element).toBe(input);
    });
});
