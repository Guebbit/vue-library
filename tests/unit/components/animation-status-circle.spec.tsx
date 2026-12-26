/**
 * `UiAnimationStatusCircle`: its one element, always hidden. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { UiAnimationStatusCircle } from '@guebbit/vue-ui/animation-status-circle';
import { collectWarnings } from '../../support/unit/warnings';

/** What css-ui draws inside, in every state. */
const INNER = '';

describe('UiAnimationStatusCircle', () => {
    it('writes one class and is hidden when nothing is set', () => {
        expect(mount(UiAnimationStatusCircle).html({ raw: true })).toBe(
            `<span aria-hidden="true" class="animation-status-circle">${INNER}</span>`
        );
    });

    it('has the same tree with every prop set', () => {
        const warnings = collectWarnings();
        const wrapper = mount(() => (
            <UiAnimationStatusCircle
                variant="outlined"
                animate="always"
                active
                disabled
                color="primary"
                vars={{ duration: '1s' }}
            />
        ));

        expect(wrapper.html({ raw: true })).toContain(`>${INNER}</span>`);
        expect(Object.keys(wrapper.attributes()).toSorted()).toEqual([
            'aria-hidden',
            'class',
            'style'
        ]);
        expect(warnings).toEqual([]);
    });

    it('writes `active` and `disabled` without `animate` too, and does not warn', () => {
        const warnings = collectWarnings();

        expect(mount(() => <UiAnimationStatusCircle active />).classes()).toEqual([
            'animation-status-circle',
            'active'
        ]);
        expect(mount(() => <UiAnimationStatusCircle disabled />).classes()).toEqual([
            'animation-status-circle',
            'disabled'
        ]);
        expect(warnings).toEqual([]);
    });

    it('takes what the app writes on the root, beside its own', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiAnimationStatusCircle
                id="x"
                class="mine"
                style="font-size: 2em"
                vars={{ duration: '1s' }}
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.attributes()).toMatchObject({
            id: 'x',
            class: 'animation-status-circle mine',
            style: '--animation-status-circle-duration: 1s; font-size: 2em;'
        });
    });

    it('writes nothing for `filled`', () => {
        expect(mount(() => <UiAnimationStatusCircle variant="filled" />).classes()).toEqual([
            'animation-status-circle'
        ]);
    });
});
