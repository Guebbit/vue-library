/**
 * `UiHighlightRollup`: which options count for which kind, and the class of an element around it.
 * That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { UiButton } from '@guebbit/vue-ui/button';
import { UiCard } from '@guebbit/vue-ui/card';
import { highlightRollupHostClass, UiHighlightRollup } from '@guebbit/vue-ui/highlight-rollup';
import { collectWarnings } from '../../support/unit/warnings';

describe('openOn', () => {
    it('opens the doors in place of `animate`, and says so', () => {
        const warnings = collectWarnings();
        const wrapper = mount(() => (
            <UiHighlightRollup kind="doors" openOn="active" animate="hover" />
        ));

        expect(wrapper.classes()).toEqual([
            'highlight-rollup',
            'highlight-rollup-doors',
            'highlight-rollup-doors-open-on-active',
            'animate-on-active'
        ]);
        expect(warnings).toEqual([
            'UiHighlightRollup: `openOn` takes the place of `animate`: give only one.'
        ]);
    });

    it('keeps `animate` from the host too', () => {
        collectWarnings();
        const wrapper = mount(() => (
            <UiHighlightRollup as={UiButton} kind="doors" openOn="active" animate="hover" />
        ));

        expect(wrapper.classes()).not.toContain('animate-on-hover');
    });

    it('answers to the open page', () => {
        const wrapper = mount(() => (
            <UiHighlightRollup kind="doors" openOn="active" href="/x" current />
        ));

        expect(wrapper.attributes('aria-current')).toBe('page');
        expect(wrapper.classes()).toContain('active');
    });
});

describe('an option of another kind', () => {
    it.each([
        ['from', { kind: 'doors', from: 'top' }],
        ['from', { kind: 'mirror', from: 'top' }],
        ['invert', { kind: 'doors', invert: true }],
        ['invert', { kind: 'mirror', invert: true }],
        ['vertical', { kind: 'fill', vertical: true }],
        ['vertical', { kind: 'mirror', vertical: true }],
        ['openOn', { kind: 'fill', openOn: 'hover' }],
        ['openOn', { kind: 'mirror', openOn: 'hover' }]
    ] as const)('%s warns and writes nothing: %o', (option, props) => {
        const warnings = collectWarnings();
        const plain = mount(() => <UiHighlightRollup kind={props.kind} animate="always" />);
        const wrapper = mount(() => <UiHighlightRollup {...props} animate="always" />);

        expect(wrapper.classes()).toEqual(plain.classes());
        expect(warnings).toEqual([
            `UiHighlightRollup: \`${option}\` has no effect with kind="${props.kind}".`
        ]);
    });

    it('counts again when the kind changes, and warns when it stops counting', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(UiHighlightRollup, { props: { from: 'right', animate: 'hover' } });

        expect(warnings).toEqual([]);

        await wrapper.setProps({ kind: 'mirror' });

        expect(wrapper.classes()).not.toContain('highlight-rollup-horizontal');
        expect(warnings).toHaveLength(1);

        await wrapper.setProps({ kind: undefined });

        expect(wrapper.classes()).toContain('highlight-rollup-horizontal');
    });
});

it('warns without `animate` for the fill alone, also when it is taken away', async () => {
    const warnings = collectWarnings();
    mount(() => <UiHighlightRollup kind="doors" />);
    mount(() => <UiHighlightRollup kind="mirror" />);
    const wrapper = mount(UiHighlightRollup, { props: { animate: 'hover' } });

    expect(warnings).toEqual([]);

    await wrapper.setProps({ animate: undefined });

    expect(warnings).toEqual(['UiHighlightRollup: the effect never shows without `animate`.']);
});

it('is one element with UiCard, with its picture and what the app writes', () => {
    const wrapper = mount(() => (
        <UiHighlightRollup
            as={UiCard}
            kind="mirror"
            animate="hover"
            background={{ src: '/a.svg', alt: '' }}
            class="mine"
            style="color: red"
            vars={{ opacity: 0.5 }}
        />
    ));

    expect(wrapper.attributes()).toEqual({
        class: 'card animate-on-hover highlight-rollup highlight-rollup-mirror mine',
        style: '--highlight-rollup-opacity: 0.5; color: red;'
    });
    expect(wrapper.get('img').classes()).toEqual(['card-background']);
});

describe('highlightRollupHostClass', () => {
    it.each([
        [{ kind: 'doors', animate: 'hover' }, 'highlight-rollup-doors-animate-on-hover'],
        [{ kind: 'doors', animate: 'active' }, 'highlight-rollup-doors-animate-on-active'],
        [{ kind: 'doors', animate: 'always' }, 'highlight-rollup-doors-animate-active'],
        [{ kind: 'mirror', animate: 'hover' }, 'highlight-rollup-mirror-animate-on-hover'],
        [{ kind: 'mirror', animate: 'active' }, 'highlight-rollup-mirror-animate-on-active'],
        [{ kind: 'mirror', animate: 'always' }, 'highlight-rollup-mirror-animate-active'],
        [
            { kind: 'doors', animate: 'always', openOn: 'hover' },
            'highlight-rollup-doors-animate-open-on-hover'
        ],
        [
            { kind: 'doors', animate: 'hover', openOn: 'active' },
            'highlight-rollup-doors-animate-open-on-active'
        ],
        [
            { kind: 'doors', animate: 'hover', openOn: 'always' },
            'highlight-rollup-doors-animate-open-active'
        ]
    ] as const)('%o', (options, name) => {
        expect(highlightRollupHostClass(options)).toBe(name);
    });
});
