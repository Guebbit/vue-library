/**
 * `overline` and `subtitle` are a slot too wherever they are a prop (contract, "slots"), found by
 * itself for every component the package exports.
 */
import { mount } from '@vue/test-utils';
import { type Component, createCommentVNode, h } from 'vue';
import { describe, expect, it } from 'vitest';
import * as library from '@guebbit/vue-ui';
import type { Controls } from '../../../docs/examples/types';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** The playground's settings, which hold every required prop. */
const controls = Object.assign(
    {},
    ...Object.values(
        import.meta.glob<Controls>('/docs/examples/*/controls.ts', {
            import: 'default',
            eager: true
        })
    )
) as Controls;

/** Each component that takes one of the two texts. */
const cases = Object.entries(library)
    .filter(([name, value]) => /^Ui[A-Z]/.test(name) && value !== null)
    .flatMap(([name, value]) => {
        const component = asStub<Component & { props: Record<string, unknown> }>(value);
        return ['overline', 'subtitle']
            .filter((text) => text in component.props)
            .map((text) => ({ name, text, component }));
    });

it('finds the components', () => {
    expect(cases.length).toBeGreaterThan(12);
});

describe('a text that is a prop and a slot', () => {
    it.each(cases)('$name: the slot `$text` wins', ({ name, text, component }) => {
        collectWarnings();
        const wrapper = mount(component, {
            props: { ...controls[name].initial, [text]: 'the prop' },
            slots: { [text]: () => h('em', 'the slot') }
        });

        expect(wrapper.find('em').exists()).toBe(true);
        expect(wrapper.text()).not.toContain('the prop');
    });

    it.each(cases)('$name: an empty slot `$text` gives the prop', ({ name, text, component }) => {
        collectWarnings();
        const wrapper = mount(component, {
            props: { ...controls[name].initial, [text]: 'the prop' },
            slots: { [text]: () => createCommentVNode('v-if') }
        });

        expect(wrapper.text()).toContain('the prop');
    });
});
