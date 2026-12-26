/**
 * @module
 * The buttons of a popover: those outside it that name its `id`. The app writes them, so they are
 * looked up in the page when they are needed.
 */

/**
 * Every button that opens the popover, in the order of the page. One that only closes it, or stands
 * inside it, does not count.
 *
 * Call it only where the browser has popovers: jsdom has no `CSS.escape`.
 */
export const findPopoverButtons = (box: HTMLElement): HTMLElement[] => {
    const id = CSS.escape(box.id);
    const naming = [
        `[popovertarget="${id}"]:not([popovertargetaction="hide"])`,
        `[commandfor="${id}"]`,
        `[interestfor="${id}"]`
    ].join(', ');
    // The page, or the shadow root an app is mounted in.
    const page = box.getRootNode() as ParentNode;
    return [...page.querySelectorAll<HTMLElement>(naming)].filter(
        (button) => !box.contains(button)
    );
};

/** The one it stands at: the button with the focus, else the first that is drawn. */
export const findPopoverButton = (box: HTMLElement): HTMLElement | undefined => {
    const buttons = findPopoverButtons(box);
    return (
        buttons.find((button) => button === document.activeElement) ??
        buttons.find((button) => button.getClientRects().length > 0)
    );
};

/** The popovers around an element, the nearest first. */
const popoversAround = (element: Element): HTMLElement[] => {
    const boxes: HTMLElement[] = [];
    let box = element.closest<HTMLElement>('[popover]');
    while (box) {
        boxes.push(box);
        box = box.parentElement?.closest<HTMLElement>('[popover]') ?? null;
    }
    return boxes;
};

/**
 * Whether an element stands in a popover that a button of this list has opened, or in one opened
 * from there, and so on.
 *
 * @param element - what may be in such a popover
 * @param list - the first box of the chain
 * @param passed - the boxes already asked: two may name each other
 */
export const isOpenedFrom = (
    element: Element,
    list: HTMLElement,
    passed: Set<HTMLElement> = new Set()
): boolean =>
    popoversAround(element).some((box) => {
        if (passed.has(box)) return false;
        passed.add(box);
        return findPopoverButtons(box).some(
            (button) => list.contains(button) || isOpenedFrom(button, list, passed)
        );
    });

/**
 * Whether the focus is on nothing, or still in a box that has closed: Chromium leaves it there for a
 * moment, and draws the box while it goes.
 */
export const isFocusLost = (): boolean => {
    const { activeElement } = document;
    return (
        !activeElement ||
        activeElement === document.body ||
        activeElement.closest('dialog:not([open]), [popover]:not(:popover-open)') !== null
    );
};

/**
 * Where the focus goes when it cannot go back to a button in a popover that has closed meanwhile:
 * the button of that popover, or of the one around it.
 *
 * @param opener - what had the focus before
 * @param passed - the boxes already asked: two may name each other
 * @returns `opener` itself when it is in no closed popover; `undefined` when no button is left
 */
export const findWayBack = (
    opener: HTMLElement,
    passed: Set<HTMLElement> = new Set()
): HTMLElement | undefined => {
    const closed = popoversAround(opener).filter((one) => !one.matches(':popover-open'));
    const box = closed.at(-1);
    if (!box) return opener;
    if (passed.has(box)) return undefined;
    passed.add(box);
    // One that is not drawn is in a closed popover too.
    const button = findPopoverButton(box) ?? findPopoverButtons(box).at(0);
    return button && findWayBack(button, passed);
};
