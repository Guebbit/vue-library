/**
 * `UiField`: which ids and states reach the control, when a line is drawn, and what it warns about.
 * That the markup equals css-ui's is `tests/contract/markup.spec.ts`; what the browser's own check
 * and a reset do is `tests/browser/keyboard/field.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import {
    type Component,
    createSSRApp,
    defineAsyncComponent,
    defineComponent,
    h,
    nextTick,
    reactive,
    ref
} from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { UiField } from '@guebbit/vue-ui/field';
import { UiInput } from '@guebbit/vue-ui/input';
import { useFieldControl } from '../../../src/composables/index';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A component that is a group itself, as a radio group will be. */
const Radios = defineComponent({
    setup() {
        const field = useFieldControl('group');
        return () => <div role="radiogroup" {...field.value} />;
    }
});

/** An app's page, compiled as a template. */
const page = (template: string, state: object = {}): Component => ({
    components: { UiField, UiInput, Radios },
    setup: () => state,
    template
});

/** Mounts a page. */
const show = (template: string, state?: object) => mount(page(template, state));

/** The attributes of the native control. */
const control = (wrapper: ReturnType<typeof show>) => wrapper.get('input').attributes();

describe('the wires of one control', () => {
    it('follow hint, counter and error as they come and go', async () => {
        const state = reactive<{ error?: string }>({ error: undefined });
        const wrapper = show(
            '<UiField id="f" label="Email" hint="Help" counter="1 / 9" :error="state.error"><UiInput /></UiField>',
            { state }
        );

        expect(wrapper.get('label').attributes()).toMatchObject({ id: 'f-label', for: 'f' });
        expect(control(wrapper)).toEqual({
            type: 'text',
            id: 'f',
            'aria-describedby': 'f-hint f-counter'
        });
        expect(wrapper.find('[aria-live]').exists()).toBe(false);

        state.error = 'Wrong';
        await nextTick();

        expect(control(wrapper)).toMatchObject({
            'aria-describedby': 'f-hint f-counter f-error',
            'aria-errormessage': 'f-error',
            'aria-invalid': 'true'
        });

        state.error = '';
        await nextTick();

        expect(control(wrapper)).toEqual({
            type: 'text',
            id: 'f',
            'aria-describedby': 'f-hint f-counter'
        });
        expect(wrapper.get('[aria-live="polite"]').text()).toBe('');
    });

    it('name an error that waits for the browser’s check, and never as a description', () => {
        const wrapper = show(
            '<UiField id="f" label="Email" error="Wrong" :invalid="false"><UiInput /></UiField>'
        );

        expect(control(wrapper)).toEqual({ type: 'text', id: 'f', 'aria-errormessage': 'f-error' });
        expect(wrapper.get('#f-error').text()).toBe('Wrong');
    });

    it('say invalid without an error text, and then name no error', () => {
        const wrapper = show(
            '<UiField id="f" label="Email" hint="Help" invalid><UiInput /></UiField>'
        );

        expect(control(wrapper)).toEqual({
            type: 'text',
            id: 'f',
            'aria-describedby': 'f-hint',
            'aria-invalid': 'true'
        });
        expect(wrapper.find('[aria-live]').exists()).toBe(false);
    });

    it('make the control required, and let its own attributes win', () => {
        const wrapper = show(
            '<UiField id="f" label="Email" hint="Help" required><UiInput aria-describedby="mine" :required="false" /></UiField>'
        );

        expect(wrapper.classes()).toContain('field-required');
        expect(control(wrapper)).toEqual({ type: 'text', id: 'f', 'aria-describedby': 'mine' });
    });

    it('reach a native control through the slot', () => {
        const wrapper = show(
            '<UiField id="f" label="Email" hint="Help" error="Wrong" required v-slot="{ control }"><input v-bind="control" type="text"></UiField>'
        );

        expect(control(wrapper)).toEqual({
            id: 'f',
            type: 'text',
            'aria-describedby': 'f-hint f-error',
            'aria-errormessage': 'f-error',
            'aria-invalid': 'true',
            required: ''
        });
    });

    it('take the label off what no label can point at', async () => {
        const Page = {
            render: () => (
                <UiField id="f" label="Seat">
                    <Radios />
                </UiField>
            )
        };
        const wrapper = mount(Page);
        await nextTick();

        expect(wrapper.get('label').attributes('for')).toBeUndefined();
        expect(wrapper.get('[role="radiogroup"]').attributes('aria-labelledby')).toBe('f-label');

        const html = await renderToString(createSSRApp(Page));

        expect(html).toContain('for="f"');
    });

    it('put the app’s own attributes on the root', () => {
        const wrapper = show(
            '<UiField label="Email" class="mine" style="flex: 1" data-x="1" color="primary" :vars="{ gap: \'8px\' }"><UiInput /></UiField>'
        );

        expect(wrapper.classes()).toEqual(['field', 'use-primary', 'mine']);
        expect(wrapper.attributes('data-x')).toBe('1');
        expect(wrapper.attributes('style')).toContain('--field-gap: 8px');
        expect(wrapper.attributes('style')).toContain('flex: 1');
    });
});

describe('the lines', () => {
    it.each([
        ['an empty hint', 'hint=""', ''],
        ['an empty counter', 'counter=""', ''],
        ['a slot with only a comment', '', '<template #hint><b v-if="false" /></template>']
    ])('are left out for %s', (_, props, slot) => {
        const wrapper = show(
            `<UiField label="Email" ${props}><template #default><UiInput /></template>${slot}</UiField>`
        );

        expect((wrapper.element as HTMLElement).children).toHaveLength(2);
        expect(control(wrapper)).not.toHaveProperty('aria-describedby');
    });

    it('come and go with their slot, the ids too', async () => {
        const isShown = ref(false);
        const wrapper = show(
            '<UiField id="f" label="Email"><template #default><UiInput /></template><template #hint><b v-if="isShown">Help</b></template></UiField>',
            { isShown }
        );

        isShown.value = true;
        await nextTick();

        expect(wrapper.get('#f-hint').text()).toBe('Help');
        expect(control(wrapper)['aria-describedby']).toBe('f-hint');

        isShown.value = false;
        await nextTick();

        expect(wrapper.find('#f-hint').exists()).toBe(false);
        expect(control(wrapper)).not.toHaveProperty('aria-describedby');
    });

    it('draw an error slot, which alone does not make the field invalid', () => {
        const wrapper = show(
            '<UiField id="f" label="Email"><template #default><UiInput /></template><template #error>Wrong</template></UiField>'
        );

        expect(wrapper.get('#f-error').text()).toBe('Wrong');
        expect(control(wrapper)).toEqual({ type: 'text', id: 'f', 'aria-errormessage': 'f-error' });
    });

    it('show the slot in place of the text', () => {
        const wrapper = show(
            `<UiField label="a" hint="a" error="a" counter="a">
                <template #default><UiInput /></template>
                <template #label>1</template><template #hint>2</template>
                <template #error>3</template><template #counter>4</template>
            </UiField>`
        );

        expect(wrapper.text().replaceAll(/\s/g, '')).toBe('1234');
    });
});

describe('a group', () => {
    /** Two controls, each with a name of its own. */
    const TWO = '<UiInput label="From" /><UiInput label="To" />';

    it('names and describes itself, and gives its controls the state alone', () => {
        const wrapper = show(
            `<UiField label="Dates" hint="Help" error="Wrong" required group>${TWO}</UiField>`
        );
        const legend = wrapper.get('legend');

        expect((wrapper.element as HTMLElement).tagName).toBe('FIELDSET');
        expect(wrapper.attributes('id')).toBeUndefined();
        expect(wrapper.attributes('aria-describedby')?.split(' ')).toEqual([
            wrapper.get('.field-help').attributes('id'),
            wrapper.get('.field-error').attributes('id')
        ]);
        expect(legend.text()).toBe('Dates');
        expect(control(wrapper)).toEqual({
            type: 'text',
            'aria-label': 'From',
            'aria-invalid': 'true',
            required: ''
        });
    });

    it('is a named div when horizontal, because Safari keeps a legend above', () => {
        const wrapper = show(
            `<UiField id="f" label="Dates" group layout="horizontal">${TWO}</UiField>`
        );

        expect((wrapper.element as HTMLElement).tagName).toBe('DIV');
        expect(wrapper.attributes()).toMatchObject({
            id: 'f',
            role: 'group',
            'aria-labelledby': 'f-label'
        });
        expect(wrapper.get('span').attributes('id')).toBe('f-label');
    });

    it('can be switched on later', async () => {
        const isGroup = ref(false);
        const wrapper = show(
            '<UiField id="f" label="Name" hint="Help" :group="isGroup"><UiInput label="From" /></UiField>',
            { isGroup }
        );

        expect(control(wrapper).id).toBe('f');

        isGroup.value = true;
        await nextTick();

        expect(control(wrapper)).toEqual({ type: 'text', 'aria-label': 'From' });
        expect(wrapper.find('fieldset').attributes('aria-describedby')).toBe('f-hint');
    });

    it('holds whole fields, which keep ids of their own', () => {
        const wrapper = show(
            '<UiField id="out" label="Trip" hint="Outer" group><UiField id="in" label="City" hint="Inner"><UiInput /></UiField></UiField>'
        );

        expect(control(wrapper)).toEqual({
            type: 'text',
            id: 'in',
            'aria-describedby': 'in-hint'
        });
    });
});

describe('the warnings', () => {
    it.each([
        ['a control that did not take the id', '<UiField label="a"><input></UiField>', 'v-bind'],
        [
            'two controls that took it',
            '<UiField label="a"><div><UiInput /><UiInput title="b" /></div></UiField>',
            'use `group`'
        ],
        [
            'two elements, one on top of the other',
            '<UiField label="a"><UiInput /><b /></UiField>',
            'use `group`'
        ],
        [
            'an error no control shows',
            '<UiField label="a" error="x" group><input></UiField>',
            'the error stays hidden'
        ],
        [
            'a floating label without a placeholder',
            '<UiField label="a" layout="floating"><UiInput type="email" /></UiField>',
            'needs a `placeholder`'
        ],
        [
            'a floating label on a group',
            '<UiField label="a" layout="floating" group><UiInput label="b" /></UiField>',
            'needs one text control'
        ]
    ])('name %s, once', (_, template, message) => {
        const warnings = collectWarnings();

        show(`<div>${template}${template}</div>`);

        expect(warnings).toEqual([expect.stringMatching(/^UiField: /)]);
        expect(warnings[0]).toContain(message);
    });

    it.each([
        ['a control with an id of its own', '<UiField label="a"><input id="b"></UiField>'],
        [
            'an error shown by the class',
            '<UiField label="a" error="x" group class="field-invalid"><input></UiField>'
        ],
        [
            'a floating label over a space',
            '<UiField label="a" layout="floating"><UiInput placeholder=" " /></UiField>'
        ],
        [
            'a floating label over a date',
            '<UiField label="a" layout="floating"><UiInput type="date" /></UiField>'
        ],
        [
            'a floating label over a select',
            '<UiField label="a" layout="floating" v-slot="{ control }"><select v-bind="control" /></UiField>'
        ],
        ['`required` on the control alone', '<UiField label="a"><UiInput required /></UiField>'],
        ['a group component', '<UiField label="a" error="x"><Radios /></UiField>']
    ])('say nothing about %s', (_, template) => {
        const warnings = collectWarnings();

        show(template);

        expect(warnings).toEqual([]);
    });
});

/** A component that loads when it is told to. */
const loadLater = (component: Component) => {
    let load = (_component: Component): void => {};
    const Late = defineAsyncComponent(
        () =>
            new Promise<Component>((resolve) => {
                load = resolve;
            })
    );
    return {
        Late,
        arrive: async () => {
            load(component);
            await flushPromises();
        }
    };
};

describe('a control that comes later', () => {
    it.each([
        ['a text box', UiInput, 'f'],
        ['a group', Radios, undefined]
    ])('warns about nothing, and the label is right after: %s', async (_, component, target) => {
        const warnings = collectWarnings();
        const { Late, arrive } = loadLater(component);
        const wrapper = mount(() => (
            <UiField id="f" label="Name" error="Wrong">
                {h(Late)}
            </UiField>
        ));
        await flushPromises();

        expect(warnings).toEqual([]);

        await arrive();

        expect(wrapper.get('label').attributes('for')).toBe(target);
        expect(warnings).toEqual([]);
    });

    it('may take the place of a group, without a word', async () => {
        const warnings = collectWarnings();
        const isText = ref(false);
        const wrapper = show(
            '<UiField id="f" label="Name"><UiInput v-if="isText" /><Radios v-else /></UiField>',
            { isText }
        );
        await nextTick();

        expect(wrapper.get('label').attributes('for')).toBeUndefined();

        isText.value = true;
        await flushPromises();

        expect(wrapper.get('label').attributes('for')).toBe('f');
        expect(warnings).toEqual([]);
    });
});

describe('a click on the label', () => {
    it.each([
        ['nothing that can be used', '<Group><input disabled></Group>', undefined],
        ['the first that is not off', '<Group><input disabled><input class="t"></Group>', 't'],
        [
            'the chosen one, not a chosen one that is off',
            '<Group><input><input type="radio" checked disabled><input type="radio" class="t" checked></Group>',
            't'
        ]
    ])('focuses %s', async (_, inside, expected) => {
        const Group = defineComponent({
            setup: (_props, { slots }) => {
                const field = useFieldControl('group');
                return () => h('div', field.value, slots.default?.());
            }
        });
        const wrapper = mount(
            {
                components: { UiField, Group },
                template: `<UiField label="Seat">${inside}</UiField>`
            },
            { attachTo: document.body }
        );
        await nextTick();
        await wrapper.get('label').trigger('click');

        expect(document.activeElement?.className || undefined).toBe(expected);
        wrapper.unmount();
    });

    it('leaves a link in the label alone', async () => {
        const wrapper = mount(
            page(
                '<UiField label="Seat"><template #label><a href="#x">Why?</a></template><Radios tabindex="0" /></UiField>'
            ),
            { attachTo: document.body }
        );
        await nextTick();
        await wrapper.get('a').trigger('click');

        expect(document.activeElement).toBe(document.body);
        wrapper.unmount();
    });
});

describe('on a server', () => {
    it('gives two fields different ids, and hydrates them in silence', async () => {
        const warnings = collectWarnings();
        const { html, place, unmount } = await hydrate({
            render: () => (
                <form>
                    <UiField label="a" hint="h" error="e">
                        <UiInput />
                    </UiField>
                    <UiField label="b">
                        <UiInput />
                    </UiField>
                </form>
            )
        });
        const inputs = [...place.querySelectorAll('input')];
        const ids = inputs.map(({ id }) => id);

        expect(new Set(ids).size).toBe(2);
        expect(html).toContain(`aria-describedby="${ids[0]}-hint ${ids[0]}-error"`);
        expect([...place.querySelectorAll('label')].map(({ htmlFor }) => htmlFor)).toEqual(ids);
        expect(warnings).toEqual([]);
        unmount();
    });
});
