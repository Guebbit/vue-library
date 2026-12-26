/**
 * `UiProgressionGear`: its one element, and when it speaks. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiProgressionGear } from '@guebbit/vue-ui/progression-gear';
import { collectWarnings } from '../../support/unit/warnings';

/** What css-ui draws inside, in every state. */
const INNER = ``;

describe('the drawing', () => {
    it('is hidden and has no style when nothing is set', () => {
        expect(mount(UiProgressionGear).html({ raw: true })).toBe(
            `<div aria-hidden="true" class="progression-gear">${INNER}</div>`
        );
    });

    it('has the same children with every prop set', () => {
        const wrapper = mount(() => (
            <UiProgressionGear
                label="Loading"
                animate="always"
                active
                disabled
                color="primary"
                vars={{ size: '48px' }}
            />
        ));

        expect(wrapper.html({ raw: true })).toContain(`>${INNER}</div>`);
    });

    it('takes what the app writes on the root, beside its own', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiProgressionGear
                id="x"
                class="mine"
                style="top: 50%"
                vars={{ size: '48px' }}
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(wrapper.attributes()).toMatchObject({
            id: 'x',
            class: 'progression-gear mine',
            style: '--progression-gear-size: 48px; top: 50%;'
        });
    });
});

describe('what a screen reader hears', () => {
    it('follows the label', async () => {
        const label = ref<string>();
        const wrapper = mount(() => <UiProgressionGear label={label.value} />);

        for (const name of ['Loading', 'Loading orders']) {
            label.value = name;
            await nextTick();
            expect(wrapper.attributes()).toEqual({
                class: 'progression-gear',
                role: 'progressbar',
                'aria-label': name
            });
        }

        label.value = '  ';
        await nextTick();
        expect(wrapper.attributes()).toEqual({ class: 'progression-gear', 'aria-hidden': 'true' });
    });

    it('follows a native name that comes and goes', async () => {
        const id = ref<string>();
        const wrapper = mount(() => <UiProgressionGear aria-labelledby={id.value} />);

        id.value = 'title';
        await nextTick();
        expect(wrapper.attributes()).toEqual({
            class: 'progression-gear',
            role: 'progressbar',
            'aria-labelledby': 'title'
        });

        id.value = undefined;
        await nextTick();
        expect(wrapper.attributes()).toEqual({ class: 'progression-gear', 'aria-hidden': 'true' });
    });

    it('lets the app’s own role and `aria-hidden` win', () => {
        const wrapper = mount(() => (
            <UiProgressionGear label="Loading" role="img" aria-hidden="false" />
        ));

        expect(wrapper.attributes()).toMatchObject({ role: 'img', 'aria-hidden': 'false' });
    });

    it('does not change with the state, and nothing warns', () => {
        const warnings = collectWarnings();

        for (const wrapper of [
            mount(() => <UiProgressionGear label="Loading, paused" disabled />),
            mount(() => <UiProgressionGear label="Loading, paused" animate="active" />),
            mount(() => <UiProgressionGear label="Loading, paused" active />)
        ])
            expect(wrapper.attributes()).toMatchObject({
                role: 'progressbar',
                'aria-label': 'Loading, paused'
            });

        expect(mount(() => <UiProgressionGear active />).classes()).toEqual([
            'progression-gear',
            'active'
        ]);
        expect(warnings).toEqual([]);
    });
});
