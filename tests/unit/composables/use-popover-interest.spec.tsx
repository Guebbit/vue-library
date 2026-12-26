/**
 * The stand-in for `interestfor`: who opens a tooltip, when, and that nothing is left on the page
 * after the last one. The popover itself is a stub here; the real one, in three engines, is
 * `tests/browser/keyboard/popover.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { defineComponent, h, KeepAlive, nextTick, ref, shallowRef } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePopoverInterest } from '../../../src/composables/use-popover-interest';

/** Which boxes are open. */
const opened = new Set<Element>();

/** What `showPopover` was given. */
let sources: unknown[] = [];

/** jsdom has no popover: the three things the stand-in uses. */
const stubPopover = (): void => {
    const { matches } = Element.prototype;
    vi.spyOn(Element.prototype, 'matches').mockImplementation(function matchesOpen(
        this: Element,
        selector: string
    ) {
        if (selector === ':popover-open') return opened.has(this);
        if (selector === ':focus-visible') return this === document.activeElement;
        return matches.call(this, selector);
    });
    Object.assign(HTMLElement.prototype, {
        showPopover(this: HTMLElement, options: { source: unknown }) {
            opened.add(this);
            sources.push(options.source);
        },
        hidePopover(this: HTMLElement) {
            opened.delete(this);
        }
    });
};

/** A button and its tooltip, twice; the tooltips can be taken away, and the first put aside. */
const mountPage = () => {
    const isThere = ref(true);

    const isShown = ref(true);

    const Tip = defineComponent({
        props: { id: { type: String, required: true } },
        setup(props) {
            const root = shallowRef<HTMLElement | null>(null);
            usePopoverInterest(root);
            return () => h('div', { ref: root, id: props.id, popover: '' }, [h('i')]);
        }
    });

    const wrapper = mount(
        () => [
            h('button', { interestfor: 'one' }, [h('b')]),
            isThere.value &&
                h(KeepAlive, () => (isShown.value ? h(Tip, { id: 'one' }) : undefined)),
            h('button', { interestfor: 'two' }),
            isThere.value && h(Tip, { id: 'two' }),
            h('button', { interestfor: 'nobody' })
        ],
        { attachTo: document.body }
    );
    const [first, second, lost] = wrapper.findAll('button').map(({ element }) => element);
    return {
        wrapper,
        isThere,
        isShown,
        first,
        second,
        lost,
        tip: document.querySelector('#one i')
    };
};

let page: ReturnType<typeof mountPage>;

const hover = (target: Element | null, pointerType = 'mouse'): void => {
    target?.dispatchEvent(
        Object.assign(new MouseEvent('pointerover', { bubbles: true }), { pointerType })
    );
};

/** The ids of the open boxes. */
const openIds = (): string => [...opened].map(({ id }) => id).join(' ');

beforeEach(() => {
    vi.useFakeTimers();
    stubPopover();
    page = mountPage();
});

afterEach(() => {
    page.wrapper.unmount();
    opened.clear();
    sources = [];
    Reflect.deleteProperty(HTMLElement.prototype, 'showPopover');
    Reflect.deleteProperty(HTMLElement.prototype, 'hidePopover');
    vi.restoreAllMocks();
    vi.useRealTimers();
});

describe('the pointer', () => {
    it('opens after a moment, at the button, and closes after another', () => {
        hover(page.first.querySelector('b'));
        vi.advanceTimersByTime(249);
        expect(openIds()).toBe('');
        vi.advanceTimersByTime(1);
        expect(openIds()).toBe('one');
        expect(sources).toEqual([page.first]);

        hover(document.body);
        vi.advanceTimersByTime(249);
        expect(openIds()).toBe('one');
        vi.advanceTimersByTime(1);
        expect(openIds()).toBe('');
    });

    it('may go onto the box', () => {
        hover(page.first);
        vi.advanceTimersByTime(250);
        hover(document.body);
        hover(page.tip);
        vi.advanceTimersByTime(1000);

        expect(openIds()).toBe('one');
        expect(sources).toHaveLength(1);
    });

    it('moves from one button to the next', () => {
        hover(page.first);
        vi.advanceTimersByTime(250);
        hover(page.second);
        vi.advanceTimersByTime(250);

        expect(openIds()).toBe('two');
    });

    it('does nothing with a finger, or on a button nobody answers to', () => {
        hover(page.first, 'touch');
        vi.advanceTimersByTime(1000);
        hover(page.lost);
        vi.advanceTimersByTime(1000);

        expect(sources).toEqual([]);
    });

    it('leaves a box that a press has opened to the press', () => {
        const box = document.querySelector('#one');
        if (box) opened.add(box);

        hover(page.first);
        vi.advanceTimersByTime(250);
        hover(document.body);
        vi.advanceTimersByTime(250);

        expect(sources).toEqual([]);
        expect(openIds()).toBe('one');
    });
});

describe('the keyboard', () => {
    it('opens by focus and closes when it leaves', () => {
        page.first.focus();
        vi.advanceTimersByTime(250);
        expect(openIds()).toBe('one');

        page.first.blur();
        vi.advanceTimersByTime(250);
        expect(openIds()).toBe('');
    });

    it('Escape: it does not come back by itself', () => {
        page.first.focus();
        vi.advanceTimersByTime(250);
        // The browser closes it.
        opened.clear();
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        hover(document.body);
        vi.advanceTimersByTime(1000);

        expect(sources).toHaveLength(1);
        expect(openIds()).toBe('');
    });
});

describe('clean-up', () => {
    it('the page has listeners only while there is a popover', async () => {
        const remove = vi.spyOn(document, 'removeEventListener');
        page.isThere.value = false;
        await vi.advanceTimersByTimeAsync(0);

        expect(remove.mock.calls.map(([name]) => name).toSorted()).toEqual([
            'focusin',
            'focusout',
            'keydown',
            'pointerover'
        ]);
    });

    it('a box that goes before its time is not opened', async () => {
        hover(page.first);
        page.isThere.value = false;
        await vi.advanceTimersByTimeAsync(1000);

        expect(sources).toEqual([]);
    });

    it('a box that is kept outside the page is not opened', () => {
        const box = document.querySelector('#one');
        const place = box?.parentElement;
        box?.remove();
        hover(page.first);
        vi.advanceTimersByTime(1000);

        expect(sources).toEqual([]);
        if (box) place?.append(box);
    });
});

/** The box as the browser opens it. */
const openByInterest = (id: string): HTMLElement => {
    const box = document.querySelector<HTMLElement>(`#${id}`)!;
    opened.add(box);
    box.dispatchEvent(new Event('interest'));
    return box;
};

/** Presses a key. Says whether the browser may go on with it. */
const press = (key: string, init: KeyboardEventInit = {}): boolean =>
    page.first.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
    );

describe('where the browser knows `interestfor`', () => {
    /** How many listeners stand on the page: for keys, the pointer and the focus. */
    let listening = 0;

    beforeEach(() => {
        page.wrapper.unmount();
        Object.defineProperty(HTMLButtonElement.prototype, 'interestForElement', {
            value: null,
            configurable: true
        });
        listening = 0;
        const { addEventListener, removeEventListener } = document;
        vi.spyOn(document, 'addEventListener').mockImplementation(
            (...args: Parameters<typeof addEventListener>) => {
                listening += 1;
                addEventListener.apply(document, args);
            }
        );
        vi.spyOn(document, 'removeEventListener').mockImplementation(
            (...args: Parameters<typeof removeEventListener>) => {
                listening -= 1;
                removeEventListener.apply(document, args);
            }
        );
        page = mountPage();
    });

    afterEach(() => {
        Reflect.deleteProperty(HTMLButtonElement.prototype, 'interestForElement');
    });

    it('opens nothing itself, and does not listen', () => {
        hover(page.first);
        vi.advanceTimersByTime(1000);

        expect(sources).toEqual([]);
        expect(listening).toBe(0);
    });

    it('Escape closes the innermost one alone, and goes no further', () => {
        openByInterest('one');
        openByInterest('two');
        expect(listening).toBe(3);

        expect(press('Escape')).toBe(false);
        expect(openIds()).toBe('one');
    });

    it.each([
        ['another key', 'a', {}],
        ['an Escape that ends the composing of a text', 'Escape', { isComposing: true }]
    ])('not by %s', (_, key, init) => {
        openByInterest('one');

        expect(press(key, init)).toBe(true);
        expect(openIds()).toBe('one');
    });

    it('not by an Escape somebody used already', () => {
        openByInterest('one');
        page.first.addEventListener(
            'keydown',
            (event) => {
                event.preventDefault();
            },
            { once: true }
        );
        press('Escape');

        expect(openIds()).toBe('one');
    });

    it('leaves a box that a press has opened to the browser', () => {
        opened.add(document.querySelector('#one')!);

        expect(press('Escape')).toBe(true);
        expect(openIds()).toBe('one');
    });

    it('does not listen after an opening the app refused', () => {
        const box = document.querySelector('#one')!;
        const refused = new Event('interest', { cancelable: true });
        refused.preventDefault();
        box.dispatchEvent(refused);

        expect(listening).toBe(0);
    });

    it.each([
        [
            'the interest is lost',
            (box: HTMLElement) => box.dispatchEvent(new Event('loseinterest'))
        ],
        [
            'it closes',
            (box: HTMLElement) =>
                box.dispatchEvent(Object.assign(new Event('beforetoggle'), { newState: 'closed' }))
        ],
        [
            'it is taken away',
            () => {
                page.isThere.value = false;
            }
        ],
        [
            'KeepAlive puts it aside',
            () => {
                page.isShown.value = false;
            }
        ]
    ])('does not listen any more once %s', async (_, end) => {
        const box = openByInterest('one');
        expect(listening).toBe(3);
        end(box);
        await nextTick();

        expect(listening).toBe(0);
    });
});
