/**
 * @module
 * A stand-in for the attribute `interestfor`: a tooltip that opens while its button has the pointer
 * or the keyboard focus. Chrome and Edge do it by themselves. Goes when Firefox and Safari know the
 * attribute.
 *
 * One set of listeners on the page serves all popovers, and is there only while one is in the page.
 *
 * Chrome and Edge need two things too. There an Escape that closes such a tooltip goes on and closes
 * the list or the dialog around it: here it stops at the tooltip. And a tooltip whose button is
 * disabled or taken away meanwhile would stay for good.
 */
import { onActivated, onBeforeUnmount, onDeactivated, onMounted, type Ref } from 'vue';
import { canOpenPopover } from './popover-state';
import { isUnusedEscape } from './unused-escape';

/** Chromium's own time before it opens, and before it closes. */
const DELAY = 250;

/** The popovers in the page. */
const boxes = new Set<HTMLElement>();

/** The button under the pointer. */
let hovered: Element | null = null;

/** The button with the keyboard focus. */
let focused: Element | null = null;

/** The one of the two that counts. */
let wanted: Element | null = null;

/** What this file has opened. */
let shown: { box: HTMLElement; button: Element } | null = null;

let timer: ReturnType<typeof setTimeout> | undefined;

/** The popover a button names, if it is one that can open now. */
const boxOf = (button: Element | null): HTMLElement | undefined => {
    const id = button?.getAttribute('interestfor');
    return id
        ? [...boxes].find((box) => box.id === id && box.isConnected && box.hasAttribute('popover'))
        : undefined;
};

/**
 * The button something belongs to. Inside the open box it is still the button that opened it. A
 * disabled one opens nothing, as in Chrome.
 */
const buttonOf = (target: EventTarget | null): Element | null => {
    if (!(target instanceof Element)) return null;
    if (shown?.box.contains(target)) return shown.button;
    const button = target.closest('[interestfor]');
    return button?.matches(':disabled') || !boxOf(button) ? null : button;
};

/** Closes what is no longer wanted and opens what is. */
const settle = (): void => {
    const box = boxOf(wanted);
    if (shown && shown.box !== box) {
        if (shown.box.matches(':popover-open')) shown.box.hidePopover();
        shown = null;
    }
    // Opened by a press already: a press closes it.
    if (!box || !wanted || box.matches(':popover-open')) return;
    box.showPopover({ source: wanted as HTMLElement });
    shown = { box, button: wanted };
};

const update = (): void => {
    const next = hovered ?? focused;
    if (wanted === next) return;
    wanted = next;
    clearTimeout(timer);
    timer = setTimeout(settle, DELAY);
};

const forget = (): void => {
    hovered = null;
    focused = null;
    wanted = null;
    clearTimeout(timer);
};

const onPointerover = ({ pointerType, target }: PointerEvent): void => {
    // A finger presses.
    if (pointerType === 'touch') return;
    hovered = buttonOf(target);
    update();
};

const onFocusin = ({ target }: FocusEvent): void => {
    focused =
        target instanceof Element && target.matches(':focus-visible') ? buttonOf(target) : null;
    update();
};

const onFocusout = ({ relatedTarget }: FocusEvent): void => {
    // Else `focusin` comes next.
    if (relatedTarget) return;
    focused = null;
    update();
};

const onKeydown = ({ key }: KeyboardEvent): void => {
    // The browser closes the box; it must not come back by itself.
    if (key === 'Escape') forget();
};

const listen = (): void => {
    document.addEventListener('pointerover', onPointerover);
    document.addEventListener('focusin', onFocusin);
    document.addEventListener('focusout', onFocusout);
    document.addEventListener('keydown', onKeydown);
};

const stopListening = (): void => {
    document.removeEventListener('pointerover', onPointerover);
    document.removeEventListener('focusin', onFocusin);
    document.removeEventListener('focusout', onFocusout);
    document.removeEventListener('keydown', onKeydown);
    forget();
};

/** Whether the browser itself opens a popover by `interestfor`. */
const knowsInterest = (): boolean => 'interestForElement' in HTMLButtonElement.prototype;

/** The boxes the browser holds open by interest, the innermost last, and the button of each. */
const interested = new Map<HTMLElement, Element | null>();

/** Closes the innermost one alone. `preventDefault` keeps the browser from closing what is around it. */
const onEscape = (event: KeyboardEvent): void => {
    if (!isUnusedEscape(event)) return;
    const box = [...interested.keys()].at(-1);
    if (!box?.matches(':popover-open')) return;
    event.preventDefault();
    box.hidePopover();
};

/** Pointer or focus are elsewhere: closes a box whose button can no longer lose the interest. */
const onElsewhere = ({ target }: Event): void => {
    for (const [box, button] of interested) {
        const isLost = !button?.isConnected || button.matches(':disabled');
        const isElsewhere =
            target instanceof Node && !box.contains(target) && !button?.contains(target);
        if (isLost && isElsewhere) box.hidePopover();
    }
};

const hold = (box: HTMLElement, button: Element | null): void => {
    if (interested.size === 0) {
        document.addEventListener('keydown', onEscape);
        document.addEventListener('pointerover', onElsewhere);
        document.addEventListener('focusin', onElsewhere);
    }
    interested.set(box, button);
};

const release = (box: HTMLElement): void => {
    if (!interested.delete(box) || interested.size > 0) return;
    document.removeEventListener('keydown', onEscape);
    document.removeEventListener('pointerover', onElsewhere);
    document.removeEventListener('focusin', onElsewhere);
};

/** The button of an `interest` event. TypeScript does not know the event yet. */
const sourceOf = (event: Event): Element | null =>
    'source' in event && event.source instanceof Element ? event.source : null;

/** Follows a box in a browser that knows `interestfor`. The listeners go with the element. */
const followInterest = (box: HTMLElement): void => {
    box.addEventListener('interest', (event) => {
        // The app's own listener may have refused it: then it does not open.
        if (event.target === box && !event.defaultPrevented) hold(box, sourceOf(event));
    });
    box.addEventListener('loseinterest', ({ target }) => {
        if (target === box) release(box);
    });
    // Closed by a press or by code, while the pointer is still there.
    box.addEventListener('beforetoggle', ({ target, newState }) => {
        if (target === box && newState === 'closed') release(box);
    });
};

/**
 * Lets a button with `interestfor` open this popover by pointer and focus, in every browser, and
 * Escape close it alone.
 *
 * @param root - the element that opens, as a template ref
 */
export const usePopoverInterest = (root: Readonly<Ref<HTMLElement | null>>): void => {
    let box: HTMLElement | null = null;

    const enter = (): void => {
        if (!box) return;
        if (boxes.size === 0) listen();
        boxes.add(box);
    };

    const leave = (): void => {
        if (!box) return;
        release(box);
        if (!boxes.delete(box)) return;
        if (shown?.box === box) shown = null;
        if (boxes.size === 0) stopListening();
    };

    onMounted(() => {
        // Not in jsdom, nor in a browser without popovers.
        if (!canOpenPopover(root.value)) return;
        box = root.value;
        if (knowsInterest()) followInterest(box);
        else enter();
    });

    // In a KeepAlive this comes after `onMounted` too.
    onActivated(() => {
        if (!knowsInterest()) enter();
    });

    // KeepAlive took it out of the page: the browser closed it without an event.
    onDeactivated(leave);

    onBeforeUnmount(leave);
};
