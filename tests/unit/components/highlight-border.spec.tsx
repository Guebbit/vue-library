/**
 * `UiHighlightBorder`: which lines are drawn, and where a host puts them. That the markup equals
 * css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, type VNodeChild } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiButton } from '@guebbit/vue-ui/button';
import { UiCard } from '@guebbit/vue-ui/card';
import { UiHighlightBorder } from '@guebbit/vue-ui/highlight-border';
import { collectWarnings } from '../../support/unit/warnings';

/** The classes of the lines directly in the root, without css-ui's prefix. */
const linesOf = (wrapper: VueWrapper): string[] =>
    wrapper
        .findAll('span[class^="highlight-border-"]')
        .filter((line) => line.element.parentElement === wrapper.element)
        .map((line) => line.classes().join(' ').replaceAll('highlight-border-', ''));

/** A component that draws its slot in a box of its own. */
const Boxed = defineComponent({
    setup:
        (_, { slots }) =>
        () =>
            h('section', [h('div', [slots.default?.() as VNodeChild])])
});

describe('the lines', () => {
    it.each([
        [undefined, ['top', 'bottom', 'left', 'right']],
        ['left', ['left']],
        [
            ['right', 'top', 'right'],
            ['top', 'right']
        ],
        [[], []]
    ] as const)('lines: %o', (lines, drawn) => {
        const warnings = collectWarnings();
        const wrapper = mount(() => <UiHighlightBorder lines={lines} animate="hover" />);

        expect(linesOf(wrapper)).toEqual(drawn);
        expect(warnings).toEqual([]);
    });

    it('come and go, and the content stays the same element', async () => {
        const wrapper = mount(UiHighlightBorder, {
            props: { lines: 'top', animate: 'hover' },
            slots: { default: '<b>Studio</b>' }
        });
        const content = wrapper.get('b').element;

        await wrapper.setProps({ lines: ['top', 'left', 'right'] });

        expect(linesOf(wrapper)).toEqual(['top', 'left', 'right']);
        expect(wrapper.get('b').element).toBe(content);

        await wrapper.setProps({ lines: [] });

        expect(linesOf(wrapper)).toEqual([]);
        expect(wrapper.get('b').element).toBe(content);
    });

    it('take `reverse` and `reveal`, and the root takes neither', () => {
        const warnings = collectWarnings();
        const wrapper = mount(() => (
            <UiHighlightBorder
                lines={['top', 'bottom']}
                reverse={['bottom', 'left']}
                reveal
                animate="hover"
            />
        ));

        expect(linesOf(wrapper)).toEqual(['top reveal', 'bottom reverse reveal']);
        expect(wrapper.classes()).toEqual(['highlight-border', 'animate-on-hover']);
        expect(warnings).toEqual([]);
    });
});

it('puts what the app writes on the root, beside its own', () => {
    const wrapper = mount(() => (
        <UiHighlightBorder
            id="studio"
            class="mine"
            style="color: red"
            vars={{ size: '2px' }}
            animate="hover"
        />
    ));

    expect(wrapper.attributes()).toEqual({
        id: 'studio',
        class: 'highlight-border animate-on-hover mine',
        style: '--highlight-border-size: 2px; color: red;'
    });
});

describe('on a component', () => {
    it('is one button, off when it is disabled, with its icon', async () => {
        const onClick = vi.fn<() => void>();
        const wrapper = mount(() => (
            <UiHighlightBorder
                as={UiButton}
                animate="hover"
                disabled
                onClick={onClick}
                v-slots={{ icon: () => <svg />, default: () => 'Studio' }}
            />
        ));

        expect(wrapper.findAll('button')).toHaveLength(1);
        expect(wrapper.attributes()).toHaveProperty('disabled');
        expect(wrapper.find('svg').exists()).toBe(true);
        expect(wrapper.text()).toBe('Studio');
        expect(linesOf(wrapper)).toEqual(['top', 'bottom', 'left', 'right']);

        await wrapper.trigger('click');

        expect(onClick).not.toHaveBeenCalled();
    });

    it('frames a whole UiCard, before the app’s own `root` content', () => {
        const warnings = collectWarnings();
        const wrapper = mount(() => (
            <UiHighlightBorder
                as={UiCard}
                lines={['top', 'bottom']}
                animate="hover"
                title="The studio"
                image={{ src: '/a.svg', alt: '' }}
                v-slots={{ default: () => <p>Text</p>, root: () => <hr /> }}
            />
        ));
        const children = [...(wrapper.element as HTMLElement).children].map(
            (child) => child.className || child.tagName
        );

        expect(children).toEqual([
            'card-media',
            'highlight-border-top',
            'highlight-border-bottom',
            'HR',
            expect.any(String)
        ]);
        expect(wrapper.get('h3').text()).toBe('The studio');
        expect(wrapper.get('p').text()).toBe('Text');
        expect(warnings).toEqual([]);
    });

    it('warns once when the host draws its slot in an inner box', () => {
        const warnings = collectWarnings();
        mount(() => <UiHighlightBorder as={Boxed} animate="hover" />);

        expect(warnings).toEqual([
            'UiHighlightBorder: the lines are in an inner box of the host, not at its edges. Put the effect on an element around it.'
        ]);
    });

    it('does not warn there without lines, nor on a tag or a button', () => {
        const warnings = collectWarnings();
        mount(() => [
            <UiHighlightBorder as={Boxed} lines={[]} animate="hover" />,
            <UiHighlightBorder as="h3" animate="hover" />,
            <UiHighlightBorder as={UiButton} animate="hover">
                Go
            </UiHighlightBorder>
        ]);

        expect(warnings).toEqual([]);
    });
});

it.each([
    ['active', true],
    ['always', false]
] as const)('with animate="%s", `current` draws the lines: %s', (animate, isActive) => {
    const wrapper = mount(() => <UiHighlightBorder href="/x" current animate={animate} />);

    expect(wrapper.attributes('aria-current')).toBe('page');
    expect(wrapper.classes('active')).toBe(isActive);
});

it('warns when the lines would never show', () => {
    const warnings = collectWarnings();
    mount(() => <UiHighlightBorder />);

    expect(warnings).toEqual(['UiHighlightBorder: the effect never shows without `animate`.']);
});
