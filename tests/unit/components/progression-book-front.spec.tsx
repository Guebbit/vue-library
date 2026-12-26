/**
 * `UiProgressionBookFront`: its three pages, and when it speaks. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiProgressionBookFront } from '@guebbit/vue-ui/progression-book-front';
import { collectWarnings } from '../../support/unit/warnings';

/** What css-ui draws inside, in every state. */
const INNER = `<span></span><span></span><span></span>`;

describe('the drawing', () => {
    it('is hidden and has no style when nothing is set', () => {
        expect(mount(UiProgressionBookFront).html({ raw: true })).toBe(
            `<div aria-hidden="true" class="progression-book-front">${INNER}</div>`
        );
    });

    it('has the same children with every prop set', () => {
        const wrapper = mount(() => (
            <UiProgressionBookFront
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
            <UiProgressionBookFront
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
            class: 'progression-book-front mine',
            style: '--progression-book-front-size: 48px; top: 50%;'
        });
    });
});

describe('what a screen reader hears', () => {
    it('follows the label', async () => {
        const label = ref<string>();
        const wrapper = mount(() => <UiProgressionBookFront label={label.value} />);

        for (const name of ['Loading', 'Loading orders']) {
            label.value = name;
            await nextTick();
            expect(wrapper.attributes()).toEqual({
                class: 'progression-book-front',
                role: 'progressbar',
                'aria-label': name
            });
        }

        label.value = '  ';
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'progression-book-front',
            'aria-hidden': 'true'
        });
    });

    it('follows a native name that comes and goes', async () => {
        const id = ref<string>();
        const wrapper = mount(() => <UiProgressionBookFront aria-labelledby={id.value} />);

        id.value = 'title';
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'progression-book-front',
            role: 'progressbar',
            'aria-labelledby': 'title'
        });

        id.value = undefined;
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'progression-book-front',
            'aria-hidden': 'true'
        });
    });

    it('does not change with the state, and nothing warns', () => {
        const warnings = collectWarnings();

        for (const wrapper of [
            mount(() => <UiProgressionBookFront label="Loading, paused" disabled />),
            mount(() => <UiProgressionBookFront label="Loading, paused" animate="active" />),
            mount(() => <UiProgressionBookFront label="Loading, paused" active />)
        ])
            expect(wrapper.attributes()).toMatchObject({
                role: 'progressbar',
                'aria-label': 'Loading, paused'
            });

        expect(mount(() => <UiProgressionBookFront active />).classes()).toEqual([
            'progression-book-front',
            'active'
        ]);
        expect(warnings).toEqual([]);
    });
});
