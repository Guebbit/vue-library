/** The search for a missing name, on a small component whose root may be a link or a button. */
import { mount } from '@vue/test-utils';
import { defineComponent, h, shallowRef } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { type NameCheckSettings, useNameCheck, useRoot } from '../../../src/composables/index';
import { collectWarnings } from '../../support/unit/warnings';

/** A root with the check. */
const rootWith = (settings?: Omit<NameCheckSettings, 'label'>) =>
    defineComponent({
        name: 'UiTest',
        props: {
            as: { type: String, default: undefined },
            href: { type: String, default: undefined },
            label: { type: String, default: undefined }
        },
        setup(props, { slots }) {
            const element = shallowRef<HTMLElement | null>(null);

            const root = useRoot(props, { name: 'UiTest', tag: 'button' });

            useNameCheck(
                'UiTest',
                element,
                root,
                settings && { ...settings, label: () => props.label }
            );

            return () =>
                h(root.value.tag, { ...root.value.attrs, ref: element }, slots.default?.());
        }
    });

/** The warning, where the component has the prop `label`. */
const NO_NAME =
    'UiTest: a button without words has no name for a screen reader: write words in it, or set `label`.';

describe('a name', () => {
    it.each([
        ['nothing', ''],
        ['blanks', '  \n '],
        ['a bare icon', '<svg><path /></svg>'],
        ['a picture without words', '<img alt="" src="/x.png">'],
        ['a hidden text', '<span aria-hidden="true">x</span>']
    ])('is missed with %s inside', (_, inside) => {
        const warnings = collectWarnings();

        mount(rootWith({}), { slots: { default: inside } });

        expect(warnings).toEqual([NO_NAME]);
    });

    it('is missed when the label is blank', () => {
        const warnings = collectWarnings();

        mount(rootWith({}), { props: { label: ' ' } });

        expect(warnings).toEqual([NO_NAME]);
    });

    it.each([
        ['a text', 'Save'],
        ['the title of an svg', '<svg><title>Save</title></svg>'],
        ['the alt of a picture', '<img alt="Save" src="/x.png">'],
        ['a label inside', '<svg aria-label="Save" />']
    ])('is found in %s', (_, inside) => {
        const warnings = collectWarnings();

        mount(rootWith({}), { slots: { default: inside } });

        expect(warnings).toEqual([]);
    });

    it.each(['aria-label', 'aria-labelledby', 'title'])('is found in %s passed through', (name) => {
        const warnings = collectWarnings();

        mount(rootWith({}), { attrs: { [name]: 'save' } });

        expect(warnings).toEqual([]);
    });

    it('is looked for again after an update', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(rootWith({}), { props: { label: 'Save' } });

        expect(warnings).toEqual([]);

        await wrapper.setProps({ label: undefined });

        expect(warnings).toEqual([NO_NAME]);
    });
});

describe('the advice', () => {
    it.each<[string, Omit<NameCheckSettings, 'label'> | undefined, string]>([
        ['without the prop `label`', undefined, 'write words in it, or set `aria-label`.'],
        ['without a place for words', { isWordless: true }, 'screen reader: set `label`.']
    ])('is another one %s', (_, settings, advice) => {
        const warnings = collectWarnings();

        mount(rootWith(settings), { props: { href: '/x' } });

        expect(warnings).toEqual([
            expect.stringMatching(/^UiTest: a link without words has no name/)
        ]);
        expect(warnings[0]).toContain(advice);
    });
});

describe('a plain element', () => {
    it('needs no name, and cannot carry one', () => {
        const warnings = collectWarnings();

        const wrapper = mount(rootWith({}), { props: { as: 'div' } });

        expect(warnings).toEqual([]);

        mount(rootWith({}), { props: { as: 'div', label: 'Save' } });

        expect(wrapper.attributes()).toEqual({});
        expect(warnings).toEqual([
            'UiTest: `label` is written on a link or a button only: a plain element cannot carry a name.'
        ]);
    });
});

it('is not looked for in production', () => {
    const warnings = collectWarnings();
    vi.stubEnv('NODE_ENV', 'production');

    mount(rootWith({}));

    expect(warnings).toEqual([]);
});
