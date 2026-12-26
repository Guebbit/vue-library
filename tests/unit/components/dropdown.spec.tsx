/**
 * `UiDropdown`, `UiDropdownItem` and `UiDropdownGroup` where no popover opens: elements, names and
 * where attributes land, and which entry closes the list. jsdom has no popover, so everything that
 * opens, with its keys and focus, is `tests/browser/keyboard/dropdown.spec.ts`; that the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { type Component, defineComponent } from 'vue';
import { createMemoryHistory, createRouter, type Router } from 'vue-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiDropdown, UiDropdownGroup, UiDropdownItem } from '@guebbit/vue-ui/dropdown';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object): Component =>
    defineComponent({
        components: { UiDropdown, UiDropdownGroup, UiDropdownItem },
        setup: () => ({ s: state }),
        template
    });

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
    Reflect.deleteProperty(HTMLElement.prototype, 'hidePopover');
});

const show = (template: string, state: object = {}, plugins: Router[] = []): VueWrapper => {
    const wrapper = mount(page(template, state), {
        attachTo: document.body,
        global: { plugins }
    }) as VueWrapper;
    mounted.push(wrapper);
    return wrapper;
};

/** The html without Vue's comments. */
const htmlOf = (template: string): string =>
    show(template)
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('the list', () => {
    it.each([
        ['a `ul`', 'id="a"', { popover: '', id: 'a', role: 'list' }],
        [
            'with a name',
            'id="a" label="L"',
            { popover: '', id: 'a', role: 'list', 'aria-label': 'L' }
        ],
        ['`as` null', 'id="a" :as="null"', { popover: '', id: 'a', role: 'list' }],
        ['a `div`', 'id="a" as="div"', { popover: '', id: 'a' }],
        [
            'a `div` with a name',
            'id="a" as="div" label="L"',
            { popover: '', id: 'a', role: 'group', 'aria-label': 'L' }
        ],
        ['a `nav`', 'id="a" as="nav" label="L"', { popover: '', id: 'a', 'aria-label': 'L' }],
        ['in the page', 'in-page', { role: 'list' }]
    ])('%s has the attributes it needs and no others', (_, attributes, expected) => {
        const list = show(`<UiDropdown ${attributes} />`).get('.dropdown');

        expect(list.attributes()).toEqual({ class: 'dropdown', ...expected });
    });

    it('takes the app’s attributes and listeners, and its own `popover`', () => {
        const toggle = vi.fn();
        const list = show(
            '<UiDropdown id="a" popover="manual" class="mine" data-x="1" @toggle="s.toggle" />',
            { toggle }
        ).get('.dropdown');
        list.element.dispatchEvent(Object.assign(new Event('toggle'), { newState: 'closed' }));

        expect(list.attributes()).toMatchObject({ popover: 'manual', 'data-x': '1' });
        expect(list.classes()).toEqual(['dropdown', 'mine']);
        expect(toggle).toHaveBeenCalledOnce();
    });
});

describe('an entry', () => {
    it.each([
        ['a button', '', '<button type="button" class="dropdown-item">Go</button>'],
        ['a link', 'href="#x"', '<a href="#x" class="dropdown-item">Go</a>'],
        [
            'a disabled button',
            'disabled',
            '<button type="button" disabled="" class="dropdown-item">Go</button>'
        ],
        [
            'a disabled link',
            'href="#x" disabled',
            '<a role="link" aria-disabled="true" class="dropdown-item">Go</a>'
        ],
        [
            'on',
            'pressed',
            '<button type="button" class="dropdown-item" aria-pressed="true">Go</button>'
        ],
        [
            'off',
            ':pressed="false"',
            '<button type="button" class="dropdown-item" aria-pressed="false">Go</button>'
        ],
        [
            'neither, with null',
            ':pressed="null"',
            '<button type="button" class="dropdown-item">Go</button>'
        ],
        [
            'the open page',
            'href="#x" current',
            '<a href="#x" aria-current="page" class="dropdown-item">Go</a>'
        ],
        [
            'with every class',
            'danger active color="success"',
            '<button type="button" class="dropdown-item dropdown-danger active use-success">Go</button>'
        ]
    ])('is %s', (_, attributes, html) => {
        expect(htmlOf(`<UiDropdownItem ${attributes}>Go</UiDropdownItem>`)).toBe(
            `<li>${html}</li>`
        );
    });

    it('takes the app’s attributes on the link or button; the row stays bare', () => {
        const click = vi.fn();
        const wrapper = show(
            '<UiDropdownItem id="e" class="mine" style="top: 1px" type="submit" @click="s.click">Go</UiDropdownItem>',
            { click }
        );
        const button = wrapper.get('button');
        button.element.click();

        expect(wrapper.get('li').attributes()).toEqual({});
        expect(button.attributes()).toEqual({
            id: 'e',
            class: 'dropdown-item mine',
            style: 'top: 1px;',
            type: 'submit'
        });
        expect(click).toHaveBeenCalledOnce();
    });

    it('puts icon, words and note in this order, the note from slot or prop', () => {
        const all = '<template #icon><svg /></template>Go';

        expect(
            htmlOf(
                `<UiDropdownItem note="F2">${all}<template #note><kbd>F3</kbd></template></UiDropdownItem>`
            )
        ).toContain(
            '><svg class="dropdown-icon"></svg>Go<kbd class="dropdown-note">F3</kbd></button>'
        );
        expect(
            htmlOf(
                `<UiDropdownItem note="F2">${all}<template #note><kbd v-if="false" /></template></UiDropdownItem>`
            )
        ).toContain('Go<span class="dropdown-note">F2</span></button>');
    });

    it('puts the inner list right after the button', () => {
        expect(
            htmlOf(
                '<UiDropdownItem popovertarget="b">Go<template #nested><UiDropdown id="b" /></template></UiDropdownItem>'
            )
        ).toBe(
            '<li><button type="button" class="dropdown-item" popovertarget="b">Go</button><ul popover="" role="list" id="b" class="dropdown"></ul></li>'
        );
    });

    it('with `to` follows the router, and marks itself on its own page', async () => {
        const router = createRouter({
            history: createMemoryHistory(),
            routes: ['/', '/orders'].map((path) => ({ path, component: { render: () => null } }))
        });
        await router.push('/');
        const wrapper = show(
            '<UiDropdown in-page><UiDropdownItem to="/">Home</UiDropdownItem><UiDropdownItem to="/orders">Orders</UiDropdownItem></UiDropdown>',
            {},
            [router]
        );
        const current = (): string[] =>
            wrapper.findAll('[aria-current="page"]').map((entry) => entry.text());
        expect(current()).toEqual(['Home']);

        wrapper.findAll<HTMLElement>('a')[1].element.click();
        await flushPromises();

        expect(router.currentRoute.value.path).toBe('/orders');
        expect(current()).toEqual(['Orders']);
    });
});

describe('a group', () => {
    it('is named by its title, at its level', () => {
        const wrapper = show(
            '<UiDropdown in-page as="div"><UiDropdownGroup title="You" :heading-level="2" label="No" class="mine" /></UiDropdown>'
        );
        const title = wrapper.get('h2');

        expect(title.attributes('class')).toBe('popover-header');
        expect(title.text()).toBe('You');
        expect(wrapper.get('ul').attributes()).toEqual({
            class: 'dropdown-group mine',
            role: 'list',
            'aria-labelledby': title.attributes('id')
        });
    });

    it.each([
        ['nothing', '', { class: 'dropdown-group', role: 'list' }],
        ['`label`', 'label="L"', { class: 'dropdown-group', role: 'list', 'aria-label': 'L' }]
    ])('without a title is named by %s', (_, attributes, expected) => {
        const wrapper = show(
            `<UiDropdown in-page as="div"><UiDropdownGroup ${attributes}><template #title><b v-if="false" /></template></UiDropdownGroup></UiDropdown>`
        );

        expect(wrapper.find('.popover-header').exists()).toBe(false);
        expect(wrapper.get('ul').attributes()).toEqual(expected);
    });
});

describe('using an entry', () => {
    /** What happened, in order: the ids of the lists that closed, and the app's own clicks. */
    const log: string[] = [];

    const stubHide = (): void => {
        log.length = 0;
        Object.assign(HTMLElement.prototype, {
            hidePopover(this: HTMLElement) {
                log.push(this.id);
            }
        });
    };

    const click = (): void => {
        log.push('click');
    };

    /** Mounts one entry, uses it, and tells what happened. */
    const use = (attributes: string, press?: MouseEventInit): string[] => {
        stubHide();
        const entry = show(
            `<UiDropdown id="a"><UiDropdownItem ${attributes} @click="s.click">Go</UiDropdownItem></UiDropdown>`,
            { click }
        ).get<HTMLElement>('.dropdown-item').element;
        // `click()` respects `disabled`, a made-up event does not.
        if (press)
            entry.dispatchEvent(
                new MouseEvent('click', { bubbles: true, cancelable: true, ...press })
            );
        else entry.click();
        return [...log];
    };

    it.each([
        ['a button', '', ['click', 'a']],
        ['a link', 'href="#x"', ['click', 'a']],
        ['`keep-open`', 'keep-open', ['click']],
        ['`pressed`', 'pressed', ['click']],
        ['`pressed` false', ':pressed="false"', ['click']],
        ['`pressed` that may close', 'pressed :keep-open="false"', ['click', 'a']],
        ['what the browser opens', 'popovertarget="b"', ['click']],
        ['a disabled button', 'disabled', []],
        ['a disabled link', 'href="#x" disabled', []]
    ])('%s: the app’s click first, then the list', (_, attributes, expected) => {
        expect(use(attributes)).toEqual(expected);
    });

    it.each([{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }])(
        'a link opened elsewhere leaves the list open: %o',
        (press) => {
            expect(use('href="#x"', press)).toEqual(['click']);
            expect(use('', press)).toEqual(['click', 'a']);
        }
    );

    it('in an inner list or a group closes every list, the outer one first', () => {
        stubHide();
        const wrapper = show(`
            <UiDropdown id="a" as="div"><UiDropdownGroup>
                <UiDropdownItem popovertarget="b">More<template #nested>
                    <UiDropdown id="b"><UiDropdownItem id="mail">Mail</UiDropdownItem></UiDropdown>
                </template></UiDropdownItem>
            </UiDropdownGroup></UiDropdown>`);
        wrapper.get<HTMLElement>('#mail').element.click();

        expect(log).toEqual(['a', 'b']);
    });

    it('never closes a list that is always there', () => {
        stubHide();
        show('<UiDropdown in-page><UiDropdownItem>Go</UiDropdownItem></UiDropdown>')
            .get('button')
            .element.click();

        expect(log).toEqual([]);
    });

    it('where the browser has no popover it throws nothing', () => {
        const clicked = vi.fn();
        const wrapper = show(
            '<UiDropdown id="a"><UiDropdownItem @click="s.clicked">Go</UiDropdownItem></UiDropdown>',
            { clicked }
        );
        const failed = vi.fn();
        addEventListener('error', failed);
        wrapper.get('button').element.click();
        removeEventListener('error', failed);

        expect(clicked).toHaveBeenCalledOnce();
        expect(failed).not.toHaveBeenCalled();
    });
});

it('listens on the page only while the list is open', () => {
    const listening = new Set<unknown>();
    const add = vi.spyOn(document, 'addEventListener').mockImplementation((name, listener) => {
        if (name === 'keydown') listening.add(listener);
    });
    const remove = vi
        .spyOn(document, 'removeEventListener')
        .mockImplementation((name, listener) => {
            if (name === 'keydown') listening.delete(listener);
        });
    const wrapper = show('<UiDropdown id="a" />');
    /** Both events, as a browser sends them: one before the change, one after it. */
    const toggle = (newState: string): void => {
        for (const name of ['beforetoggle', 'toggle'])
            wrapper
                .get('.dropdown')
                .element.dispatchEvent(Object.assign(new Event(name), { newState }));
    };

    expect(listening.size).toBe(0);
    toggle('open');
    expect(listening.size).toBe(1);
    toggle('closed');
    expect(listening.size).toBe(0);
    toggle('open');
    wrapper.unmount();
    expect(listening.size).toBe(0);

    mounted = [];
    add.mockRestore();
    remove.mockRestore();
});

describe('warnings', () => {
    it.each([
        ['`open` in the page', '<UiDropdown in-page open />', 'leave out `open`'],
        [
            'a link that is pressed',
            '<UiDropdownItem href="#x" pressed>Go</UiDropdownItem>',
            'use `current`'
        ],
        [
            'an entry outside a `ul`',
            '<UiDropdown in-page as="div"><UiDropdownItem>Go</UiDropdownItem></UiDropdown>',
            'put it in a `UiDropdownGroup`'
        ],
        [
            'a group in a `ul`',
            '<UiDropdown in-page><li><UiDropdownGroup /></li></UiDropdown>',
            '`as="div"`'
        ]
    ])('%s: once', (_, template, text) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual([expect.stringContaining(text)]);
    });
});

it('the server draws it closed, and it wakes up in silence', async () => {
    const { html, unmount } = await hydrate(() => (
        <UiDropdown id="a" as="div" open>
            <UiDropdownGroup title="You">
                <UiDropdownItem note="F2">Go</UiDropdownItem>
            </UiDropdownGroup>
        </UiDropdown>
    ));

    expect(html).toContain('<div popover');
    expect(html).not.toMatch(/ open/);
    unmount();
});
