/**
 * `UiAnimationMapPinPulse`: its two elements, and what reaches them. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { UiAnimationMapPinPulse } from '@guebbit/vue-ui/animation-map-pin-pulse';
import { collectWarnings } from '../../support/unit/warnings';

/** What css-ui draws inside, in every state. */
const INNER = '<span></span><span></span>';

describe('UiAnimationMapPinPulse', () => {
    it('writes one class when nothing is set, and is hidden from screen readers', () => {
        expect(mount(UiAnimationMapPinPulse).html({ raw: true })).toBe(
            `<div class="animation-map-pin-pulse" aria-hidden="true">${INNER}</div>`
        );
    });

    it('has the same tree with every prop set', () => {
        const warnings = collectWarnings();
        const wrapper = mount(() => (
            <UiAnimationMapPinPulse
                entrance="drop"
                animate="once"
                active
                disabled
                color="primary"
                vars={{ size: '60px' }}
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

        expect(mount(() => <UiAnimationMapPinPulse active />).classes()).toEqual([
            'animation-map-pin-pulse',
            'active'
        ]);
        expect(mount(() => <UiAnimationMapPinPulse disabled />).classes()).toEqual([
            'animation-map-pin-pulse',
            'disabled'
        ]);
        expect(warnings).toEqual([]);
    });

    it('takes what the app writes on the root, beside its own', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiAnimationMapPinPulse
                id="x"
                class="mine"
                style="top: 50%"
                vars={{ size: '60px' }}
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.attributes()).toMatchObject({
            id: 'x',
            class: 'animation-map-pin-pulse mine',
            style: '--animation-map-pin-pulse-size: 60px; top: 50%;'
        });
    });

    it('can be shown to screen readers by the app', () => {
        expect(
            mount(() => <UiAnimationMapPinPulse aria-hidden="false" />).attributes('aria-hidden')
        ).toBe('false');
    });
});
