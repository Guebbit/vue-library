/**
 * `UiAnimationRotatingSquares`: its two squares, and when it speaks. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiAnimationRotatingSquares } from '@guebbit/vue-ui/animation-rotating-squares';
import { collectWarnings } from '../../support/unit/warnings';

/** What css-ui draws inside, in every state. */
const INNER = `<div></div><div></div>`;

describe('the drawing', () => {
    it('is hidden and has no style when nothing is set', () => {
        expect(mount(UiAnimationRotatingSquares).html({ raw: true })).toBe(
            `<div aria-hidden="true" class="animation-rotating-squares">${INNER}</div>`
        );
    });

    it('has the same children with every prop set', () => {
        const wrapper = mount(() => (
            <UiAnimationRotatingSquares
                label="Loading"
                animate="once"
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
            <UiAnimationRotatingSquares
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
            class: 'animation-rotating-squares mine',
            style: '--animation-rotating-squares-size: 48px; top: 50%;'
        });
    });
});

describe('what a screen reader hears', () => {
    it('follows the label', async () => {
        const label = ref<string>();
        const wrapper = mount(() => <UiAnimationRotatingSquares label={label.value} />);

        for (const name of ['Loading', 'Loading orders']) {
            label.value = name;
            await nextTick();
            expect(wrapper.attributes()).toEqual({
                class: 'animation-rotating-squares',
                role: 'progressbar',
                'aria-label': name
            });
        }

        label.value = '  ';
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'animation-rotating-squares',
            'aria-hidden': 'true'
        });
    });

    it('follows a native name that comes and goes', async () => {
        const id = ref<string>();
        const wrapper = mount(() => <UiAnimationRotatingSquares aria-labelledby={id.value} />);

        id.value = 'title';
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'animation-rotating-squares',
            role: 'progressbar',
            'aria-labelledby': 'title'
        });

        id.value = undefined;
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'animation-rotating-squares',
            'aria-hidden': 'true'
        });
    });

    it('does not change with the state, and nothing warns', () => {
        const warnings = collectWarnings();

        for (const wrapper of [
            mount(() => <UiAnimationRotatingSquares label="Loading, paused" disabled />),
            mount(() => <UiAnimationRotatingSquares label="Loading, paused" animate="active" />),
            mount(() => <UiAnimationRotatingSquares label="Loading, paused" active />)
        ])
            expect(wrapper.attributes()).toMatchObject({
                role: 'progressbar',
                'aria-label': 'Loading, paused'
            });

        expect(mount(() => <UiAnimationRotatingSquares active />).classes()).toEqual([
            'animation-rotating-squares',
            'active'
        ]);
        expect(warnings).toEqual([]);
    });
});
