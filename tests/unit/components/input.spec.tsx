/**
 * `UiInput` and `UiInputTextarea`: where each attribute goes, what `v-model` sends, and what a form
 * reset does. That the markup equals css-ui's is `tests/contract/markup.spec.ts`; keys and focus
 * are `tests/browser/keyboard/input.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import {
    type Component,
    computed,
    createSSRApp,
    defineComponent,
    nextTick,
    provide,
    reactive,
    ref,
    version
} from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import { UiInput, UiInputTextarea } from '@guebbit/vue-ui/input';
import { fieldKey } from '../../../src/internal/index';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** What a Field gives, without the Field: that one has a spec of its own. */
const Provider = defineComponent({
    setup(_, { slots }) {
        provide(fieldKey, {
            controlId: computed(() => 'f'),
            labelId: computed(() => 'f-label'),
            describedBy: computed(() => 'f-hint'),
            errorId: computed(() => undefined),
            invalid: computed(() => false),
            required: computed(() => true),
            enter: () => {}
        });
        return () => slots.default?.();
    }
});

/** An app's page, compiled as a template. */
const page = (template: string, state: object = {}): Component => ({
    components: { UiInput, UiInputTextarea, Provider },
    setup: () => state,
    template
});

/** Mounts a page in the document: a label finds its control only there. */
const show = (template: string, state?: object) =>
    mount(page(template, state), { attachTo: document.body });

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    show(template)
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** The native control. */
const nativeOf = (wrapper: Pick<ReturnType<typeof show>, 'get'>) =>
    wrapper.get<HTMLInputElement>('input, textarea');

describe('the box and the control', () => {
    it('are css-ui’s two elements and nothing else when nothing is set', () => {
        collectWarnings();

        expect(htmlOf('<UiInput />')).toBe('<div class="input"><input type="text"></div>');
        expect(htmlOf('<UiInputTextarea />')).toBe(
            '<div class="input"><textarea></textarea></div>'
        );
    });

    it.each(['UiInput', 'UiInputTextarea'])('share the attributes of %s', async (name) => {
        const onFocus = vi.fn();
        const wrapper = show(
            `<${name} class="mine" style="width: 20em" id="i" name="n" data-x="1" label="Name" :vars="{ padding: '4px' }" color="primary" @focus="onFocus" />`,
            { onFocus }
        );
        const native = nativeOf(wrapper);
        await native.trigger('focus');

        expect(wrapper.classes()).toEqual(['input', 'use-primary', 'mine']);
        expect(wrapper.attributes('style')).toBe('--input-padding: 4px; width: 20em;');
        expect(wrapper.attributes('id')).toBeUndefined();
        expect(native.attributes()).toMatchObject({
            id: 'i',
            name: 'n',
            'data-x': '1',
            'aria-label': 'Name'
        });
        expect(onFocus).toHaveBeenCalledOnce();
    });

    it.each([
        ['status="error"', ['input', 'input-error'], {}, { 'aria-invalid': 'true' }],
        ['status="success"', ['input', 'input-success'], {}, {}],
        [
            'status="error" aria-invalid="false"',
            ['input', 'input-error'],
            {},
            { 'aria-invalid': 'false' }
        ],
        ['disabled', ['input', 'disabled'], {}, { disabled: '' }],
        ['readonly', ['input'], {}, { readonly: '' }],
        ['loading', ['input', 'loading'], { 'aria-busy': 'true' }, {}],
        [':html-size="8"', ['input'], {}, { size: '8' }]
    ])('take %s apart', (props, classes, onBox, onControl) => {
        const wrapper = show(`<UiInput title="t" ${props} />`);

        expect(wrapper.attributes()).toEqual({ class: classes.join(' '), ...onBox });
        expect(nativeOf(wrapper).attributes()).toEqual({ type: 'text', title: 't', ...onControl });
    });

    it('take what a Field gives, and their own attribute wins', () => {
        const wrapper = show(
            '<Provider><UiInput /><UiInputTextarea :required="false" aria-describedby="mine" /></Provider>'
        );

        expect(wrapper.get('input').attributes()).toEqual({
            type: 'text',
            id: 'f',
            'aria-describedby': 'f-hint',
            required: ''
        });
        expect(wrapper.get('textarea').attributes()).toEqual({
            id: 'f',
            'aria-describedby': 'mine'
        });
    });
});

describe('what stands beside the control', () => {
    it('is drawn in order, each with css-ui’s class', () => {
        expect(
            htmlOf(`<UiInput title="t" prefix="€" suffix="text">
                <template #icon><svg /></template>
                <template #start><button type="button">-</button></template>
                <template #suffix><b>kg</b></template>
                <template #end><button type="button" class="input-button">+</button><span>x</span></template>
            </UiInput>`)
        ).toBe(
            '<div class="input"><svg class="input-icon"></svg>' +
                '<button type="button" class="input-button">-</button>' +
                '<span class="input-prefix" aria-hidden="true">€</span>' +
                '<input type="text" title="t">' +
                '<span class="input-suffix" aria-hidden="true"><b>kg</b></span>' +
                '<button type="button" class="input-button">+</button><span>x</span></div>'
        );
    });

    it.each([
        ['an empty text', 'prefix=""', ''],
        ['a comment', '', '<template #prefix><b v-if="false" /></template>'],
        ['blanks', '', '<template #prefix>{{ "  " }}</template>']
    ])('is left out for %s', (_, props, slot) => {
        expect(show(`<UiInput title="t" ${props}>${slot}</UiInput>`).find('span').exists()).toBe(
            false
        );
    });

    it('comes and goes around the same control', async () => {
        const isShown = ref(false);
        const wrapper = show(
            `<UiInput title="t" :suffix="isShown ? 'kg' : undefined"><template #icon><svg v-if="isShown" /></template></UiInput>`,
            { isShown }
        );
        const { element } = nativeOf(wrapper);

        isShown.value = true;
        await nextTick();

        expect(wrapper.find('svg').exists()).toBe(true);
        expect(nativeOf(wrapper).element).toBe(element);
    });
});

describe('the value', () => {
    it('is text, or a number that is null when empty', async () => {
        const state = reactive<{ text: string; count: number | null; note: string }>({
            text: 'a',
            count: 5,
            note: 'n'
        });
        const wrapper = show(
            '<div><UiInput v-model="state.text" label="a" /><UiInput v-model="state.count" type="number" label="b" /><UiInputTextarea v-model="state.note" label="c" /></div>',
            { state }
        );
        const [text, count] = wrapper.findAll('input');
        await text.setValue('5');
        await wrapper.get('textarea').setValue('two\nlines');
        await count.setValue('0');

        expect(state).toEqual({ text: '5', count: 0, note: 'two\nlines' });

        await count.setValue('');

        expect(state.count).toBeNull();

        state.text = 'by the app';
        state.count = 7;
        await nextTick();

        expect(text.element.value).toBe('by the app');
        expect(count.element.value).toBe('7');
    });

    it('is kept by the box itself without `v-model`', async () => {
        const wrapper = show('<UiInput label="a" model-value="first" :readonly="flag" />', {
            flag: false
        });
        await nativeOf(wrapper).setValue('typed');

        expect(nativeOf(wrapper).element.value).toBe('typed');
    });

    it('leaves the typed text where the app refuses it', async () => {
        const onUpdate = vi.fn();
        const wrapper = mount(() => (
            <UiInput label="a" modelValue="mine" onUpdate:modelValue={onUpdate} />
        ));
        await nativeOf(wrapper).setValue('typed');

        expect(onUpdate).toHaveBeenCalledExactlyOnceWith('typed');
        expect(nativeOf(wrapper).element.value).toBe('typed');
    });

    it('waits with `.lazy`, and loses its spaces with `.trim`', async () => {
        const state = reactive({ lazy: '', trimmed: '' });
        const wrapper = show(
            '<div><UiInput v-model.lazy="state.lazy" label="a" /><UiInputTextarea v-model.trim="state.trimmed" label="b" /></div>',
            { state }
        );
        const input = wrapper.get('input');
        input.element.value = 'typed';
        await input.trigger('input');

        expect(state.lazy).toBe('');

        await input.trigger('change');
        await wrapper.get('textarea').setValue('  text ');

        expect(state).toEqual({ lazy: 'typed', trimmed: 'text' });
    });

    it('is not sent while a text is being composed', async () => {
        const text = ref('');
        const wrapper = show('<UiInput v-model="text" label="a" />', { text });
        const native = nativeOf(wrapper);

        await native.trigger('compositionstart');
        native.element.value = 'に';
        await native.trigger('input');

        expect(text.value).toBe('');

        native.element.value = '日';
        await native.trigger('compositionend');

        expect(text.value).toBe('日');
    });

    it('changes its type with the control, which stays the same one between texts', async () => {
        const type = ref('text');
        const onUpdate = vi.fn();
        const wrapper = show('<UiInput :type="type" label="a" @update:model-value="onUpdate" />', {
            type,
            onUpdate
        });
        const { element } = nativeOf(wrapper);
        for (const next of ['number', 'text']) {
            type.value = next;
            await nextTick();
            await nativeOf(wrapper).setValue('5');
        }

        expect(onUpdate.mock.calls).toEqual([[5], ['5']]);

        const text = nativeOf(wrapper).element;
        type.value = 'password';
        await nextTick();

        expect(nativeOf(wrapper).element).toBe(text);
        expect(text).not.toBe(element);
    });

    it('is not taken from a native `value`', () => {
        const warnings = collectWarnings();
        const wrapper = show(
            '<div><UiInput label="a" value="x" /><UiInput label="a" value="y" /></div>'
        );

        expect(wrapper.get('input').element.value).toBe('');
        expect(warnings).toEqual([expect.stringContaining('UiInput: `value` is not written')]);
    });
});

describe('the name', () => {
    it.each(['UiInput', 'UiInputTextarea'])('is asked for once by %s', (name) => {
        const warnings = collectWarnings();
        show(`<div><${name} /><${name} label="  " /></div>`);

        expect(warnings).toEqual([expect.stringContaining(`${name}: it has no name`)]);
    });

    it.each([
        '<UiInput label="a" />',
        '<UiInput title="a" />',
        '<UiInput placeholder="a" />',
        '<UiInput aria-labelledby="a" />',
        '<label>a <UiInput /></label>',
        '<div><label for="named">a</label><UiInput id="named" /></div>'
    ])('is found in %s', (template) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual([]);
    });
});

describe('a form', () => {
    it('gives the first values back on reset, one event each', async () => {
        const state = reactive<{ text: string; count: number | null; note: string }>({
            text: 'a',
            count: null,
            note: 'n'
        });
        const wrapper = show(
            '<form><UiInput v-model="state.text" label="a" name="text" /><UiInput v-model="state.count" type="number" label="b" name="count" /><UiInputTextarea v-model="state.note" label="c" name="note" /></form>',
            { state }
        );
        const form = wrapper.element as HTMLFormElement;
        await wrapper.get('input[type="text"]').setValue('b');
        await wrapper.get('input[type="number"]').setValue('3');
        await wrapper.get('textarea').setValue('m');

        form.reset();

        expect(Object.fromEntries(new FormData(form))).toEqual({ text: 'a', count: '', note: 'n' });
        expect(state).toEqual({ text: 'a', count: null, note: 'n' });
        expect(
            wrapper
                .findAllComponents(UiInput as Component)
                .map((input) => input.emitted('update:modelValue'))
        ).toEqual([
            [['b'], ['a']],
            [[3], [null]]
        ]);
    });
});

describe('on a server', () => {
    /** A text, an empty number and a textarea. */
    const Page = {
        render: () => (
            <div>
                <UiInput label="a" modelValue="x" />
                <UiInput label="b" type="number" modelValue={null} />
                <UiInputTextarea label="c" modelValue="<n>" />
            </div>
        )
    };

    it('writes the value into the html, and hydrates in silence', async () => {
        const { html, place, unmount } = await hydrate(Page);

        expect(html).toContain('aria-label="a" value="x"');
        expect(html).toContain('<input type="number" aria-label="b">');
        expect(html).toContain('>&lt;n&gt;</textarea>');
        expect(place.querySelector('textarea')?.value).toBe('<n>');
        unmount();
    });

    it('is the same html as a browser draws', async () => {
        const drawn = document.createElement('div');
        drawn.innerHTML = await renderToString(createSSRApp(Page));
        const inBrowser = mount(Page).element as Element;

        for (const [index, native] of [...drawn.querySelectorAll('input, textarea')].entries())
            expect(inBrowser.querySelectorAll('input, textarea')[index].isEqualNode(native)).toBe(
                true
            );
    });

    // Vue's own work since 3.5.41; before it, hydration writes the server's text over the typed one.
    const [major, minor, patch] = version.split('.').map(Number);

    it.skipIf(major === 3 && minor === 5 && patch < 41)(
        'keeps the text typed before the page wakes up',
        async () => {
            const root = page('<UiInput v-model="text" label="a" />', { text: ref('sent') });
            const place = document.createElement('div');
            place.innerHTML = await renderToString(createSSRApp(root));
            document.body.append(place);
            place.querySelector('input')!.value = 'typed early';
            const app = createSSRApp(root);
            app.mount(place);
            await flushPromises();

            expect(place.querySelector('input')?.value).toBe('typed early');
            app.unmount();
            place.remove();
        }
    );
});
