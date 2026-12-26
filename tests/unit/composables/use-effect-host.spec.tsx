/**
 * `useEffectHost`: which words the host of an effect takes itself, and which the wrapper writes.
 * The wrapper here is `UiHighlightLine`, the hosts are made in the spec.
 */
import { flushPromises, mount } from '@vue/test-utils';
import {
    type Component,
    defineAsyncComponent,
    defineComponent,
    h,
    mergeProps,
    type PropType,
    shallowRef
} from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { useEffectHost } from '../../../src/composables/index';
import type { HostRuntime } from '../../../src/internal/index';
import { UiButton } from '../../../src/components/button/index';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** The words a host may know, as text, so that an unset one is seen as such. */
const WORDS = ['color', 'animate', 'active', 'disabled', 'current', 'href', 'to'] as const;

/** A host that shows the props it was given in `data-got`. */
const hostWith = (props: Record<string, null> | string[]): Component =>
    defineComponent({
        name: 'TestHost',
        props: props,
        setup: (given) => () => h('section', { 'data-got': JSON.stringify(given) })
    }) as Component;

/** Knows every word, by the object form. `null` takes any type, and unset stays `undefined`. */
const knowing = hostWith(Object.fromEntries(WORDS.map((word) => [word, null])));

/** Knows none. */
const unknowing: Component = { render: () => h('section') };

/** A function component without props. Vue gives such a one only class, style and listeners. */
const functional: Component = () => h('section');

/** The smallest wrapper: it writes `is-…` for each word the host does not take. */
const Wrapper = defineComponent({
    name: 'TestWrapper',
    props: {
        as: { type: [String, Object, Function] as PropType<HostRuntime>, default: 'span' },
        href: { type: String, default: undefined },
        to: { type: [String, Object] as PropType<string>, default: undefined },
        current: { type: Boolean, default: undefined },
        color: { type: String as PropType<'primary'>, default: undefined },
        animate: { type: String as PropType<'hover' | 'active'>, default: undefined },
        active: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
        needsAnimate: { type: Boolean, default: true },
        answers: { type: Boolean, default: false }
    },
    setup(props, { slots }) {
        const host = useEffectHost(props, {
            name: 'TestWrapper',
            tag: 'span',
            animate: () => props.animate,
            answersToActive: () => props.answers,
            needsAnimate: () => props.needsAnimate
        });
        return () => {
            const { tag, attrs, words } = host.value;
            const names = Object.entries(words).flatMap(([word, value]) =>
                value ? [`is-${word}`] : []
            );
            return h(tag, mergeProps(attrs, { class: ['wrapper', ...names] }), slots);
        };
    }
});

/** What a knowing host was given. */
const gotOf = (props: Record<string, unknown>): unknown =>
    JSON.parse(
        mount(Wrapper, { props: { as: knowing, animate: 'hover', ...props } }).attributes(
            'data-got'
        )!
    );

describe('a word that is set', () => {
    it.each([
        ['the object form', Object.fromEntries(WORDS.map((word) => [word, null]))],
        ['the list form', [...WORDS]]
    ])(
        'goes to a host that declares it, by %s, and writes a class for `animate` alone',
        (_, props) => {
            const wrapper = mount(Wrapper, {
                props: {
                    as: hostWith(props),
                    color: 'primary',
                    animate: 'hover',
                    active: true,
                    disabled: true,
                    current: true,
                    href: '/x'
                }
            });

            expect(JSON.parse(wrapper.attributes('data-got')!)).toEqual({
                color: 'primary',
                animate: 'hover',
                active: true,
                disabled: true,
                current: true,
                href: '/x'
            });
            expect(wrapper.classes()).toEqual(['wrapper', 'is-animate']);
            expect(wrapper.attributes()).not.toHaveProperty('aria-current');
            expect(wrapper.attributes()).not.toHaveProperty('href');
        }
    );

    it('becomes a class or an attribute on a host that does not', () => {
        const wrapper = mount(Wrapper, {
            props: {
                as: unknowing,
                color: 'primary',
                animate: 'hover',
                active: true,
                current: true
            }
        });

        expect(wrapper.classes()).toEqual(['wrapper', 'is-color', 'is-animate', 'is-active']);
        expect(wrapper.attributes('aria-current')).toBe('page');
        expect(wrapper.attributes()).not.toHaveProperty('current');
    });

    it('goes whole to a host that is loaded later, which may be a button', async () => {
        const warnings = collectWarnings();
        const onClick = vi.fn<() => void>();
        const wrapper = mount(Wrapper, {
            props: {
                as: defineAsyncComponent(() => Promise.resolve(UiButton)),
                animate: 'hover',
                disabled: true
            },
            attrs: { label: 'Go', onClick }
        });
        await flushPromises();

        expect(wrapper.html()).toMatch(/^<button /);
        expect(wrapper.attributes()).toHaveProperty('disabled');
        wrapper.get<HTMLElement>('button').element.click();
        expect(onClick).not.toHaveBeenCalled();
        expect(warnings).toEqual([]);
    });

    it('becomes a class on a function component', () => {
        const wrapper = mount(Wrapper, {
            props: { as: functional, color: 'primary', animate: 'hover' }
        });

        expect(wrapper.html({ raw: true })).toBe(
            '<section class="wrapper is-color is-animate"></section>'
        );
    });

    it('is not told to the host when it is only the default', () => {
        expect(gotOf({})).toEqual({ animate: 'hover' });
        // Here `false` is an answer: not the open page.
        expect(gotOf({ current: false })).toEqual({ animate: 'hover', current: false });
    });
});

describe('a host without the words of a link', () => {
    it.each(['href', 'to'])('gets no dead address from `%s`, and it warns', (word) => {
        const warnings = collectWarnings();
        const wrapper = mount(Wrapper, {
            props: { as: unknowing, animate: 'hover', disabled: true, [word]: '/x' }
        });

        expect(wrapper.attributes()).toEqual({ class: 'wrapper is-animate is-disabled' });
        expect(warnings).toEqual([
            `TestWrapper: the component in \`as\` has no \`${word}\`, so no link is made. Put the link around it, or use \`as="a"\`.`
        ]);
    });
});

describe('a tag', () => {
    it.each(['fieldset', 'select', 'textarea', 'input'])(
        '<%s> is natively disabled, without a class',
        (tag) => {
            const wrapper = mount(Wrapper, {
                props: { as: tag, animate: 'hover', disabled: true }
            });

            expect(wrapper.attributes()).toEqual({
                disabled: '',
                class: 'wrapper is-animate'
            });
        }
    );

    it('is the wrapper’s own while `as` is `null`', () => {
        const wrapper = mount(Wrapper, {
            props: asStub<{ as?: string }>({ as: null, animate: 'hover' })
        });

        expect(wrapper.html()).toBe('<span class="wrapper is-animate"></span>');
    });

    it('that is a link or a button is asked for a name, and for what it holds', () => {
        const warnings = collectWarnings();

        mount(Wrapper, { props: { animate: 'hover', href: '/x' } });
        mount(Wrapper, {
            props: { animate: 'hover', as: 'button' },
            slots: { default: () => h('a', { href: '/y' }, 'y') }
        });

        expect(warnings).toEqual([
            'TestWrapper: a link without words has no name for a screen reader: write words in it, or set `aria-label`.',
            'TestWrapper: a button may not hold a link or another control. Put the two side by side.'
        ]);
    });
});

describe('the class active of the open page', () => {
    it('is written where the motion waits for it', () => {
        const props = { href: '/x', current: true };

        expect(mount(Wrapper, { props: { ...props, animate: 'active' } }).classes()).toContain(
            'is-active'
        );
        expect(mount(Wrapper, { props: { ...props, animate: 'hover' } }).classes()).not.toContain(
            'is-active'
        );
        expect(
            mount(Wrapper, { props: { ...props, animate: 'hover', answers: true } }).classes()
        ).toContain('is-active');
    });

    it('is told to a host too: it may know `animate`, and not the word `active`', () => {
        expect(gotOf({ animate: 'active', current: true })).toEqual({
            animate: 'active',
            active: true,
            current: true
        });
        expect(gotOf({ current: true, answers: true })).toMatchObject({ active: true });
    });
});

describe('a warning', () => {
    it('says that the effect never shows, once, also when `animate` is taken away', async () => {
        const warnings = collectWarnings();
        mount(Wrapper);
        mount(Wrapper);

        expect(warnings).toEqual(['TestWrapper: the effect never shows without `animate`.']);

        const later = collectWarnings();
        mount(Wrapper, { props: { needsAnimate: false } });
        const wrapper = mount(Wrapper, { props: { animate: 'hover' } });

        expect(later).toEqual([]);

        await wrapper.setProps({ animate: undefined });

        expect(later).toHaveLength(1);
    });
});

it('follows `as` while mounted, and keeps the listener', async () => {
    const host = shallowRef<HostRuntime>('span');
    const onClick = vi.fn<() => void>();
    const page = mount(() =>
        h(Wrapper, { as: host.value, animate: 'hover', disabled: true, onClick })
    );

    expect(page.html()).toBe('<span class="wrapper is-animate is-disabled"></span>');

    host.value = 'button';
    await flushPromises();

    expect(page.html()).toBe(
        '<button type="button" disabled="" class="wrapper is-animate"></button>'
    );

    host.value = unknowing;
    await flushPromises();

    expect(page.html()).toBe('<section class="wrapper is-animate is-disabled"></section>');

    await page.get('section').trigger('click');

    expect(onClick).toHaveBeenCalledOnce();
});
