/**
 * Native ticks and a held value, kept equal: the three rules by themselves, then the composable
 * with bare inputs. What the components add is `tests/unit/components/input-choice.spec.tsx`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, type PropType, ref, useModel } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import {
    boxRule,
    type ChoiceRule,
    oneRule,
    severalRule,
    useChoiceControl
} from '../../../src/composables/index';
import type { ChoiceValue } from '../../../src/internal/index';

describe('the rules', () => {
    it.each<[string, ChoiceRule, unknown, ChoiceValue | undefined, boolean]>([
        ['one: its value', oneRule, 'a', 'a', true],
        ['one: another type', oneRule, 1, '1', false],
        ['one: empty text', oneRule, '', '', true],
        ['one: no value', oneRule, undefined, undefined, false],
        ['one: a list', oneRule, ['a'], 'a', false],
        ['several: in the list', severalRule, ['a', 'b'], 'b', true],
        ['several: another type', severalRule, [1], '1', false],
        ['several: one value', severalRule, 'a', 'a', false],
        ['several: no value', severalRule, [undefined], undefined, false],
        ['box: yes', boxRule, true, 'a', true],
        ['box: no', boxRule, false, 'a', false],
        ['box: a text', boxRule, 'a', 'a', false],
        ['box: in the list', boxRule, ['a'], 'a', true],
        ['box: a list, no value', boxRule, ['a'], undefined, false]
    ])('%s', (_, rule, held, value, expected) => {
        expect(rule.isTicked(held, value)).toBe(expected);
    });

    it.each<[string, ChoiceRule, unknown, ChoiceValue | undefined, boolean, unknown]>([
        ['one: moves', oneRule, 'a', 'b', true, 'b'],
        ['one: without a value stays', oneRule, 'a', undefined, true, 'a'],
        ['several: adds last', severalRule, ['b'], 'a', true, ['b', 'a']],
        ['several: takes away', severalRule, ['b', 'a'], 'b', false, ['a']],
        ['several: starts a list from one value', severalRule, 'x', 'a', true, ['a']],
        ['box: yes', boxRule, undefined, 'a', true, true],
        ['box: from a text to no', boxRule, 'x', 'a', false, false],
        ['box: adds last', boxRule, ['b'], 'a', true, ['b', 'a']],
        ['box: without a value stays', boxRule, ['b'], undefined, true, ['b']]
    ])('%s', (_, rule, held, value, isTicked, expected) => {
        expect(rule.next(held, value, isTicked)).toEqual(expected);
    });

    it('never change the app’s list', () => {
        const list = Object.freeze(['a', 'b']);

        expect(severalRule.next(list, 'c', true)).not.toBe(list);
        expect(boxRule.next(list, 'a', false)).toEqual(['b']);
        expect(list).toEqual(['a', 'b']);
    });
});

/** Boxes, one per value, that share one held value. */
const Boxes = defineComponent({
    props: {
        modelValue: {
            type: [String, Boolean, Array] as PropType<string | boolean | string[]>,
            default: undefined
        },
        values: { type: Array as PropType<readonly string[]>, required: true },
        type: { type: String as PropType<'checkbox' | 'radio'>, default: 'checkbox' },
        off: { type: String, default: '' },
        fixed: { type: String, default: '' }
    },
    emits: { 'update:modelValue': (_value: never) => true },
    setup(props) {
        const root = ref<HTMLElement>();
        const { isTicked, listeners } = useChoiceControl({
            model: useModel(props, 'modelValue'),
            members: () => {
                const { values } = props;
                return [...(root.value?.querySelectorAll('input') ?? [])].map((input, index) => ({
                    input,
                    value: values[index],
                    isFixed: values[index] === props.fixed
                }));
            },
            rule: () => (props.type === 'radio' ? oneRule : boxRule)
        });
        return () => (
            <div ref={root}>
                {props.values.map((value) => (
                    <input
                        key={value}
                        type={props.type}
                        name="n"
                        checked={isTicked(value)}
                        disabled={value === props.off}
                        {...listeners(value, value === props.fixed)}
                    />
                ))}
            </div>
        );
    }
});

/** The ticks in a place, as `10`. */
const ticksIn = (place: Element): string =>
    [...place.querySelectorAll('input')].map(({ checked }) => (checked ? '1' : '0')).join('');

/** The first ticks, which a browser's own reset brings back. */
const firstTicksIn = (place: Element): string =>
    [...place.querySelectorAll('input')]
        .map(({ defaultChecked }) => (defaultChecked ? '1' : '0'))
        .join('');

/**
 * Puts a page in the document as a server sent it, lets the user press, then wakes it up.
 *
 * @param page - the app
 * @param pressed - which boxes, by their place
 * @param errorHandler - of the app
 */
const wake = async (
    page: Component,
    pressed: readonly number[],
    errorHandler?: () => void
): Promise<Element> => {
    const place = document.createElement('div');
    place.innerHTML = await renderToString(createSSRApp(page));
    document.body.append(place);
    for (const index of pressed) place.querySelectorAll('input')[index].click();
    const app = createSSRApp(page);
    if (errorHandler) app.config.errorHandler = errorHandler;
    app.mount(place);
    await flushPromises();
    return place;
};

describe('useChoiceControl', () => {
    it('puts a refused change back, and shows one that is accepted later', async () => {
        const held = ref('a');
        const asked = vi.fn();
        const wrapper = mount(
            () => (
                <Boxes
                    type="radio"
                    values={['a', 'b']}
                    modelValue={held.value}
                    onUpdate:modelValue={asked}
                />
            ),
            { attachTo: document.body }
        );

        wrapper.findAll('input')[1].element.click();
        await flushPromises();

        expect(asked).toHaveBeenCalledExactlyOnceWith('b');
        expect(ticksIn(wrapper.element as Element)).toBe('10');

        held.value = 'b';
        await flushPromises();

        expect(ticksIn(wrapper.element as Element)).toBe('01');
    });

    it('gives a control that appears later its tick, and that as its first one', async () => {
        const values = ref(['a']);
        const asked = vi.fn();
        const wrapper = mount(() => (
            <Boxes values={values.value} modelValue={['b']} onUpdate:modelValue={asked} />
        ));
        await flushPromises();
        values.value = ['a', 'b'];
        await flushPromises();

        expect(ticksIn(wrapper.element as Element)).toBe('01');
        expect(firstTicksIn(wrapper.element as Element)).toBe('01');
        expect(asked).not.toHaveBeenCalled();
    });

    it('sees the first control of a list that was empty', async () => {
        const values = ref<string[]>([]);
        const wrapper = mount(() => <Boxes values={values.value} modelValue={['a']} />);
        values.value = ['a'];
        await flushPromises();

        expect(firstTicksIn(wrapper.element as Element)).toBe('1');
    });

    it.each([
        ['', false],
        [', also when the first listener throws', true]
    ])('sends two boxes ticked before the page woke up%s', async (_, isThrowing) => {
        const errorHandler = vi.fn();
        const sent: unknown[] = [];
        const page = defineComponent(() => {
            const held = ref<string[]>([]);
            const take = (value: string[]): void => {
                sent.push(value);
                held.value = value;
                if (isThrowing && sent.length === 1) throw new Error('of the app');
            };
            return () => (
                <div>
                    {['a', 'b', 'c'].map((value) => (
                        <Boxes
                            key={value}
                            values={[value]}
                            modelValue={held.value}
                            onUpdate:modelValue={take}
                        />
                    ))}
                </div>
            );
        });

        const place = await wake(page, [0, 2], errorHandler);

        expect(sent).toEqual([['a'], ['a', 'c']]);
        expect(ticksIn(place)).toBe('101');
        expect(errorHandler).toHaveBeenCalledTimes(isThrowing ? 1 : 0);
    });

    it('puts back what was found on a read-only control, and on a disabled one', async () => {
        const asked = vi.fn();
        const page = () => (
            <Boxes
                values={['a', 'b']}
                off="a"
                fixed="b"
                modelValue={['a']}
                onUpdate:modelValue={asked}
            />
        );

        const place = await wake(page, [1]);

        expect(asked).not.toHaveBeenCalled();
        expect(ticksIn(place)).toBe('10');
    });

    it('refuses the press of a read-only control', async () => {
        const asked = vi.fn();
        const wrapper = mount(
            () => <Boxes values={['a']} fixed="a" modelValue={['a']} onUpdate:modelValue={asked} />,
            { attachTo: document.body }
        );

        wrapper.get('input').element.click();
        await flushPromises();

        expect(asked).not.toHaveBeenCalled();
        expect(ticksIn(wrapper.element as Element)).toBe('1');
    });
});
