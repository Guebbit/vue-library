/**
 * @module
 * Where the focus was: before a box opened, and in it. The second is for a closing the app refuses:
 * the box opens again, and the user goes on in the same field, not on the first button.
 */

/**
 * Gives the focus back to what opened a box that has left the page with its view, unless something
 * else has it by now.
 *
 * @param opener - what had the focus as the box opened
 */
export const focusOpener = (opener: Element | null): void => {
    if (
        document.activeElement === document.body &&
        opener instanceof HTMLElement &&
        opener.isConnected
    )
        opener.focus({ preventScroll: true });
};

/** What had the focus in one box. */
export interface FocusMemory {
    /** The box opens. */
    forget: () => void;
    /** Something in the box takes the focus. For the box, as `onFocusin`. */
    note: (event: FocusEvent) => void;
    /** The box is about to close. */
    keep: (box: HTMLElement) => void;
    /** The box is open again. */
    giveBack: () => void;
}

/** Makes the memory of one box. */
export const createFocusMemory = (): FocusMemory => {
    let last: EventTarget | null = null;

    let kept: EventTarget | null = null;

    return {
        forget: () => {
            last = null;
        },
        note: ({ target, currentTarget }) => {
            if (target !== currentTarget) last = target;
        },
        keep: (box) => {
            const { activeElement } = document;
            // A press beside the box, or on its ground, has taken the focus from the field a moment
            // before this.
            const isOnGround = activeElement === document.body || activeElement === box;
            kept = isOnGround ? (last ?? activeElement) : activeElement;
        },
        giveBack: () => {
            if (kept instanceof HTMLElement) kept.focus({ preventScroll: true });
        }
    };
};
