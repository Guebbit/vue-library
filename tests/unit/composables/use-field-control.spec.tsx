/**
 * What a control takes from its Field. The real Field comes with its own module; a small
 * provider stands in for it here.
 */
import { mount } from '@vue/test-utils';
import { computed, createSSRApp, defineComponent, h, nextTick, type PropType, provide } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { useFieldControl, useUiId } from '../../../src/composables/index';
import {
    type FieldContext,
    fieldControlAttrs,
    type FieldControlAttrs,
    fieldKey,
    partId,
    splitAttrs
} from '../../../src/internal/index';
import { collectWarnings } from '../../support/unit/warnings';

/** The kinds of control. */
type Kind = 'single' | 'box' | 'group';

/** A Field with a hint and an error, for one control or for a group. */
const Field = defineComponent({
    name: 'UiField',
    props: {
        id: { type: String, default: undefined },
        error: { type: String, default: undefined },
        required: { type: Boolean, default: false },
        group: { type: Boolean, default: false }
    },
    setup(props, { slots }) {
        const id = useUiId(() => props.id);

        /** A part's id, which a group keeps on its own root. */
        const ofPart = (part: string) =>
            computed(() => (props.group ? undefined : partId(id.value, part)));

        const errorId = computed(() =>
            props.error && !props.group ? partId(id.value, 'error') : undefined
        );

        provide(fieldKey, {
            controlId: computed(() => (props.group ? undefined : id.value)),
            labelId: ofPart('label'),
            describedBy: ofPart('hint'),
            errorId,
            invalid: computed(() => Boolean(props.error)),
            required: computed(() => props.required),
            enter: () => {}
        });

        return () => (
            <div>
                <label for={id.value}>Name</label>
                {slots.default?.()}
            </div>
        );
    }
});

/** A native input, wired as every form component will be. */
const Control = defineComponent({
    name: 'UiInput',
    inheritAttrs: false,
    props: {
        kind: { type: String as PropType<Kind>, default: 'single' },
        label: { type: String, default: undefined }
    },
    setup(props, { attrs }) {
        const field = useFieldControl(props.kind, () => props.label);

        return () => <input {...field.value} {...splitAttrs(attrs).control} />;
    }
});

/** The attributes of the control of a kind in a Field. */
const attributesOf = (field: object, kind: Kind, label?: string) =>
    mount(() => (
        <Field id="f" {...field}>
            <Control kind={kind} label={label} />
        </Field>
    ))
        .get('input')
        .attributes();

/** A page with one Field and one control, which chose no ids. */
const Form = {
    render: () => (
        <Field error="No">
            <Control />
        </Field>
    )
};

/** Everything a Field can say. */
const FULL = { error: 'No', required: true };

/** What all controls of a Field for one control get. */
const SHARED = {
    id: 'f',
    'aria-describedby': 'f-hint',
    'aria-errormessage': 'f-error',
    'aria-invalid': 'true'
};

describe('useFieldControl', () => {
    it.each<Kind>(['single', 'box', 'group'])('gives a %s outside a Field nothing', (kind) => {
        expect(mount(Control, { props: { kind } }).attributes()).toEqual({});
    });

    it.each<[Kind, object]>([
        ['single', { ...SHARED, required: '' }],
        ['box', { ...SHARED, required: '' }],
        ['group', { ...SHARED, 'aria-labelledby': 'f-label' }]
    ])('gives a %s in a Field for one control its wires', (kind, attributes) => {
        expect(attributesOf(FULL, kind)).toEqual(attributes);
    });

    it.each<[Kind, object]>([
        ['single', { 'aria-invalid': 'true', required: '' }],
        ['box', { 'aria-invalid': 'true' }],
        ['group', { 'aria-invalid': 'true' }]
    ])('gives a %s in a Field with `group` no id, label or description', (kind, attributes) => {
        expect(attributesOf({ ...FULL, group: true }, kind)).toEqual(attributes);
    });

    it('leaves out what has no value', () => {
        expect(attributesOf({}, 'single')).toEqual({ id: 'f', 'aria-describedby': 'f-hint' });
    });

    it('keeps its wires when an app passes on attributes it did not get', async () => {
        const unset = { id: undefined, 'aria-describedby': undefined, required: undefined };
        const Page = {
            render: () => (
                <Field id="f" required>
                    {h(Control, unset)}
                </Field>
            )
        };
        const wires = { id: 'f', 'aria-describedby': 'f-hint', required: '' };

        expect(mount(Page).get('input').attributes()).toEqual(wires);

        const host = document.createElement('div');
        host.innerHTML = await renderToString(createSSRApp(Page));

        const sent = host.querySelector('input')!;

        expect(sent.id).toBe('f');
        expect(sent.getAttribute('aria-describedby')).toBe('f-hint');
        expect(sent.required).toBe(true);
    });

    it("does not name a group by the Field's label when it has its own", () => {
        expect(attributesOf({}, 'group', 'Own')).not.toHaveProperty('aria-labelledby');
    });

    it('follows the Field', async () => {
        const wrapper = mount(Field, {
            props: { id: 'f' },
            slots: { default: () => <Control /> }
        });

        await wrapper.setProps({ id: 'g', error: 'No' });

        expect(wrapper.get('input').attributes()).toMatchObject({
            id: 'g',
            'aria-errormessage': 'g-error',
            'aria-invalid': 'true'
        });
    });

    it('lets the control keep its own id, and says that the label misses it', () => {
        const warnings = collectWarnings();
        const wrapper = mount(() => <Field id="f">{h(Control, { id: 'own' })}</Field>);

        expect(wrapper.get('input').attributes('id')).toBe('own');
        expect(warnings).toEqual([expect.stringContaining('UiInput: its own `id` differs')]);
    });

    it.each([
        ['the same id', {}, 'f'],
        ['any id in a group', { group: true }, 'own']
    ])('says nothing about %s', (_, field, id) => {
        const warnings = collectWarnings();

        mount(() => (
            <Field id="f" {...field}>
                {h(Control, { id })}
            </Field>
        ));

        expect(warnings).toEqual([]);
    });

    it('wires the same ids on the server and after hydration', async () => {
        const host = document.createElement('div');
        host.innerHTML = await renderToString(createSSRApp(Form));
        const input = host.querySelector('input')!;
        const sent = input.outerHTML;

        // A mismatch would be a Vue warning, which fails the test.
        const app = createSSRApp(Form);
        app.mount(host);
        await nextTick();

        expect(input.id).not.toBe('');
        expect(host.querySelector('label')?.htmlFor).toBe(input.id);
        expect(input.getAttribute('aria-errormessage')).toBe(`${input.id}-error`);
        expect(host.querySelector('input')).toBe(input);
        expect(input.outerHTML).toBe(sent);
        app.unmount();
    });
});

describe('fieldControlAttrs', () => {
    it('gives a Field the same attributes for its own slot, without `inject`', () => {
        const context: FieldContext = {
            controlId: computed(() => 'f'),
            labelId: computed(() => 'f-label'),
            describedBy: computed(() => 'f-hint f-counter'),
            errorId: computed(() => undefined),
            invalid: computed(() => false),
            required: computed(() => true),
            enter: () => {}
        };

        expect(fieldControlAttrs(context, 'single')).toStrictEqual<FieldControlAttrs>({
            id: 'f',
            'aria-describedby': 'f-hint f-counter',
            required: true
        });
        expect(fieldControlAttrs(context, 'group', 'Own')).toStrictEqual<FieldControlAttrs>({
            id: 'f',
            'aria-describedby': 'f-hint f-counter'
        });
    });
});
