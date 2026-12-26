/**
 * `UiDropdownSigns`: its own classes, the lists it closes, the board that lands with the focus, and
 * the warnings. Entries, groups and closing are proved in `dropdown.spec.tsx`, with the same
 * functions; what opens is `tests/browser/keyboard/dropdown-signs.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import { type Component, defineComponent } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiDropdown, UiDropdownItem } from '@guebbit/vue-ui/dropdown';
import { UiDropdownSigns } from '@guebbit/vue-ui/dropdown-signs';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** What is mounted now, taken away after each test. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
    Reflect.deleteProperty(HTMLElement.prototype, 'hidePopover');
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
});

const show = (template: string, state: object = {}): VueWrapper => {
    const page: Component = defineComponent({
        components: { UiDropdown, UiDropdownItem, UiDropdownSigns },
        setup: () => ({ s: state }),
        template
    });
    const wrapper = mount(page, { attachTo: document.body }) as VueWrapper;
    mounted.push(wrapper);
    return wrapper;
};

describe('the list', () => {
    it('is a popover, or stands in the page', () => {
        const wrapper = show('<UiDropdownSigns id="a" /><UiDropdownSigns in-page />');
        const [closed, still] = wrapper.findAll('.dropdown-signs');

        expect(closed.attributes()).toEqual({
            id: 'a',
            class: 'dropdown-signs',
            popover: '',
            role: 'list'
        });
        expect(still.attributes()).toEqual({ class: 'dropdown-signs', role: 'list' });
    });

    it('takes both drawings, and the app’s attributes', () => {
        const toggled = vi.fn();
        const list = show(
            `<UiDropdownSigns id="a" arrows crooked class="mine" style="margin: 1px"
                :vars="{ 'hue-step': 0 }" @toggle="s.toggled" />`,
            { toggled }
        ).get<HTMLElement>('#a');
        list.element.dispatchEvent(Object.assign(new Event('toggle'), { newState: 'closed' }));

        expect(list.classes().toSorted()).toEqual([
            'dropdown-signs',
            'dropdown-signs-arrows',
            'dropdown-signs-crooked',
            'mine'
        ]);
        expect(list.element.style.margin).toBe('1px');
        expect(list.element.style.getPropertyValue('--dropdown-signs-hue-step')).toBe('0');
        expect(toggled).toHaveBeenCalledOnce();
    });
});

it.each([
    ['a plain list in the boards', 'UiDropdownSigns', 'UiDropdown'],
    ['boards in a plain list', 'UiDropdown', 'UiDropdownSigns']
])('%s: a choice closes both', (_, outer, inner) => {
    const closed: string[] = [];
    Object.assign(HTMLElement.prototype, {
        hidePopover(this: HTMLElement) {
            closed.push(this.id);
        }
    });
    const wrapper = show(`
        <${outer} id="a"><UiDropdownItem popovertarget="b">More<template #nested>
            <${inner} id="b"><UiDropdownItem id="mail">Mail</UiDropdownItem></${inner}>
        </template></UiDropdownItem></${outer}>`);
    wrapper.get<HTMLElement>('#mail').element.click();

    expect(closed).toEqual(['a', 'b']);
});

/** Lets one motion end on a row while an entry has the focus. Says what was scrolled to. */
const land = (list: string, row: number, animationName: string): string[] => {
    const scrolled: string[] = [];
    Object.assign(HTMLElement.prototype, {
        scrollIntoView(this: HTMLElement) {
            scrolled.push(this.id);
        }
    });
    // jsdom hides what has the attribute `popover`, and gives a hidden entry no focus.
    const wrapper = show(
        `<UiDropdownSigns ${list} style="display: block">
            <UiDropdownItem id="one">1</UiDropdownItem><UiDropdownItem id="two">2</UiDropdownItem>
        </UiDropdownSigns>`
    );
    const entry = wrapper.get<HTMLElement>('#two').element;
    entry.focus();
    if (document.activeElement !== entry) throw new Error('the entry has no focus');
    const ended = Object.assign(new Event('animationend', { bubbles: true }), { animationName });
    wrapper.findAll('li')[row].element.dispatchEvent(ended);
    return scrolled;
};

describe('a board that has landed', () => {
    it.each([
        ['with the focus: is brought into view', 'id="a"', 1, 'dropdown-signs-fall', ['two']],
        ['another one: nothing', 'id="a"', 0, 'dropdown-signs-fall', []],
        ['at rest: once more', 'id="a"', 1, 'dropdown-signs-settle', ['two']],
        ['its links: nothing', 'id="a"', 1, 'dropdown-signs-sway', []],
        ['in the page: the page stays', 'in-page', 1, 'dropdown-signs-fall', []]
    ])('%s', (_, list, row, motion, scrolled) => {
        expect(land(list, row, motion)).toEqual(scrolled);
    });
});

describe('warns once', () => {
    it.each([
        [
            '`animate` behind a button',
            '<UiDropdownSigns id="a" animate="once" />',
            'is for boards `inPage`'
        ],
        ['`open` in the page', '<UiDropdownSigns in-page open />', 'leave out `open`']
    ])('%s', (_, template, words) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings).toEqual([expect.stringMatching(/^UiDropdownSigns/)]);
        expect(warnings[0]).toContain(words);
    });

    it('not about boards in the page that fall', () => {
        const warnings = collectWarnings();
        const list = show('<UiDropdownSigns in-page animate="once" />').get('.dropdown-signs');

        expect(list.classes()).toContain('animate-once');
        expect(warnings).toEqual([]);
    });
});

it('the server draws it closed, and it wakes up in silence', async () => {
    const { html, unmount } = await hydrate({
        render: () => (
            <UiDropdownSigns id="a" crooked>
                <UiDropdownItem>Honey</UiDropdownItem>
            </UiDropdownSigns>
        )
    });

    expect(html).toContain('<ul popover');
    unmount();
});
