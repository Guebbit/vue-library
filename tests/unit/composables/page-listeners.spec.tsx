/**
 * What a box that opens hears of the page: `use-menu-keys.ts`, `use-tooltip-closing.ts` and
 * `use-single-press.ts`. Each stops as the box closes. Here are the ways a box goes and no event
 * says that it has closed.
 */
import { mount } from '@vue/test-utils';
import { defineComponent, h, KeepAlive, nextTick, ref, type VNode } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { UiDropdown, UiPopover } from '@guebbit/vue-ui';
import { type Leftovers, watchLeftovers } from '../../support/unit/leftovers';
import { stubPopovers } from '../../support/unit/popover-stub';
import { collectWarnings } from '../../support/unit/warnings';

type Listener = (event: Event) => void;

const tooltip = (onBeforetoggle?: Listener): VNode =>
    h(UiPopover, { id: 'box', tooltip: true, onBeforetoggle }, () => 'Words');

/** Each box, whether the browser has a word for a tooltip, and what the box hears while it is open. */
const BOXES = [
    {
        name: 'a menu',
        knowsHint: true,
        draw: (onBeforetoggle?: Listener): VNode => h(UiDropdown, { id: 'box', onBeforetoggle }),
        heard: ['document: keydown']
    },
    {
        name: 'a tooltip closed by us',
        knowsHint: false,
        draw: tooltip,
        heard: ['document: keydown', 'document: pointerdown', 'document: beforetoggle']
    },
    {
        name: 'a tooltip closed by the browser',
        knowsHint: true,
        draw: tooltip,
        heard: ['document: pointerdown', 'document: pointerup']
    }
];

/** The view with the box: there, put aside by `<KeepAlive>`, or gone from an app without that. */
const place = ref<'here' | 'aside' | 'gone'>('here');

/** Moves the view, as a router does: `unmount()` of the test tools empties the page first. */
const move = async (to: 'aside' | 'gone'): Promise<void> => {
    place.value = to;
    await nextTick();
};

/** Draws the box beside its button. `leaving` says how it will go. */
const show = (
    draw: () => VNode,
    leaving: 'aside' | 'gone'
): { box: HTMLElement; button: Element } => {
    const View = defineComponent({
        render: () => h('div', [h('button', { popovertarget: 'box' }, 'Open'), draw()])
    });
    const view = (): VNode | undefined => (place.value === 'here' ? h(View) : undefined);
    const wrapper = mount(() => h('main', [leaving === 'aside' ? h(KeepAlive, view) : view()]), {
        attachTo: document.body
    });
    return {
        box: wrapper.get<HTMLElement>('#box').element,
        button: wrapper.get('button').element
    };
};

const pressDown = (button: Element): boolean =>
    button.dispatchEvent(new Event('pointerdown', { bubbles: true }));

describe('listeners of a box on the page', () => {
    let left: Leftovers;

    beforeEach(() => {
        place.value = 'here';
        collectWarnings();
        left = watchLeftovers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    /** What is left once the checks for misuse, which wait for a timer, have run. */
    const afterwards = (): string[] => {
        vi.advanceTimersByTime(0);
        return left.now();
    };

    it.each(BOXES)('$name: end when its view is put aside', async ({ knowsHint, draw, heard }) => {
        stubPopovers(knowsHint);
        const { box } = show(draw, 'aside');
        box.showPopover();

        expect(left.now()).toEqual(expect.arrayContaining(heard));

        await move('aside');

        expect(afterwards()).toEqual([]);
    });

    it.each(BOXES)(
        '$name: end with it, when the app has refused to open it',
        async ({ knowsHint, draw, heard }) => {
            stubPopovers(knowsHint);
            const { box } = show(() => draw((event) => event.preventDefault()), 'gone');
            box.showPopover();

            expect(box.matches(':popover-open')).toBe(false);
            expect(left.now()).toEqual(expect.arrayContaining(heard));

            await move('gone');

            expect(afterwards()).toEqual([]);
        }
    );

    it.each(['aside', 'gone'] as const)(
        'a tooltip closed by a press: end when its view is %s before the click',
        async (to) => {
            stubPopovers();
            const { box, button } = show(tooltip, to);
            box.showPopover();
            pressDown(button);
            box.hidePopover();

            expect(left.now()).toEqual(
                expect.arrayContaining(['document: pointerdown', 'document: click'])
            );

            await move(to);

            expect(afterwards()).toEqual([]);
        }
    );

    it('a tooltip: end when it goes while its button is held down', async () => {
        stubPopovers();
        const { box, button } = show(tooltip, 'gone');
        box.showPopover();
        pressDown(button);
        await move('gone');

        expect(afterwards()).toEqual([]);
    });
});
