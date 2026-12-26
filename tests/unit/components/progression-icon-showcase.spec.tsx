/**
 * `UiProgressionIconShowcase`: its three items, drawn by itself or by the slot. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it } from 'vitest';
import {
    type ShowcaseItem,
    UiProgressionIconShowcase
} from '@guebbit/vue-ui/progression-icon-showcase';
import { asStub } from '../../support/stub';
import { expectWarning } from '../../support/unit/expect-warning';
import { collectWarnings } from '../../support/unit/warnings';

type Three = readonly [ShowcaseItem, ShowcaseItem, ShowcaseItem];

const picture = { src: '/a.svg', alt: '', width: 50 };

const WARNING =
    'UiProgressionIconShowcase: needs exactly three items: give three entries in `items`, and draw one element for each in the slot `item`.';

/** An app's page, compiled as a template, with this in the slot. */
const page = (
    slot: string,
    setup: () => object = () => ({}),
    items = `:items="['a', 'b', 'c']"`
): Component => ({
    components: { UiProgressionIconShowcase },
    setup,
    template: `<UiProgressionIconShowcase ${items}><template #item="{ item, index }">${slot}</template></UiProgressionIconShowcase>`
});

/** What stands in its root, without Vue's comments. */
const innerOf = (component: Component): string =>
    mount(component)
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '')
        .replace(/^<div [^>]*>(.*)<\/div>$/s, '$1');

describe('without the slot', () => {
    it('draws a text in a box and a picture with all its keys', () => {
        const warnings = collectWarnings();

        expect(innerOf(() => <UiProgressionIconShowcase items={['A', picture, 'B']} />)).toBe(
            '<div>A</div><img src="/a.svg" alt="" width="50"><div>B</div>'
        );
        expect(warnings).toEqual([]);
    });

    it('follows a new list', async () => {
        const items = ref<Three>(['A', 'B', 'C']);
        const wrapper = mount(() => <UiProgressionIconShowcase items={items.value} />);

        items.value = ['A', 'X', picture];
        await nextTick();

        expect(wrapper.html({ raw: true })).toContain(
            '><div>A</div><div>X</div><img src="/a.svg" alt="" width="50"></div>'
        );
    });

    it.each([[['A', 'B']], [['A', 'B', 'C', 'D']]])('warns once about %o', (items) => {
        const warnings = collectWarnings();

        mount(() => <UiProgressionIconShowcase items={asStub<Three>(items)} />);
        mount(() => <UiProgressionIconShowcase items={asStub<Three>(items)} />);

        expect(warnings).toEqual([WARNING]);
    });
});

describe('forgotten items', () => {
    it('does not throw', () => {
        const warnings = collectWarnings();
        expectWarning('Missing required prop: "items"');

        expect(innerOf(page('', () => ({}), ''))).toBe('');
        expect(warnings).toEqual([WARNING]);
    });
});

describe('the slot `item`', () => {
    it('gets each entry once, in order', () => {
        const warnings = collectWarnings();

        expect(innerOf(page('<svg :id="item + index" />'))).toBe(
            '<svg id="a0"></svg><svg id="b1"></svg><svg id="c2"></svg>'
        );
        expect(warnings).toEqual([]);
    });

    it.each([`<svg v-if="item === 'b'" />`, `<!-- one --> <svg v-if="item === 'b'" />`])(
        'leaves an entry it draws nothing for to the default: %s',
        (slot) => {
            const warnings = collectWarnings();

            expect(innerOf(page(slot)).replaceAll(' ', '')).toBe(
                '<div>a</div><svg></svg><div>c</div>'
            );
            expect(warnings).toEqual([]);
        }
    );

    it('warns once about two elements for one entry', () => {
        const warnings = collectWarnings();

        mount(page(`<i /><b v-if="item === 'b'" />`));
        mount(page(`<i /><b v-if="item === 'b'" />`));

        expect(warnings).toEqual([WARNING]);
    });

    it('warns when a second element comes later', async () => {
        const warnings = collectWarnings();
        const hasMore = ref(false);
        mount(page('<i /><b v-if="hasMore" />', () => ({ hasMore })));
        expect(warnings).toEqual([]);

        hasMore.value = true;
        await nextTick();

        expect(warnings).toEqual([WARNING]);
    });
});

describe('the root', () => {
    it('speaks with a label, whatever its state', async () => {
        const label = ref('Loading, paused');
        const wrapper = mount(() => (
            <UiProgressionIconShowcase items={['A', 'B', 'C']} label={label.value} disabled />
        ));
        expect(wrapper.attributes()).toEqual({
            class: 'progression-icon-showcase disabled',
            role: 'progressbar',
            'aria-label': 'Loading, paused'
        });

        label.value = '';
        await nextTick();

        expect(wrapper.attributes()).toEqual({
            class: 'progression-icon-showcase disabled',
            'aria-hidden': 'true'
        });
    });

    it('keeps the app’s style beside the variables', () => {
        expect(
            mount(() => (
                <UiProgressionIconShowcase
                    items={['A', 'B', 'C']}
                    vars={{ size: '2em' }}
                    style="flex: none"
                />
            )).attributes('style')
        ).toBe('--progression-icon-showcase-size: 2em; flex: 0 0 auto;');
    });
});
