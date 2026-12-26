/**
 * `UiList` and `UiListItem`: where a row's attributes land, which row is marked, and what a disabled
 * row does. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, nextTick, reactive, ref } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import { UiList, UiListItem } from '@guebbit/vue-ui/list';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiList, UiListItem },
    setup,
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('UiList', () => {
    it('writes its variables and the app’s style on the list', () => {
        const wrapper = mount(() => (
            <UiList vars={{ margin: '1em' }} style="top: 1px" class="mine" id="l" />
        ));

        expect(wrapper.attributes()).toEqual({
            id: 'l',
            class: 'list mine',
            style: '--list-margin: 1em; top: 1px;'
        });
    });

    it.each([
        ['one word', 'animate="hover"', 'list animate-on-hover'],
        ['a list', `:animate="['active', 'hover']"`, 'list animate-on-active animate-on-hover']
    ])('takes %s in `animate`', (_, attributes, classes) => {
        expect(htmlOf(`<UiList ${attributes} />`)).toBe(`<ul class="${classes}"></ul>`);
    });
});

describe('where a row’s attributes land', () => {
    const attributes = 'class="mine" style="top: 1px" id="r" aria-label="Row"';

    it('on the link, but `class` and `style` on the row', () => {
        expect(htmlOf(`<UiListItem href="#x" target="_blank" ${attributes}>Go</UiListItem>`)).toBe(
            '<li class="mine" style="top: 1px;"><a href="#x" target="_blank" id="r" aria-label="Row">Go</a></li>'
        );
    });

    it('all on a plain row', () => {
        const wrapper = mount(page(`<UiListItem ${attributes}>Text</UiListItem>`));

        expect(wrapper.element).toHaveProperty('tagName', 'LI');
        expect(wrapper.attributes()).toEqual({
            id: 'r',
            class: 'mine',
            style: 'top: 1px;',
            'aria-label': 'Row'
        });
    });

    it('and a row with nothing set has no attribute in the server’s html', async () => {
        const html = await renderToString(createSSRApp(page('<UiListItem>Text</UiListItem>')));

        expect(html.replaceAll(/<!--.*?-->/g, '')).toBe('<li>Text</li>');
    });
});

/** Three rows in an app with a router, and which of them are marked, by class and by ARIA. */
const openMenu = async (secondRow = '') => {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: ['/', '/orders', '/settings'].map((path) => ({
            path,
            component: { render: () => null }
        }))
    });
    await router.push('/');
    const wrapper = mount(
        page(`<UiList animate="active">
            <UiListItem to="/">Home</UiListItem>
            <UiListItem to="/orders" ${secondRow}>Orders</UiListItem>
            <UiListItem to="/settings">Settings</UiListItem>
        </UiList>`),
        { global: { plugins: [router] }, attachTo: document.body }
    );
    const textsOf = (selector: string) =>
        wrapper.findAll(selector).map((element) => element.text());
    return {
        wrapper,
        go: async (path: string) => {
            await router.push(path);
            await flushPromises();
        },
        marked: () => [textsOf('li.active'), textsOf('a[aria-current="page"]')]
    };
};

describe('the open page', () => {
    it('moves the class and `aria-current` together from row to row', async () => {
        const { wrapper, go, marked } = await openMenu();
        expect(marked()).toEqual([['Home'], ['Home']]);

        await go('/orders');
        expect(marked()).toEqual([['Orders'], ['Orders']]);

        await wrapper.findAll('a')[2].trigger('click');
        await flushPromises();
        expect(marked()).toEqual([['Settings'], ['Settings']]);
        wrapper.unmount();
    });

    it('is never marked with `current` false', async () => {
        const { wrapper, go, marked } = await openMenu(':current="false"');

        await go('/orders');
        expect(marked()).toEqual([[], []]);
        wrapper.unmount();
    });

    it('stays marked with `current`, whatever the route', async () => {
        const { wrapper, go, marked } = await openMenu('current');

        await go('/settings');
        expect(marked()).toEqual([
            ['Orders', 'Settings'],
            ['Orders', 'Settings']
        ]);
        wrapper.unmount();
    });

    it.each([
        [
            'a button',
            'button current',
            '<li class="active"><button type="button" aria-current="page">Row</button></li>'
        ],
        ['a plain row', 'current', '<li class="active" aria-current="page">Row</li>'],
        ['only the look, with `active`', 'active', '<li class="active">Row</li>']
    ])('by hand on %s', (_, attributes, html) => {
        expect(htmlOf(`<UiListItem ${attributes}>Row</UiListItem>`)).toBe(html);
    });
});

describe('a disabled row', () => {
    it.each([
        ['link', 'href="#x"', '<a role="link" aria-disabled="true">Row</a>'],
        ['button', 'button', '<button type="button" disabled="">Row</button>']
    ])('says so on its %s', (_, attributes, inner) => {
        expect(htmlOf(`<UiListItem disabled ${attributes}>Row</UiListItem>`)).toBe(
            `<li class="disabled">${inner}</li>`
        );
    });

    it('says so on itself when it is plain', () => {
        expect(htmlOf('<UiListItem disabled>Row</UiListItem>')).toBe(
            '<li class="disabled" aria-disabled="true">Row</li>'
        );
    });

    it.each([
        ['link', { href: '#x' }, 'a'],
        ['button', { button: true }, 'button'],
        ['plain row', {}, 'li']
    ])('keeps the click of a %s from the app, until it is enabled', async (_, kind, target) => {
        const onClick = vi.fn((event: Event) => {
            event.preventDefault();
        });
        const isDisabled = ref(true);
        const wrapper = mount(
            () => (
                <ul>
                    <UiListItem {...kind} disabled={isDisabled.value} onClick={onClick}>
                        Row
                    </UiListItem>
                </ul>
            ),
            { attachTo: document.body }
        );
        /** A real click: `trigger` would skip a disabled element by itself. */
        const click = () => wrapper.get<HTMLElement>(target).element.click();

        click();
        expect(onClick).not.toHaveBeenCalled();

        isDisabled.value = false;
        await nextTick();
        click();
        expect(onClick).toHaveBeenCalledOnce();
        wrapper.unmount();
    });
});

describe('a disabled plain row', () => {
    it.each<[string, (listener: () => void) => object]>([
        ['`@click.once`', (listener) => ({ attrs: { onClickOnce: listener } })],
        ['`@click.capture`', (listener) => ({ attrs: { onClickCapture: listener } })],
        [
            '`@click` on an element inside',
            (listener) => ({ slots: { default: () => <i onClick={listener}>Row</i> } })
        ]
    ])('keeps %s quiet, until it is enabled', async (_, given) => {
        const listener = vi.fn();
        const wrapper = mount(UiListItem, {
            props: { disabled: true },
            attachTo: document.body,
            ...given(listener)
        });
        /** A real click on what is innermost. */
        const click = () => {
            const row = wrapper.get<HTMLElement>('li').element;
            (row.querySelector('i') ?? row).click();
        };

        click();
        expect(listener).not.toHaveBeenCalled();

        await wrapper.setProps({ disabled: false });
        click();
        expect(listener).toHaveBeenCalledOnce();
    });
});

describe('the name and the content of a row', () => {
    it('writes `label` on the link or the button', () => {
        expect(htmlOf('<UiListItem href="#x" label="Row"><i /></UiListItem>')).toBe(
            '<li><a href="#x" aria-label="Row"><i></i></a></li>'
        );
        expect(htmlOf('<UiListItem button label="Row"><i /></UiListItem>')).toBe(
            '<li><button type="button" aria-label="Row"><i></i></button></li>'
        );
    });

    it.each([
        ['href="#x"', '<i />', 'a link without words has no name'],
        ['button', '<i />', 'a button without words has no name'],
        ['href="#x"', 'Row <button>x</button>', 'a link cannot hold another link'],
        ['button', 'Row <a href="#y">y</a>', 'a button may not hold a link'],
        ['label="Row"', 'Row', '`label` is written on a link or a button only']
    ])('%s with %s inside warns', (attributes, inside, message) => {
        const warnings = collectWarnings();

        mount(page(`<UiListItem ${attributes}>${inside}</UiListItem>`));

        expect(warnings).toEqual([expect.stringContaining(message)]);
    });

    it('may hold a control when it is plain, and an inner list when it is a link', () => {
        const warnings = collectWarnings();

        mount(page('<UiListItem>Row <button>x</button></UiListItem>'));
        mount(
            page(
                '<UiListItem href="#x">Row<template #nested><UiList><UiListItem href="#y">y</UiListItem></UiList></template></UiListItem>'
            )
        );

        expect(warnings).toEqual([]);
    });
});

describe('`button`', () => {
    it('turns a plain row into a button after mount', async () => {
        const row = reactive({ button: false });
        const wrapper = mount(page('<UiListItem v-bind="row">Row</UiListItem>', () => ({ row })));
        expect(wrapper.find('button').exists()).toBe(false);

        row.button = true;
        await nextTick();

        expect(wrapper.get('li > button').attributes()).toEqual({ type: 'button' });
    });

    it('does nothing on a link, and warns once', () => {
        const warnings = collectWarnings();

        const row = '<UiListItem button href="#x">Row</UiListItem>';
        expect(htmlOf(`<ul>${row}${row}</ul>`)).not.toContain('<button');
        expect(warnings).toEqual([expect.stringContaining('`button` does nothing on a row')]);
    });
});

describe('the slots', () => {
    it.each([
        ['an svg', '<svg />', '<svg class="icon"></svg>'],
        ['a text', '<span class="mine">AAA</span>', '<span class="mine icon">AAA</span>'],
        ['a picture', '<img alt="">', '<img alt="">']
    ])('`icon` gives %s its class', (_, icon, drawn) => {
        expect(htmlOf(`<UiListItem><template #icon>${icon}</template>Row</UiListItem>`)).toBe(
            `<li>${drawn}Row</li>`
        );
    });

    it('draw nothing around content that a `v-if` leaves out', () => {
        expect(
            htmlOf(
                `<UiListItem href="#x">
                    <template #icon><svg v-if="false" /></template>
                    <template #default>Row</template>
                    <template #nested><UiList v-if="false" /></template>
                </UiListItem>`
            )
        ).toBe('<li><a href="#x">Row</a></li>');
    });

    it('`nested` puts the inner list after the link, in a `<span>`', () => {
        expect(
            htmlOf(
                `<UiListItem href="#x">
                    <template #default>Row</template>
                    <template #nested><UiList /></template>
                </UiListItem>`
            )
        ).toBe('<li><a href="#x">Row</a><span><ul class="list"></ul></span></li>');
    });
});
