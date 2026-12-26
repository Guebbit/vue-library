/**
 * `UiProgressCircularCss`: the value and the wait on one mounted ring, and its name. That the
 * markup equals css-ui's is `tests/contract/markup.spec.ts`; the number is `progress.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { UiProgressCircularCss } from '@guebbit/vue-ui/progress-circular-css';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** All attributes of a ring that shows `value`. */
const showing = (value: number) => ({
    role: 'progressbar',
    'aria-label': 'Upload',
    'aria-valuenow': String(value),
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    class: 'progress-circular-css',
    style: `--progress-circular-css-value: ${value};`
});

/** All attributes of a ring that turns. */
const TURNING = {
    role: 'progressbar',
    'aria-label': 'Upload',
    class: 'progress-circular-css progress-circular-css-indeterminate'
};

/** The `style` of a ring with these props. */
const styleOf = (props: object): string | undefined =>
    mount(() => <UiProgressCircularCss label="Upload" {...props} />).attributes('style');

describe('the value', () => {
    it('changes the drawing and what is read together, on the same element', async () => {
        const wrapper = mount(UiProgressCircularCss, { props: { value: 40, label: 'Upload' } });
        const { element } = wrapper.get('div');

        expect(wrapper.attributes()).toEqual(showing(40));

        await wrapper.setProps({ value: 70 });

        expect(wrapper.attributes()).toEqual(showing(70));
        expect(wrapper.get('div').element).toBe(element);
    });

    it('goes and comes back without leaving anything', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(UiProgressCircularCss, { props: { value: 40, label: 'Upload' } });
        const { element } = wrapper.get('div');

        await wrapper.setProps({ value: null });
        expect(wrapper.attributes()).toMatchObject(TURNING);
        expect(wrapper.attributes()).not.toHaveProperty('aria-valuenow');
        expect(wrapper.attributes()).not.toHaveProperty('aria-valuemin');
        expect(wrapper.attributes()).not.toHaveProperty('aria-valuemax');
        expect(wrapper.attributes('style') ?? '').toBe('');

        await wrapper.setProps({ value: 80 });
        expect(wrapper.attributes()).toEqual(showing(80));
        expect(warnings).toEqual([]);

        await wrapper.setProps({ value: NaN });
        expect(wrapper.attributes()).not.toHaveProperty('aria-valuenow');
        expect(wrapper.classes()).toContain('progress-circular-css-indeterminate');

        await wrapper.setProps({ value: 0 });
        expect(wrapper.attributes()).toEqual(showing(0));
        expect(wrapper.get('div').element).toBe(element);
        expect(warnings).toEqual([
            'UiProgressCircularCss: `value` is not a number, so no progress is shown. Is it a division by zero?'
        ]);
    });

    it('stands beside `vars`; without both there is no `style`', () => {
        const vars = { size: '7rem' };

        expect(styleOf({})).toBeUndefined();
        expect(styleOf({ vars })).toBe('--progress-circular-css-size: 7rem;');
        expect(styleOf({ vars, value: 5, style: 'margin: 1px' })).toBe(
            '--progress-circular-css-size: 7rem; --progress-circular-css-value: 5; margin: 1px;'
        );
    });
});

it('keeps what the app says about it', () => {
    const wrapper = mount(() => (
        <UiProgressCircularCss
            value={60}
            label="Upload"
            aria-valuetext="3 of 5"
            aria-labelledby="title"
            aria-disabled="true"
        />
    ));

    expect(wrapper.attributes()).toMatchObject({
        'aria-valuetext': '3 of 5',
        'aria-labelledby': 'title',
        'aria-disabled': 'true'
    });
});

it('misses a blank label once, and writes none', () => {
    const warnings = collectWarnings();
    const wrapper = mount(() => <UiProgressCircularCss value={60} label=" " />);
    mount(() => <UiProgressCircularCss label="" />);

    expect(wrapper.attributes()).not.toHaveProperty('aria-label');
    expect(warnings).toEqual([
        'UiProgressCircularCss: `label` is empty: say what is measured, or a screen reader reads a number without a meaning.'
    ]);
});

it.each([
    ['disabled', { disabled: true }, 'disabled'],
    ['active without `animate`', { active: true }, 'active']
])('%s is a class and nothing else', (_name, props, added) => {
    const warnings = collectWarnings();
    const wrapper = mount(() => <UiProgressCircularCss value={60} label="Upload" {...props} />);

    expect(wrapper.attributes()).toEqual({
        ...showing(60),
        class: `progress-circular-css ${added}`
    });
    expect(warnings).toEqual([]);
});

it.each([{ value: 60 }, { value: null }, {}])(
    'is woken up as the server drew it: %o',
    async (props) => {
        const { html, unmount } = await hydrate(() => (
            <UiProgressCircularCss label="Upload" {...props} />
        ));

        expect(html).toContain('role="progressbar"');
        unmount();
    }
);
