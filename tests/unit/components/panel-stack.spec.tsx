/**
 * `UiPanelStack` and `UiPanelStackSlab`: which tags they draw, what goes on the deck and what on its
 * box, slots over props, and the two warnings. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the pile itself is `tests/browser/keyboard/panel-stack.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, defineComponent, reactive } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiPanelStack, UiPanelStackSlab } from '@guebbit/vue-ui/panel-stack';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A link of the app's own, and a component that draws one slab. */
const parts = {
    OwnLink: { template: '<a href="#own"><slot /></a>' },
    OwnSlab: { components: { UiPanelStackSlab }, template: '<UiPanelStackSlab title="own" />' }
};

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { UiPanelStack, UiPanelStackSlab, ...parts },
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
const htmlOf = (template: string): string =>
    show(template)
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** What the body of one slab holds. */
const bodyOf = (props: string, slots = ''): string =>
    /<div class="panel-stack-body">(.*?)<\/div>/s.exec(
        htmlOf(
            `<UiPanelStack><UiPanelStackSlab ${props}>${slots}</UiPanelStackSlab></UiPanelStack>`
        )
    )?.[1] ?? 'no body';

describe('UiPanelStack', () => {
    it('is a list with an empty slab when nothing is set', () => {
        expect(htmlOf('<UiPanelStack><UiPanelStackSlab /></UiPanelStack>')).toBe(
            '<ol class="panel-stack"><li class="panel-stack-slab"><div class="panel-stack-body"></div></li></ol>'
        );
    });

    it('its slabs follow its tag, also when that changes', async () => {
        const state = reactive({ as: 'ul' });
        const wrapper = show('<UiPanelStack :as="s.as"><UiPanelStackSlab /></UiPanelStack>', state);

        expect(wrapper.find('ul > li').exists()).toBe(true);

        state.as = 'div';
        await flushPromises();

        expect(wrapper.find('div.panel-stack > div.panel-stack-slab').exists()).toBe(true);
        expect(wrapper.find('li').exists()).toBe(false);
    });

    it('slabs stay direct children through `v-for`, `v-if` and a component', () => {
        const wrapper = show(
            `<UiPanelStack>
                <UiPanelStackSlab v-for="n in 2" :key="n" />
                <UiPanelStackSlab v-if="true" /><UiPanelStackSlab v-if="false" />
                <OwnSlab />
            </UiPanelStack>`
        );

        expect(wrapper.findAll('ol > li.panel-stack-slab')).toHaveLength(4);
    });

    it('a deck inside a slab has its own tag', () => {
        const wrapper = show(
            `<UiPanelStack><UiPanelStackSlab>
                <UiPanelStack as="div" loose><UiPanelStackSlab /></UiPanelStack>
            </UiPanelStackSlab></UiPanelStack>`
        );

        expect(wrapper.find('ol > li div.panel-stack > div.panel-stack-slab').exists()).toBe(true);
    });

    it('in a box: all that is the app’s stays on the deck, the height is the box’s', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiPanelStack
                boxed={{ label: 'Work', height: '20em' }}
                id="deck"
                class="mine"
                vars={{ step: '9px' }}
                style="color: red"
                onClick={onClick}
            />
        ));
        const deck = wrapper.get('ol');

        await deck.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.attributes()).toEqual({
            class: 'panel-stack-box',
            tabindex: '0',
            role: 'group',
            'aria-label': 'Work',
            style: '--panel-stack-box-height: 20em;'
        });
        expect(deck.attributes()).toEqual({
            id: 'deck',
            class: 'panel-stack mine',
            style: '--panel-stack-step: 9px; color: red;'
        });
        expect(
            mount(() => <UiPanelStack boxed={{ label: 'Work' }} />).attributes('style')
        ).toBeUndefined();
    });

    it('the box comes and goes, the slabs stay', async () => {
        const state = reactive<{ boxed?: { label: string } }>({});
        const wrapper = show(
            '<UiPanelStack :boxed="s.boxed"><UiPanelStackSlab title="T" /></UiPanelStack>',
            state
        );

        state.boxed = { label: 'Work' };
        await flushPromises();

        expect(wrapper.get('[role="group"] > ol > li').text()).toBe('T');

        state.boxed = undefined;
        await flushPromises();

        expect(wrapper.find('[role="group"]').exists()).toBe(false);
        expect(wrapper.get('ol > li').text()).toBe('T');
    });

    it('a box without a name warns once, and writes no empty name', () => {
        const warnings = collectWarnings();

        show(`<UiPanelStack :boxed="{ label: 'Work' }" />`);

        expect(warnings).toEqual([]);

        const wrapper = show(`<UiPanelStack :boxed="{ label: ' ' }" />`);

        expect(wrapper.attributes()).toEqual({
            class: 'panel-stack-box',
            tabindex: '0',
            role: 'group'
        });
        expect(warnings).toEqual([expect.stringContaining('`boxed` needs a `label`')]);
    });

    it('takes over its own html from the server without a warning', async () => {
        const { html, place, unmount } = await hydrate(
            page(
                `<UiPanelStack as="ul" :boxed="{ label: 'Work', height: '9em' }" class="mine">
                    <UiPanelStackSlab number="1" title="T"><p>x</p><template #actions><a href="#">y</a></template></UiPanelStackSlab>
                </UiPanelStack>`
            )
        );

        expect(html).toMatch(/^<div class="panel-stack-box"/);
        expect(place.querySelectorAll('ul > li')).toHaveLength(1);

        unmount();
    });
});

describe('UiPanelStackSlab', () => {
    it('outside a deck it is a block, and warns once', () => {
        const warnings = collectWarnings();

        expect(htmlOf('<UiPanelStackSlab />')).toMatch(/^<div class="panel-stack-slab">/);
        expect(warnings).toEqual([expect.stringContaining('outside a UiPanelStack')]);
    });

    it('draws number, line, heading, text, slot and actions in this order', () => {
        expect(
            bodyOf(
                'number="0" overline="O" title="T" :heading-level="2" text="X"',
                '<ul /><template #actions>go</template>'
            )
        ).toBe(
            '<span class="panel-stack-number">0</span><p class="panel-stack-label">O</p>' +
                '<h2 class="panel-stack-title">T</h2><p class="panel-stack-text">X</p><ul></ul>' +
                '<p class="panel-stack-actions">go</p>'
        );
    });

    it('draws nothing for empty texts, nor for a slot that holds nothing', () => {
        expect(
            bodyOf(
                'number="" overline="" title="" text=""',
                '<template #actions><!-- none --></template>'
            )
        ).toBe('');
    });

    it('the slots win over the props, but not when they hold nothing', () => {
        expect(
            bodyOf(
                'overline="prop" title="prop"',
                '<template #overline><b v-if="false" /></template><template #title><i>T</i></template>'
            )
        ).toBe('<p class="panel-stack-label">prop</p><h3 class="panel-stack-title"><i>T</i></h3>');
    });

    it.each([
        ['<svg />', '<svg class="panel-stack-media"></svg>'],
        ['<b v-if="false" />', '<img src="/a.svg" alt="" class="panel-stack-media">']
    ])('with `%s` in the slot `media` the picture is %s', (slot, expected) => {
        const html = htmlOf(
            `<UiPanelStack><UiPanelStackSlab :image="{ src: '/a.svg', alt: '' }">
                <template #media>${slot}</template>
            </UiPanelStackSlab></UiPanelStack>`
        );

        expect(html).toContain(`</div>${expected}</li>`);
    });

    it('gives the link look to plain links only, once', () => {
        expect(
            bodyOf(
                '',
                `<template #actions><a v-for="n in 2" :key="n" /><a class="panel-stack-link" /><OwnLink>x</OwnLink><button /></template>`
            )
        ).toBe(
            `<p class="panel-stack-actions">${'<a class="panel-stack-link"></a>'.repeat(3)}<a href="#own">x</a><button></button></p>`
        );
    });

    it('gives the text look to the app’s paragraphs, and to nothing else', () => {
        expect(bodyOf('', '<p>1</p><p class="panel-stack-text">2</p><ul />')).toBe(
            '<p class="panel-stack-text">1</p><p class="panel-stack-text">2</p><ul></ul>'
        );
    });

    it('keeps what the app put inside when other parts come later', async () => {
        const state = reactive({ text: '' });
        const wrapper = show(
            `<UiPanelStack><UiPanelStackSlab :number="s.text" :overline="s.text" :title="s.text" :text="s.text">
                <input id="own" /><template #actions>{{ s.text }}</template>
            </UiPanelStackSlab></UiPanelStack>`,
            state
        );
        const own = wrapper.get('#own').element;

        state.text = 'T';
        await flushPromises();

        expect(wrapper.get('.panel-stack-actions').text()).toBe('T');
        expect(wrapper.get('#own').element === own).toBe(true);
    });

    it('takes attributes, role and its two colours', () => {
        const wrapper = mount(() => (
            <UiPanelStack>
                <UiPanelStackSlab
                    id="one"
                    class="mine"
                    color="primary"
                    vars={{ 'main-color': '1 2 3', 'on-main-color': '4 5 6' }}
                />
            </UiPanelStack>
        ));

        expect(wrapper.get('li').attributes()).toEqual({
            id: 'one',
            class: 'panel-stack-slab use-primary mine',
            style: '--panel-stack-main-color: 1 2 3; --panel-stack-on-main-color: 4 5 6;'
        });
    });
});
