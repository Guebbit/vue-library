/**
 * `UiAnimationRaindropConcentric`: its four rings, and what reaches them. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { nextTick, ref } from 'vue';
import { describe, expect, it } from 'vitest';
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui/animation-raindrop-concentric';
import { collectWarnings } from '../../support/unit/warnings';

/** What css-ui draws inside, in every state. */
const INNER = '<span></span><span></span><span></span><span></span>';

describe('UiAnimationRaindropConcentric', () => {
    it('writes one class and is hidden when nothing is set', () => {
        expect(mount(UiAnimationRaindropConcentric).html({ raw: true })).toBe(
            `<div aria-hidden="true" class="animation-raindrop-concentric">${INNER}</div>`
        );
    });

    it('has the same tree with every prop set', () => {
        const warnings = collectWarnings();
        const wrapper = mount(() => (
            <UiAnimationRaindropConcentric
                pattern="drift"
                animate="always"
                active
                disabled
                color="primary"
                vars={{ size: '40px' }}
            />
        ));

        expect(wrapper.html({ raw: true })).toContain(`>${INNER}</div>`);
        expect(Object.keys(wrapper.attributes()).toSorted()).toEqual([
            'aria-hidden',
            'class',
            'style'
        ]);
        expect(warnings).toEqual([]);
    });

    it('writes `active` and `disabled` without `animate` too, and does not warn', () => {
        const warnings = collectWarnings();

        expect(mount(() => <UiAnimationRaindropConcentric active />).classes()).toEqual([
            'animation-raindrop-concentric',
            'active'
        ]);
        expect(mount(() => <UiAnimationRaindropConcentric disabled />).classes()).toEqual([
            'animation-raindrop-concentric',
            'disabled'
        ]);
        expect(warnings).toEqual([]);
    });

    it('writes nothing for `even`, nor for empty `vars`', () => {
        expect(
            mount(() => <UiAnimationRaindropConcentric pattern="even" vars={{}} />).attributes()
        ).toEqual({
            'aria-hidden': 'true',
            class: 'animation-raindrop-concentric'
        });
    });

    it('starts and stops on the same rings', async () => {
        const isRunning = ref(false);
        const wrapper = mount(() => (
            <UiAnimationRaindropConcentric animate="active" active={isRunning.value} />
        ));
        const rings = wrapper.findAll('span').map((ring) => ring.element);

        for (const state of [true, false]) {
            isRunning.value = state;
            await nextTick();
            expect(wrapper.classes('active')).toBe(state);
        }

        expect(wrapper.findAll('span').map((ring) => ring.element)).toEqual(rings);
    });
});
