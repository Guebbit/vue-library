/**
 * @module
 * Popovers for jsdom, which has none: a box opens and closes, and says so with the browser's two
 * events. Nothing is drawn, so what a press or a key does is tested in the browsers.
 */
import { onTestFinished, vi } from 'vitest';

/**
 * Gives every element `showPopover` and `hidePopover`, until the running test is over.
 *
 * @param knowsHint - `false`: a browser that reads `popover="hint"` as `manual`
 */
export const stubPopovers = (knowsHint = true): void => {
    const opened = new WeakSet<Element>();
    const { matches } = Element.prototype;
    vi.spyOn(Element.prototype, 'matches').mockImplementation(function matchesOpen(
        this: Element,
        selector: string
    ) {
        // Out of the page a box is closed, and nobody is told.
        return selector === ':popover-open'
            ? this.isConnected && opened.has(this)
            : matches.call(this, selector);
    });

    const change = (box: HTMLElement, newState: 'open' | 'closed'): void => {
        if (opened.has(box) === (newState === 'open')) return;
        const before = new Event('beforetoggle', { cancelable: newState === 'open' });
        if (!box.dispatchEvent(Object.assign(before, { newState }))) return;
        if (newState === 'open') opened.add(box);
        else opened.delete(box);
        box.dispatchEvent(Object.assign(new Event('toggle'), { newState }));
    };
    // jsdom has no `CSS` either.
    vi.stubGlobal('CSS', { escape: (text: string) => text });
    Object.assign(HTMLElement.prototype, {
        showPopover(this: HTMLElement) {
            change(this, 'open');
        },
        hidePopover(this: HTMLElement) {
            change(this, 'closed');
        }
    });
    Object.defineProperty(HTMLElement.prototype, 'popover', {
        configurable: true,
        get(this: HTMLElement) {
            const word = this.getAttribute('popover');
            if (word === null) return null;
            if (word === '' || word === 'auto') return 'auto';
            return word === 'hint' && knowsHint ? 'hint' : 'manual';
        },
        set(this: HTMLElement, word: string) {
            this.setAttribute('popover', word);
        }
    });
    onTestFinished(() => {
        for (const name of ['showPopover', 'hidePopover', 'popover'])
            Reflect.deleteProperty(HTMLElement.prototype, name);
    });
};
