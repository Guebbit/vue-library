/**
 * `UiHighlightLine` on a tag and on a real component. Which words go where is
 * `use-effect-host.spec.tsx`; that the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiAnimationMapPinPulse } from '@guebbit/vue-ui/animation-map-pin-pulse';
import { UiButton } from '@guebbit/vue-ui/button';
import { UiHighlightLine } from '@guebbit/vue-ui/highlight-line';
import { UiList, UiListItem } from '@guebbit/vue-ui/list';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiHighlightLine },
    setup: () => ({ UiButton, ...setup() }),
    template
});

describe('on a host with fewer words for `animate`', () => {
    it.each([
        ['UiListItem', UiListItem, 'hover', 'animate-on-hover'],
        ['UiList', UiList, 'always', 'animate-active'],
        ['UiAnimationMapPinPulse', UiAnimationMapPinPulse, 'always', 'animate-active']
    ] as const)('%s still shows the line', (_, host, animate, className) => {
        const wrapper = mount(() => (
            <UiHighlightLine as={host} position="bottom" animate={animate} />
        ));

        expect(wrapper.html().split(className)).toHaveLength(2);
    });
});

describe('on UiButton', () => {
    it('is one element, with the slots of the button', () => {
        const wrapper = mount(
            page(
                '<UiHighlightLine :as="UiButton" position="bottom" animate="hover" color="primary" label="Save it"><template #icon><svg /></template>Save</UiHighlightLine>'
            )
        );

        expect(wrapper.html({ raw: true })).toBe(
            '<button type="button" aria-label="Save it" class="button animate-on-hover use-primary highlight-line highlight-line-bottom"><svg class="button-icon"></svg>Save</button>'
        );
    });

    it('is really disabled', async () => {
        const onClick = vi.fn<() => void>();
        const wrapper = mount(() => (
            <UiHighlightLine
                as={UiButton}
                position="bottom"
                animate="hover"
                disabled
                onClick={onClick}
            />
        ));

        expect(wrapper.attributes()).toHaveProperty('disabled');
        expect(wrapper.classes()).not.toContain('disabled');

        await wrapper.get('button').trigger('click');

        expect(onClick).not.toHaveBeenCalled();
    });
});

it.each([
    ['a tag', 'a'],
    ['UiButton', UiButton]
] as const)('a link on %s takes no click while disabled', async (_, host) => {
    const isOff = ref(true);
    const onClick = vi.fn<(event: MouseEvent) => void>((event) => event.preventDefault());
    const wrapper = mount(
        page(
            '<UiHighlightLine :as="host" href="#x" position="bottom" animate="hover" :disabled="isOff" @click="onClick">Go</UiHighlightLine>',
            () => ({ host, isOff, onClick })
        )
    );

    expect(wrapper.attributes()).not.toHaveProperty('href');

    await wrapper.get('a').trigger('click');

    expect(onClick).not.toHaveBeenCalled();

    isOff.value = false;
    await nextTick();
    await wrapper.get('a').trigger('click');

    expect(wrapper.attributes('href')).toBe('#x');
    expect(onClick).toHaveBeenCalledOnce();
});

it('puts what the app writes beside its own', () => {
    const wrapper = mount(() => (
        <UiHighlightLine
            as="button"
            type="submit"
            id="mine"
            class="big"
            style="color: red"
            position="top"
            animate="hover"
            vars={{ distance: '2px' }}
        />
    ));

    expect(wrapper.attributes()).toEqual({
        type: 'submit',
        id: 'mine',
        class: 'highlight-line highlight-line-top animate-on-hover big',
        style: '--highlight-line-distance: 2px; color: red;'
    });
    expect(
        mount(() => <UiHighlightLine position="top" animate="hover" />).attributes()
    ).not.toHaveProperty('style');
});

it('says nothing about `from` with a marker', () => {
    const warnings = collectWarnings();
    mount(() => <UiHighlightLine position="marker" from="afar" animate="hover" />);

    expect(warnings).toEqual([]);
});

it.each([
    ['a tag', 'span'],
    ['UiButton', UiButton]
] as const)('draws changed content again on %s', async (_, host) => {
    const text = ref('one');
    const wrapper = mount(
        page(
            '<UiHighlightLine :as="host" position="bottom" animate="hover">{{ text }}<b v-if="text === `two`">!</b></UiHighlightLine>',
            () => ({ host, text })
        )
    );

    expect(wrapper.text()).toBe('one');

    text.value = 'two';
    await nextTick();

    expect(wrapper.text()).toBe('two!');
});
