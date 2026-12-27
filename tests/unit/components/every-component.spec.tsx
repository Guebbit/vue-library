/**
 * What holds for every component the package exports, found by itself: a new folder is in here as
 * soon as it is exported.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, defineComponent, h, nextTick, ref } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '@guebbit/vue-ui';
import type { Controls } from '../../../docs/examples/types';
import type { ApiFile } from '../../../scripts/docs/api/types';
import { animateClasses } from '../../../src/internal/animate-classes';
import { asStub } from '../../support/stub';
import { expectWarning } from '../../support/unit/expect-warning';
import { watchLeftovers } from '../../support/unit/leftovers';
import { stubPopovers } from '../../support/unit/popover-stub';
import { sortAttributes } from '../../support/unit/sort-attributes';
import { collectWarnings } from '../../support/unit/warnings';

/** One prop as a component declares it. */
interface PropDefinition {
    type?: unknown;
    required?: boolean;
    validator?: (value: unknown) => boolean;
}

/** A component with its props in the object form, as all of ours are. */
type Declared = Component & { name: string; props: Record<string, PropDefinition> };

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

/** Every exported component, by name. */
const components = Object.entries(library)
    .filter(([name, value]) => /^Ui[A-Z]/.test(name) && value !== null)
    .map(([name, value]) => [name, asStub<Declared>(value)] as const);

/** The required props of a component, with a right value. */
const requiredOf = ({ name, props }: Declared): Record<string, unknown> =>
    Object.fromEntries(
        Object.entries(controls[name].initial ?? {}).filter(([prop]) => props[prop].required)
    );

it('finds the components', () => {
    expect(components.length).toBeGreaterThan(35);
});

/** Its html without Vue's counted ids, and without the comments that keep an empty place. */
const plain = (html: string): string =>
    html.replaceAll(/\bv-\d+/g, 'v').replaceAll(/<!--.*?-->/g, '');

/** What a component draws with these props, and what the library says about them. */
const look = (component: Component, props: Record<string, unknown>) => {
    const warnings = collectWarnings();
    const wrapper = mount(component, { props, attachTo: document.body });
    const html = plain(wrapper.html({ raw: true }));
    wrapper.unmount();
    return { html, warnings: [...warnings] };
};

/** Every prop of every component. */
const everyProp = components.flatMap(([name, component]) =>
    Object.entries(component.props).map(([prop, definition]) => ({
        name,
        prop,
        component,
        definition
    }))
);

/** What the playgrounds have no value for. */
const OWN_VALUES: Record<string, Record<string, unknown>> = {
    UiHighlightBorder: { lines: ['top', 'left'], reverse: ['top', 'left'] },
    UiInputUpload: { modelValue: [new File(['a'], 'a.txt'), new File(['b'], 'b.txt')] },
    UiInputUploadAvatar: { modelValue: new File(['a'], 'a.png') },
    UiInputTextarea: { modelValue: 'Two\nlines' },
    UiInputChoiceRadio: { modelValue: 'a' },
    UiInputChoiceSwitch: { modelValue: true },
    UiInputUploadZone: { modelValue: [new File(['a'], 'a.txt'), new File(['b'], 'b.txt')] }
};

/** Every value the playground, or the table above, has for a prop. */
const valuesOf = (name: string, prop: string): unknown[] => [
    ...[OWN_VALUES[name]?.[prop], controls[name].initial?.[prop]].filter(
        (value) => value !== undefined
    ),
    ...Object.values(controls[name].samples?.[prop] ?? {})
];

/** Every prop that takes a list. */
const listProps = everyProp.filter(({ definition }) => [definition.type].flat().includes(Array));

/** Each with every right list there is: those among its values, or its one word in a list. */
const lists = listProps.flatMap(({ name, prop, component }) => {
    const values = valuesOf(name, prop).filter((value) => value !== null);
    const given = values.filter((value) => Array.isArray(value));
    const all = given.length > 0 ? given : [values.slice(0, 1)];
    return all
        .filter((items) => items.length > 0)
        .map((items: unknown[], place) => ({ name, prop, component, items, place }));
});

/** What a missing value turns into where nobody looked. */
const NOT_WORDS = /\b(?:null|undefined|NaN)\b|\[object/;

/**
 * A list with holes, also in the lists of its groups. Among objects `false` is one too, which
 * `isReady && { … }` leaves; among values it is a value.
 */
const withHoles = (items: readonly unknown[]): unknown[] => {
    const [first, ...rest] = items.map((item) =>
        typeof item === 'object' && item && 'options' in item
            ? { ...item, options: withHoles(item.options as unknown[]) }
            : item
    );
    const isOfObjects = items.every((item) => typeof item === 'object');
    return [null, first, undefined, ...(isOfObjects ? [false] : []), ...rest, null];
};

/** Each component beside each value it may hold; one without `v-model` beside its playground's start. */
const held = components.flatMap(([name, component]) => {
    const { initial = {} } = controls[name];
    const values = valuesOf(name, 'modelValue').filter((value) => value !== null);
    return values.length === 0
        ? [{ name, component, props: initial }]
        : values.map((modelValue) => ({ name, component, props: { ...initial, modelValue } }));
});

/** Every prop that may be unset beside those values, and beside the words the start has. */
const beside = held.flatMap(({ name, component, props }) =>
    Object.entries(component.props)
        .filter(([prop, { required }]) => !required && prop !== 'modelValue')
        .map(([prop]) => ({ name, component, prop, props }))
);

describe('data that is not there yet', () => {
    it('has a right list for every prop that takes one', () => {
        const filled = new Set(lists.map(({ name, prop }) => `${name}.${prop}`));

        expect(listProps.length).toBeGreaterThan(45);
        expect(
            listProps.map(({ name, prop }) => `${name}.${prop}`).filter((one) => !filled.has(one))
        ).toEqual([]);
    });

    it('has a value for every component with `v-model`', () => {
        const filled = new Set(
            held.filter(({ props }) => 'modelValue' in props).map(({ name }) => name)
        );

        expect(
            components
                .filter(([name, { props }]) => 'modelValue' in props && !filled.has(name))
                .map(([name]) => name)
        ).toEqual([]);
    });

    it.each(everyProp)('$name lives with $prop: null', async ({ component, prop, definition }) => {
        const required = requiredOf(component);
        // Vue speaks only of a required prop that has a run-time type.
        if (definition.required && definition.type !== null) expectWarning(/Invalid prop/);

        const early = look(component, { ...required, [prop]: null });

        const late = mount(component, { props: required, attachTo: document.body });
        const unset = plain(late.html({ raw: true }));
        await late.setProps({ [prop]: null });
        await late.setProps({ [prop]: required[prop] });
        const again = plain(late.html({ raw: true }));
        late.unmount();

        expect(sortAttributes(again)).toBe(sortAttributes(unset));
        expect(early.html).not.toMatch(NOT_WORDS);

        // A required prop has no unset, and `null` as a value says "nothing chosen", which may
        // bring a warning: there is less to compare.
        const { html, warnings } = look(component, required);
        const comparable = {
            ...(!definition.required && { html }),
            ...(!definition.required && prop !== 'modelValue' && { warnings })
        };
        expect(early).toMatchObject(comparable);
    });

    it.each(lists)(
        '$name skips what is missing in $prop, list $place',
        async ({ component, prop, items }) => {
            const required = requiredOf(component);
            const holed = withHoles(items);

            const whole = look(component, { ...required, [prop]: items });

            expect(look(component, { ...required, [prop]: holed })).toEqual(whole);

            const wrapper = mount(component, {
                props: { ...required, [prop]: items },
                attachTo: document.body
            });
            await wrapper.setProps({ [prop]: holed });
            const later = plain(wrapper.html({ raw: true }));
            wrapper.unmount();

            expect(sortAttributes(later)).toBe(sortAttributes(whole.html));
        }
    );

    it.each(beside)('$name takes $prop: null as unset, beside a value', (row) => {
        const { component, prop, props } = row;
        const others = Object.fromEntries(Object.entries(props).filter(([key]) => key !== prop));

        expect(look(component, { ...others, [prop]: null })).toEqual(look(component, others));
    });
});

describe('a name in `vars` that css-ui does not have', () => {
    it.each(everyProp.filter(({ prop }) => prop === 'vars'))(
        'is told by $name',
        ({ name, component }) => {
            const vars = { paddding: '1px' };
            const { warnings } = look(component, { ...requiredOf(component), vars });

            // One alone: a part inside that says it too would say it in a name the app never wrote.
            expect(warnings.filter((warning) => warning.includes('paddding'))).toEqual([
                `${name}: \`vars\` has no \`paddding\`, so it is not written. The names are css-ui’s, without \`--\` and the prefix.`
            ]);
        }
    );
});

/** Every component with `animate`, with each word its validator lets through. */
const animated = components.flatMap(([name, component]) =>
    Object.entries(animateClasses)
        .filter(([word]) => component.props.animate?.validator?.(word))
        .map(([word, className]) => ({ name, component, word, className }))
);

/** These give the word to the components in them, which check it and write its class. */
const HANDED_ON = [
    'UiButtonGroup',
    'UiCardCountdown',
    'UiDisclosureGroup',
    'UiInputChoiceRadioGroup'
];

describe('the validator of `animate`', () => {
    it('lets a word through in every component with `animate`', () => {
        const names = new Set(animated.map(({ name }) => name));

        expect(
            components
                .filter(([name, { props }]) => 'animate' in props && !names.has(name))
                .map(([name]) => name)
        ).toEqual(HANDED_ON);
        expect(names.size).toBeGreaterThan(30);
    });

    it.each(animated)('$name writes $className on its root', ({ component, word, className }) => {
        collectWarnings();
        const wrapper = mount(component, { props: { ...requiredOf(component), animate: word } });

        expect(wrapper.classes()).toContain(className);
    });
});

/** The first of css-ui's variables of each component that has some, as its API table names it. */
const firstVariable = new Map(
    Object.values(
        import.meta.glob<ApiFile>('/docs/generated/api/*.json', { import: 'default', eager: true })
    )
        .flatMap((file) => file.components)
        .flatMap(({ name, variables }) => (variables[0] ? [[name, variables[0]] as const] : []))
);

/** Where something an app writes goes when that is not the root, and why. */
interface Elsewhere {
    /** The element that takes the attributes and listeners, as a css selector. */
    attributes: string;
    /** The one that takes `class` and `style`. Unset: the root. */
    look?: string;
    why: string;
}

const CONTROL: Elsewhere = {
    attributes: 'input, select, textarea',
    why: '`autocomplete`, `data-` and `@focus` are for the native control; the look is for the box'
};

const ELSEWHERE: Record<string, Elsewhere> = {
    UiInput: CONTROL,
    UiInputTextarea: CONTROL,
    UiInputChoiceCard: CONTROL,
    UiInputChoiceCheckbox: CONTROL,
    UiInputChoiceRadio: CONTROL,
    UiInputChoiceSwitch: CONTROL,
    UiInputSelect: CONTROL,
    UiInputSelectTags: CONTROL,
    UiInputUpload: CONTROL,
    UiInputUploadAvatar: CONTROL,
    UiInputUploadZone: CONTROL,
    UiInputSelectList: {
        attributes: '.input-select-list',
        why: 'the list has the role and the name of the group'
    },
    UiDropdownGroup: {
        attributes: '.dropdown-group',
        look: '.dropdown-group',
        why: 'the title stands beside the list, so there is no root around both'
    },
    UiDropdownItem: {
        attributes: '.dropdown-item',
        look: '.dropdown-item',
        why: 'the `<li>` is only its place in the list: the button in it is the entry'
    }
};

/** The element inside, or the root itself where no selector is given. */
const within = (root: HTMLElement, selector = ':scope'): HTMLElement =>
    [root, ...root.querySelectorAll<HTMLElement>('*')].find((element) =>
        selector === ':scope' ? element === root : element.matches(selector)
    ) ?? expect.fail(`nothing in the component is \`${selector}\``);

describe('what an app writes on a component', () => {
    it.each(components)('reaches the html of %s', (name, component) => {
        collectWarnings();
        const { attributes, look: lookPlace } = ELSEWHERE[name] ?? {};
        const variable = 'vars' in component.props ? firstVariable.get(name) : undefined;
        const props = {
            ...requiredOf(component),
            ...(variable && { vars: { [variable.name]: '7' } })
        };
        const bare = mount(component, { props }).element as HTMLElement;
        const heard = vi.fn();

        const root = mount(component, {
            props,
            attrs: {
                class: 'of-the-app',
                style: 'z-index: 7',
                'data-of-the-app': 'yes',
                onPing: heard
            }
        }).element as HTMLElement;
        const target = within(root, attributes);
        const box = within(root, lookPlace);
        target.dispatchEvent(new Event('ping'));

        // Beside its own: an app's class and style take nothing of ours away.
        expect([...box.classList]).toEqual(
            expect.arrayContaining([...within(bare, lookPlace).classList, 'of-the-app'])
        );
        expect(box.style.cssText).toBe(
            `${within(bare, lookPlace).style.cssText} z-index: 7;`.trim()
        );
        expect(root.outerHTML).toContain(variable ? `${variable.css}: 7;` : '');
        expect(target.dataset.ofTheApp).toBe('yes');
        expect(heard).toHaveBeenCalledOnce();
    });

    it('has a reason only for components that need one', () => {
        const names = new Set(components.map(([name]) => name));

        expect(Object.keys(ELSEWHERE).filter((name) => !names.has(name))).toEqual([]);
    });
});

/** Each component as its playground starts, with its values, and open where it can be. */
const opened = held.flatMap(({ name, component, props }) =>
    'open' in component.props
        ? [
              { name, component, props, state: 'closed' },
              { name, component, props: { ...props, open: true, inPage: false }, state: 'open' },
              ...('tooltip' in component.props
                  ? [
                        {
                            name,
                            component,
                            props: { ...props, open: true, inPage: false, tooltip: true },
                            state: 'open as a tooltip'
                        }
                    ]
                  : [])
          ]
        : [{ name, component, props, state: 'drawn' }]
);

describe('a component that goes', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it.each(opened)('$name leaves nothing behind, $state', async ({ component, props }) => {
        collectWarnings();
        stubPopovers();
        const left = watchLeftovers();

        // Taken away as an app does it: `unmount()` of the test tools empties the page first.
        const isThere = ref(true);
        mount(() => (isThere.value ? h(component, props) : undefined), { attachTo: document.body });
        await flushPromises();
        vi.advanceTimersByTime(0);
        isThere.value = false;
        await nextTick();
        vi.advanceTimersByTime(0);

        expect(left.now()).toEqual([]);
    });

    it('would be told of a listener, a timer and an address left behind', () => {
        const left = watchLeftovers();
        const careless = defineComponent({
            setup: () => {
                document.addEventListener('paste', vi.fn());
                addEventListener('resize', vi.fn(), { passive: true });
                setTimeout(vi.fn(), 9);
                URL.createObjectURL(new Blob());
            },
            render: () => h('p')
        });

        mount(careless).unmount();

        expect(left.now()).toEqual([
            'document: paste',
            'window: resize',
            'a timer',
            'an address of a file'
        ]);
    });
});
