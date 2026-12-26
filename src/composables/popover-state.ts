/**
 * @module
 * Whether a popover is open, asked so that nothing throws where the browser has none: jsdom, and
 * Firefox before 125, know neither the method nor the selector.
 */

/** Whether the browser can open this element as a popover. */
export const canOpenPopover = (box: HTMLElement | null): box is HTMLElement =>
    typeof (box as Partial<HTMLElement> | null)?.showPopover === 'function';

/** Whether it is open now. */
export const isPopoverOpen = (box: HTMLElement | null): box is HTMLElement =>
    canOpenPopover(box) && box.matches(':popover-open');
