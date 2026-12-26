/**
 * `UiProgressionBookSide`: its covers and pages, and when it speaks. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiProgressionBookSide } from '@guebbit/vue-ui/progression-book-side';
import { collectWarnings } from '../../support/unit/warnings';

/** What css-ui draws inside, in every state. */
const INNER = `<div class="book"><div></div><div></div><div></div></div><ul class="pages">${'<li></li>'.repeat(19)}</ul>`;

describe('the drawing', () => {
    it('is hidden and has no style when nothing is set', () => {
        expect(mount(UiProgressionBookSide).html({ raw: true })).toBe(
            `<div aria-hidden="true" class="progression-book-side">${INNER}</div>`
        );
    });

    it('has the same children with every prop set', () => {
        const wrapper = mount(() => (
            <UiProgressionBookSide
                label="Loading"
                animate="always"
                active
                disabled
                color="primary"
                vars={{ size: '48px' }}
            />
        ));

        expect(wrapper.html({ raw: true })).toContain(`>${INNER}</div>`);
    });

    it('takes what the app writes on the root, beside its own', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiProgressionBookSide
                id="x"
                class="mine"
                style="top: 50%"
                vars={{ size: '48px' }}
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.attributes()).toMatchObject({
            id: 'x',
            class: 'progression-book-side mine',
            style: '--progression-book-side-size: 48px; top: 50%;'
        });
    });
});

describe('what a screen reader hears', () => {
    it('follows the label', async () => {
        const label = ref<string>();
        const wrapper = mount(() => <UiProgressionBookSide label={label.value} />);

        for (const name of ['Loading', 'Loading orders']) {
            label.value = name;
            await nextTick();
            expect(wrapper.attributes()).toEqual({
                class: 'progression-book-side',
                role: 'progressbar',
                'aria-label': name
            });
        }

        label.value = '  ';
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'progression-book-side',
            'aria-hidden': 'true'
        });
    });

    it('follows a native name that comes and goes', async () => {
        const id = ref<string>();
        const wrapper = mount(() => <UiProgressionBookSide aria-labelledby={id.value} />);

        id.value = 'title';
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'progression-book-side',
            role: 'progressbar',
            'aria-labelledby': 'title'
        });

        id.value = undefined;
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'progression-book-side',
            'aria-hidden': 'true'
        });
    });

    it('does not change with the state, and nothing warns', () => {
        const warnings = collectWarnings();

        for (const wrapper of [
            mount(() => <UiProgressionBookSide label="Loading, paused" disabled />),
            mount(() => <UiProgressionBookSide label="Loading, paused" animate="active" />),
            mount(() => <UiProgressionBookSide label="Loading, paused" active />)
        ])
            expect(wrapper.attributes()).toMatchObject({
                role: 'progressbar',
                'aria-label': 'Loading, paused'
            });

        expect(mount(() => <UiProgressionBookSide active />).classes()).toEqual([
            'progression-book-side',
            'active'
        ]);
        expect(warnings).toEqual([]);
    });
});
