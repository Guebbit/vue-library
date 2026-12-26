/**
 * What all buttons share, on a small component of its own: each setting alone and the class
 * `active`. The root itself is `use-root.spec.tsx`, the name `use-name-check.spec.tsx`.
 */
import { mount } from '@vue/test-utils';
import { defineComponent, h, type PropType, shallowRef } from 'vue';
import { describe, expect, it } from 'vitest';
import { type ButtonStateSettings, useButtonState } from '../../../src/composables/index';
import type { RootProps } from '../../../src/internal/index';
import { collectWarnings } from '../../support/unit/warnings';

/** A component that draws what `useButtonState` decides; `isActive` is its `data-active`. */
const buttonWith = (settings: Partial<ButtonStateSettings> = {}) =>
    defineComponent({
        name: 'UiTest',
        props: {
            href: { type: String, default: undefined },
            current: { type: Boolean, default: undefined },
            disabled: { type: Boolean, default: false },
            type: { type: String as PropType<RootProps['type']>, default: undefined },
            active: { type: Boolean, default: false },
            pressed: { type: Boolean, default: undefined },
            label: { type: String, default: undefined }
        },
        setup(props, { slots }) {
            const element = shallowRef<HTMLElement | null>(null);

            const state = useButtonState(props, element, { name: 'UiTest', ...settings });

            return () =>
                h(
                    state.value.root.tag,
                    {
                        ...state.value.root.attrs,
                        ...state.value.attrs,
                        ref: element,
                        'data-active': String(state.value.isActive)
                    },
                    slots.default?.()
                );
        }
    });

/** The warning about a missing name. */
const NO_NAME =
    'UiTest: a button without words has no name for a screen reader: write words in it, or set `label`.';

/** The warning about a link in a button. */
const NESTED = 'UiTest: a button may not hold a link or another control. Put the two side by side.';

describe('the pressed state', () => {
    it.each([
        [undefined, undefined],
        [false, 'false'],
        [true, 'true']
    ])('%s is written as %s', (pressed, written) => {
        const wrapper = mount(buttonWith(), { props: { pressed } });

        expect(wrapper.attributes('aria-pressed')).toBe(written);
        expect(wrapper.attributes('data-active')).toBe('false');
    });

    it('is refused on a link, once, also when it is `false`', () => {
        const warnings = collectWarnings();

        const first = mount(buttonWith({ pressedIsActive: () => true }), {
            props: { href: '/x', pressed: true, label: 'X' }
        });
        mount(buttonWith(), { props: { href: '/x', pressed: false, label: 'X' } });

        expect(first.attributes('aria-pressed')).toBeUndefined();
        expect(first.attributes('data-active')).toBe('false');
        expect(warnings).toEqual([expect.stringContaining('a link cannot be `pressed`')]);
    });
});

describe('the class active', () => {
    it.each([
        ['active', { active: true }, 'true', 'true'],
        ['pressed', { pressed: true }, 'false', 'true'],
        ['not pressed', { pressed: false }, 'false', 'false'],
        ['a current link', { href: '/x', current: true }, 'false', 'true'],
        ['any other link', { href: '/x', current: false }, 'false', 'false']
    ])('%s', (_, props, alone, withSetting) => {
        const plain = mount(buttonWith(), { props });
        const answering = mount(buttonWith({ pressedIsActive: () => true }), { props });

        expect(plain.attributes('data-active')).toBe(alone);
        expect(answering.attributes('data-active')).toBe(withSetting);
    });

    it('says nothing to a screen reader', () => {
        const wrapper = mount(buttonWith(), { props: { active: true } });

        expect(wrapper.html()).toBe('<button type="button" data-active="true"></button>');
    });
});

describe('the name', () => {
    it('is the label', () => {
        const wrapper = mount(buttonWith(), { props: { label: 'Save' } });

        expect(wrapper.attributes('aria-label')).toBe('Save');
    });

    it('is looked for in the page, a control inside too', () => {
        const warnings = collectWarnings();

        mount(buttonWith());
        mount(buttonWith(), { slots: { default: '<a href="/x">x</a>' } });

        expect(warnings).toEqual([NO_NAME, NESTED]);
    });
});
