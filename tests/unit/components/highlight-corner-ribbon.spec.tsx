/**
 * `UiHighlightCornerRibbon`: its band, which has one more element at the bottom corners. That the
 * markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { UiCard } from '@guebbit/vue-ui/card';
import { UiHighlightCornerRibbon } from '@guebbit/vue-ui/highlight-corner-ribbon';
import { collectWarnings } from '../../support/unit/warnings';

describe('the band', () => {
    it('gets its second element at a bottom corner, and loses it again', async () => {
        const wrapper = mount(UiHighlightCornerRibbon, {
            props: { corner: 'top-left' },
            slots: { default: 'New' }
        });

        expect(wrapper.findAll('span')).toHaveLength(1);

        await wrapper.setProps({ corner: 'bottom-left' });

        expect(wrapper.findAll('span')).toHaveLength(2);
        expect(wrapper.get('span > span').text()).toBe('New');

        await wrapper.setProps({ corner: 'top-left' });

        expect(wrapper.findAll('span')).toHaveLength(1);
        expect(wrapper.text()).toBe('New');
    });

    it.each([
        ['top-right', 1],
        ['bottom-right', 2]
    ] as const)('stays without a text at %s', (corner, count) => {
        const warnings = collectWarnings();
        const wrapper = mount(() => <UiHighlightCornerRibbon corner={corner} />);

        expect(wrapper.findAll('span')).toHaveLength(count);
        expect(warnings).toEqual([]);
    });
});

it('puts what the app writes on the root, beside its own', () => {
    const wrapper = mount(() => (
        <UiHighlightCornerRibbon
            corner="top-left"
            id="new"
            title="New in May"
            class="mine"
            style="color: red"
            vars={{ 'fold-color': '#036' }}
        />
    ));

    expect(wrapper.attributes()).toEqual({
        id: 'new',
        title: 'New in May',
        class: 'highlight-corner-ribbon ribbon-top-left mine',
        style: '--highlight-corner-ribbon-fold-color: #036; color: red;'
    });
});

it('writes no `style` without `vars`', () => {
    const wrapper = mount(() => <UiHighlightCornerRibbon corner="top-left" />);

    expect(wrapper.attributes()).not.toHaveProperty('style');
});

it('stands directly in a card, before its text', () => {
    const wrapper = mount(() => (
        <UiCard
            title="Koi"
            v-slots={{
                root: () => <UiHighlightCornerRibbon corner="top-left">New</UiHighlightCornerRibbon>
            }}
        />
    ));

    expect((wrapper.element as HTMLElement).firstElementChild).toBe(
        wrapper.get('.highlight-corner-ribbon').element
    );
});
