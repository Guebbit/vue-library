/**
 * `UiHighlightPopup`: the `<span>` that bounces, and the popup on real components. Which words go
 * where is `use-effect-host.spec.tsx`; that the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, defineComponent, h, nextTick, ref, type VNodeChild } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiButton } from '@guebbit/vue-ui/button';
import { UiCard } from '@guebbit/vue-ui/card';
import { UiHighlightPopup } from '@guebbit/vue-ui/highlight-popup';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiHighlightPopup },
    setup: () => ({ UiButton, UiCard, ...setup() }),
    template
});

/** The html inside a bouncing popup, without Vue's comments. */
const insideOf = (content: string, attributes = ''): string =>
    mount(
        page(
            `<UiHighlightPopup motion="bounce" animate="hover" ${attributes}>${content}</UiHighlightPopup>`
        )
    )
        .get('.highlight-popup')
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '')
        .replaceAll(/^<\w[^>]*>|<\/\w+>$/g, '');

describe('the `<span>` that bounces', () => {
    it.each([
        ['a text', 'Go', '<span>Go</span>'],
        ['a text and a comment', 'Go<b v-if="false" />', '<span>Go</span>'],
        ['a text from a loop', '<template v-for="n in 2">{{ n }}</template>', '<span>12</span>'],
        ['a picture', '<img alt="">', '<img alt="">'],
        ['a span of the app', '<span class="mine">Go</span>', '<span class="mine">Go</span>'],
        ['a text beside an element', 'Go <b>on</b>', 'Go <b>on</b>'],
        ['nothing, by v-if', '<b v-if="false" />', ''],
        ['no content', '', '']
    ])('%s', (_, content, drawn) => {
        expect(insideOf(content)).toBe(drawn);
    });

    it('stands directly in UiButton, beside the icon', () => {
        expect(
            insideOf(
                '<template #icon><svg /></template><template #default>Go</template>',
                ':as="UiButton"'
            )
        ).toBe('<svg class="button-icon"></svg><span>Go</span>');
    });

    it('is not made up where the app gives no content', () => {
        const Host = defineComponent({
            setup:
                (_, { slots }) =>
                () =>
                    h('p', [(slots.default?.() as VNodeChild) ?? 'its own text'])
        });
        const wrapper = mount(() => <UiHighlightPopup as={Host} motion="bounce" animate="hover" />);

        expect(wrapper.get('p').text()).toBe('its own text');
    });

    it('goes when the motion changes, and the text stays', async () => {
        const motion = ref<'bounce' | 'fill'>('bounce');
        const wrapper = mount(
            page(
                '<UiHighlightPopup :motion="motion" animate="hover">Go</UiHighlightPopup>',
                () => ({
                    motion
                })
            )
        );

        expect(wrapper.find('span').text()).toBe('Go');

        motion.value = 'fill';
        await nextTick();

        expect(wrapper.find('span').exists()).toBe(false);
        expect(wrapper.text()).toBe('Go');
    });
});

describe('disabled', () => {
    it('is a class where there is nothing to disable', () => {
        const wrapper = mount(() => <UiHighlightPopup motion="fill" animate="hover" disabled />);

        expect(wrapper.classes()).toContain('disabled');
        expect(wrapper.attributes()).not.toHaveProperty('disabled');
    });

    it.each([
        ['a button', 'button'],
        ['UiButton', UiButton]
    ] as const)('is the attribute of %s, which then takes no click', async (_, host) => {
        const onClick = vi.fn<() => void>();
        const wrapper = mount(
            page(
                '<UiHighlightPopup :as="host" motion="fill" animate="hover" disabled @click="onClick" />',
                () => ({ host, onClick })
            )
        );

        expect(wrapper.attributes()).toHaveProperty('disabled');
        expect(wrapper.classes()).not.toContain('disabled');

        await wrapper.get('button').trigger('click');

        expect(onClick).not.toHaveBeenCalled();
    });

    it('takes the address of a link', () => {
        const wrapper = mount(() => (
            <UiHighlightPopup motion="fill" animate="hover" disabled href="/x" />
        ));

        expect(wrapper.attributes()).toEqual({
            role: 'link',
            'aria-disabled': 'true',
            class: 'highlight-popup highlight-popup-fill animate-on-hover'
        });
    });
});

it('answers to `current` where the motion waits for `active`', () => {
    const wrapper = mount(() => (
        <UiHighlightPopup motion="fill" animate="active" href="/x" current />
    ));

    expect(wrapper.attributes('aria-current')).toBe('page');
    expect(wrapper.classes()).toContain('active');
});

it('warns when the fill would never come', () => {
    const warnings = collectWarnings();
    mount(() => <UiHighlightPopup motion="fill" />);

    expect(warnings).toEqual(['UiHighlightPopup: the effect never shows without `animate`.']);
});

it('is one element with UiCard, with its title and what the app writes', () => {
    const wrapper = mount(
        page(
            '<UiHighlightPopup :as="UiCard" motion="fill" animate="hover" title="The coast" class="mine" style="color: red" :vars="{ duration: `1s` }"><p>Text</p></UiHighlightPopup>'
        )
    );

    expect(wrapper.attributes()).toEqual({
        class: 'card animate-on-hover highlight-popup highlight-popup-fill mine',
        style: '--highlight-popup-duration: 1s; color: red;'
    });
    expect(wrapper.get('h3').text()).toBe('The coast');
    expect(wrapper.get('p').text()).toBe('Text');
});
