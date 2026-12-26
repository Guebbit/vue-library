/**
 * `UiHighlightBelt`: its two elements, and what reaches them. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { UiHighlightBelt } from '@guebbit/vue-ui/highlight-belt';
import { collectWarnings } from '../../support/unit/warnings';

describe('the label', () => {
    it.each([
        ['text', 'Best seller'],
        ['an inline element', 'Best <i>seller</i>'],
        ['nothing', '']
    ])('%s stands in one `<b>`, without a role or a warning', (_, content) => {
        const warnings = collectWarnings();
        const wrapper = mount(UiHighlightBelt, { slots: { default: content } });

        expect(wrapper.html({ raw: true }).replaceAll(/<!--.*?-->/g, '')).toBe(
            `<div class="highlight-belt"><b>${content}</b></div>`
        );
        expect(warnings).toEqual([]);
    });
});

it.each([
    ['bottom', ['bend-bottom']],
    [
        ['top-left', 'bottom-right'],
        ['bend-top-left', 'bend-bottom-right']
    ],
    [[], []]
] as const)('bend: %o', (bend, classes) => {
    const wrapper = mount(() => <UiHighlightBelt bend={bend} />);

    expect(wrapper.classes()).toEqual(['highlight-belt', ...classes]);
});

it('puts what the app writes on the root, beside its own', async () => {
    const onClick = vi.fn<() => void>();
    const wrapper = mount(() => (
        <UiHighlightBelt
            id="offer"
            class="mine"
            style="color: red"
            hidden
            vars={{ size: '2em' }}
            onClick={onClick}
        />
    ));

    expect(wrapper.attributes()).toEqual({
        id: 'offer',
        class: 'highlight-belt mine',
        style: '--highlight-belt-size: 2em; color: red;',
        hidden: ''
    });

    await wrapper.trigger('click');

    expect(onClick).toHaveBeenCalledOnce();
});
