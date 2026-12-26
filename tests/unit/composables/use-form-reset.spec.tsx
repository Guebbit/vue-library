/**
 * The reset rule by itself: which form it answers, what it writes and when, and what it leaves
 * behind. jsdom resets a form like a browser, but not in the same order after a click: that is
 * `tests/browser/keyboard/field.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, type PropType, ref, shallowRef, useModel } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useFormReset } from '../../../src/composables/index';

/** Every value the rule wrote, in order. */
let written: unknown[];

/** A control that holds anything and notes what it is told to write. */
const Control = defineComponent({
    props: {
        modelValue: { type: [String, Array] as PropType<string | string[]>, default: undefined }
    },
    emits: { 'update:modelValue': (_value: string | string[] | undefined) => true },
    setup(props) {
        const element = ref<HTMLInputElement>();
        const model = useModel(props, 'modelValue');
        useFormReset(
            () => element.value,
            model,
            (value) => written.push(value)
        );
        return () => <input ref={element} />;
    }
});

/** Sends a form's reset event, as the browser does before it resets. */
const reset = (form: Element): boolean =>
    form.dispatchEvent(new Event('reset', { bubbles: true, cancelable: true }));

beforeEach(() => {
    written = [];
    vi.useFakeTimers();
});

afterEach(() => {
    vi.useRealTimers();
});

describe('useFormReset', () => {
    it('writes the first value before the browser resets, tells the model, and writes once more', async () => {
        const held = ref('first');
        const wrapper = mount(
            () => (
                <form>
                    <Control v-model={held.value} />
                </form>
            ),
            { attachTo: document.body }
        );
        held.value = 'later';
        await nextTick();

        reset(wrapper.element as Element);

        expect(written).toEqual(['first']);
        expect(held.value).toBe('first');

        await nextTick();
        vi.runAllTimers();

        expect(written).toEqual(['first', 'first']);
    });

    it('sends nothing when nothing changed, lists item by item', () => {
        const onUpdate = vi.fn();
        const wrapper = mount(
            () => (
                <form>
                    <Control modelValue={['a', 'b']} onUpdate:modelValue={onUpdate} />
                </form>
            ),
            { attachTo: document.body }
        );

        reset(wrapper.element as Element);

        expect(written).toEqual([['a', 'b']]);
        expect(onUpdate).not.toHaveBeenCalled();
    });

    it('gives a list back as a new one each time, whatever the app did to it', async () => {
        const first = ['a'];
        const held = shallowRef(first);
        const wrapper = mount(
            () => (
                <form>
                    <Control v-model={held.value} />
                </form>
            ),
            { attachTo: document.body }
        );
        first.push('added in place');
        held.value = ['b'];
        await nextTick();

        reset(wrapper.element as Element);

        expect(held.value).toEqual(['a']);

        held.value.push('spoiled');
        held.value = ['c'];
        await nextTick();
        reset(wrapper.element as Element);

        expect(held.value).toEqual(['a']);
    });

    it('answers its own form alone, also one that comes later or changes', async () => {
        const place = ref('none');
        const wrapper = mount(
            () => (
                <div>
                    <form id="one" />
                    <form id="two" />
                    {h(Control, { form: place.value })}
                </div>
            ),
            { attachTo: document.body }
        );
        const one = wrapper.get('#one').element;
        const two = wrapper.get('#two').element;

        reset(one);

        expect(written).toHaveLength(0);

        place.value = 'one';
        await nextTick();
        reset(one);
        reset(two);

        expect(written).toHaveLength(1);

        place.value = 'two';
        await nextTick();
        reset(one);

        expect(written).toHaveLength(1);

        reset(two);

        expect(written).toHaveLength(2);
    });

    it('works in a shadow root, whose reset no document hears', () => {
        const host = document.createElement('div');
        document.body.append(host);
        const place = document.createElement('div');
        host.attachShadow({ mode: 'open' }).append(place);
        const wrapper = mount(
            () => (
                <form>
                    <Control modelValue="a" />
                </form>
            ),
            { attachTo: place }
        );

        reset(wrapper.element as Element);

        expect(written).toEqual(['a']);
        host.remove();
    });

    it('does nothing when the app prevents the reset, and answers the next one', () => {
        const isPrevented = ref(true);
        const wrapper = mount(
            () => (
                <form
                    onReset={(event: Event) => {
                        if (isPrevented.value) event.preventDefault();
                    }}
                >
                    <Control modelValue="a" />
                </form>
            ),
            { attachTo: document.body }
        );

        reset(wrapper.element as Element);
        vi.runAllTimers();

        expect(written).toEqual([]);

        isPrevented.value = false;
        reset(wrapper.element as Element);

        expect(written).toEqual(['a']);
    });

    it('leaves no timer and no listener behind', () => {
        const form = document.createElement('form');
        document.body.append(form);
        const wrapper = mount(() => <Control modelValue="a" />, { attachTo: form });

        reset(form);
        wrapper.unmount();
        vi.runAllTimers();
        reset(form);

        expect(written).toEqual(['a']);
        expect(vi.getTimerCount()).toBe(0);
        form.remove();
    });
});
