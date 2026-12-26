/**
 * css-ui's class on what an app puts in a slot, and whether there is anything in it. The slots are
 * written as templates, compiled as an app's are: `v-if` and `v-for` make nodes a render function
 * does not.
 */
import { mount } from '@vue/test-utils';
import {
    type Component,
    createSSRApp,
    defineComponent,
    Fragment,
    h,
    nextTick,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { UiFixture } from '../../../src/internal/fixture/UiFixture';
import { hasContent, slotClass } from '../../../src/internal/index';
import { expectWarning } from '../../support/unit/expect-warning';

/** An icon component with one root and a class of its own. */
const Icon = { name: 'Icon', template: '<svg class="mine" />' };

/** One with two roots, which can take no class. */
const Pair = { name: 'Pair', template: '<svg /><svg />' };

/** One that draws nothing. */
const Nothing = { name: 'Nothing', render: () => null };

/** An app's page, with the fixture and the icons at hand. */
const page = (template: string, data: object = {}): Component => ({
    components: { UiFixture, Icon, Pair },
    data: () => ({ ...data }),
    template
});

/** The fixture with this in its `icon` slot. */
const withIcon = (icon: string): string =>
    `<UiFixture><template #icon>${icon}</template></UiFixture>`;

/** What the icon slot became on the page, without Vue's comments. */
const iconHtml = (icon: string): string =>
    (mount(page(withIcon(icon))).element as Element).outerHTML
        .replaceAll(/<!--.*?-->/g, '')
        .replace(/^<button type="button" class="button">(.*)<\/button>$/, '$1');

describe('slotClass', () => {
    it.each([
        ['an svg', '<svg />', '<svg class="button-icon"></svg>'],
        ['a class of its own', '<svg class="a b" />', '<svg class="a b button-icon"></svg>'],
        [
            'the class already there',
            '<svg class="a button-icon" />',
            '<svg class="a button-icon"></svg>'
        ],
        ['a component', '<Icon />', '<svg class="mine button-icon"></svg>'],
        ['`v-if`', '<svg v-if="true" />', '<svg class="button-icon"></svg>'],
        [
            '`v-for` beside a comment',
            '<!-- two --><svg v-for="n in 2" :key="n" />',
            '<svg class="button-icon"></svg><svg class="button-icon"></svg>'
        ],
        [
            '`v-if` on a template',
            '<template v-if="true"><svg /><i /></template>',
            '<svg class="button-icon"></svg><i class="button-icon"></i>'
        ],
        ['text', '★', '★']
    ])('reaches %s', (_, icon, html) => {
        expect(iconHtml(icon)).toBe(html);
    });

    it('leaves what is inside an element alone', () => {
        expect(iconHtml('<svg><path /></svg>')).toBe(
            '<svg class="button-icon"><path></path></svg>'
        );
    });

    it("cannot help a component with two roots: Vue's own warning says so", () => {
        expectWarning('Extraneous non-props attributes (class)');

        expect(iconHtml('<Pair />')).toBe('<svg></svg><svg></svg>');
    });

    it('survives updates of the content, its class and its `v-if`', async () => {
        const wrapper = mount(
            page(withIcon('<svg v-if="on" :class="look" :data-c="look" />'), {
                on: true,
                look: 'a'
            })
        );
        const icon = () => wrapper.find('svg');

        expect(icon().classes()).toEqual(['a', 'button-icon']);

        await wrapper.setData({ look: 'b' });

        expect(icon().classes()).toEqual(['b', 'button-icon']);
        expect(icon().attributes('data-c')).toBe('b');

        await wrapper.setData({ on: false });

        expect(icon().exists()).toBe(false);

        await wrapper.setData({ on: true });

        expect(icon().classes()).toEqual(['b', 'button-icon']);
    });

    it('follows a list that grows, shrinks and turns around', async () => {
        const wrapper = mount(
            page(withIcon('<svg v-for="n in list" :key="n" :data-n="n" />'), { list: [1, 2] })
        );
        const drawn = () =>
            wrapper.findAll('svg').map((icon) => [icon.attributes('data-n'), icon.classes()]);

        await wrapper.setData({ list: [3, 2, 1] });

        expect(drawn()).toEqual([
            ['3', ['button-icon']],
            ['2', ['button-icon']],
            ['1', ['button-icon']]
        ]);

        await wrapper.setData({ list: [2] });

        expect(drawn()).toEqual([['2', ['button-icon']]]);
    });

    it('is in the server html, and hydrates without a mismatch', async () => {
        const app = page(withIcon('<Icon v-if="on" /><svg v-for="n in 2" :key="n" />'), {
            on: true
        });
        const host = document.createElement('div');
        host.innerHTML = await renderToString(createSSRApp(app));
        const icons = [...host.querySelectorAll('svg')];

        const hydrated = createSSRApp(app);
        hydrated.mount(host);
        await nextTick();

        expect(icons.map((icon) => icon.getAttribute('class'))).toEqual([
            'mine button-icon',
            'button-icon',
            'button-icon'
        ]);
        expect([...host.querySelectorAll('svg')]).toEqual(icons);
        hydrated.unmount();
    });

    it('may choose per element, and give one none', () => {
        const wrapper = mount(() => (
            <p>
                {slotClass([<img src="/a.png" alt="" />, <svg />, <i />], ({ type }) =>
                    type === 'img' ? 'picture' : type === 'svg' ? 'icon large' : undefined
                )}
            </p>
        ));

        expect(wrapper.get('img').classes()).toEqual(['picture']);
        expect(wrapper.get('svg').classes()).toEqual(['icon', 'large']);
        expect(wrapper.get('i').attributes()).toEqual({});
    });

    it("never changes the app's own nodes", () => {
        const icon = <svg />;
        const list = h(Fragment, [icon]);

        slotClass([icon, list], 'icon');

        expect(icon.props?.class).toBeUndefined();
        expect(list.children).toEqual([icon]);
    });

    it('gives back what is no element', () => {
        expect(
            [undefined, null, false, 'text', 5].map((value) => slotClass(value, 'icon'))
        ).toEqual([undefined, null, false, 'text', 5]);
    });
});

describe('hasContent', () => {
    /** Tells what the component saw in its slot. */
    const Probe = defineComponent({
        name: 'UiProbe',
        slots: Object as SlotsType<{ default?: () => VNodeChild }>,
        setup:
            (_, { slots }) =>
            () => <p>{String(hasContent(slots.default?.()))}</p>
    });

    /** Whether this template, put in a slot, counts as content. */
    const sees = (content: string): string =>
        mount({
            components: { UiProbe: Probe, Nothing },
            template: `<UiProbe>${content}</UiProbe>`
        }).text();

    it.each([
        ['no slot', ''],
        ['a comment', '<!-- later -->'],
        ['blank text', '<template #default>{{ "  " }}</template>'],
        ['a `v-if` that is false', '<i v-if="false" />'],
        ['a `v-for` without a row', '<i v-for="n in 0" :key="n" />'],
        ['a `v-for` of nothing', '<template v-for="n in 2" :key="n"><i v-if="false" /></template>'],
        ['a template whose `v-if` is false', '<template v-if="false"><i /></template>']
    ])('is false for %s', (_, content) => {
        expect(sees(content)).toBe('false');
    });

    it.each([
        ['text', 'Text'],
        ['the number 0', '{{ 0 }}'],
        ['an element', '<i />'],
        ['a component that draws nothing', '<Nothing />'],
        ['a `v-if` that is true', '<i v-if="true" />'],
        ['a `v-for` with a row', '<i v-for="n in 1" :key="n" />'],
        ['a template whose `v-if` is true', '<template v-if="true"><i /></template>'],
        ['a comment beside text', '<!-- a -->Text']
    ])('is true for %s', (_, content) => {
        expect(sees(content)).toBe('true');
    });

    it.each<[VNodeChild, boolean]>([
        [undefined, false],
        [null, false],
        [true, false],
        ['', false],
        [[], false],
        [[null, ' '], false],
        [0, true],
        [['', [<i />]], true]
    ])('reads what a render function returns: %o', (content, expected) => {
        expect(hasContent(content)).toBe(expected);
    });
});
