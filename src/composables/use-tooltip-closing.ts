/**
 * @module
 * A stand-in for `popover="hint"`: a tooltip that closes no other box, and goes by Escape, by a press
 * outside, or when another box opens. The browsers that do not know the word get `manual`, which
 * nothing closes. Goes when css-ui drops them.
 */
import { onBeforeUnmount, onDeactivated, onMounted, type Ref } from 'vue';
import { findPopoverButtons } from './popover-buttons';
import { isUnusedEscape } from './unused-escape';

/** Whether the browser itself has tooltips that leave the other boxes open. */
export const knowsHint = (): boolean => {
    const probe = document.createElement('div');
    probe.popover = 'hint';
    // An unknown word reads as `manual`.
    return probe.popover === 'hint';
};

/**
 * Closes a tooltip as the browser would. The page is listened to only while it is open.
 *
 * @param root - the element that opens, as a template ref
 * @param isMeant - whether the browser leaves this box to us
 */
export const useTooltipClosing = (
    root: Readonly<Ref<HTMLElement | null>>,
    isMeant: () => boolean
): void => {
    /** Set while it listens. */
    let box: HTMLElement | null = null;

    const onKeydown = (event: KeyboardEvent): void => {
        if (!isUnusedEscape(event)) return;
        // What is around it stays open.
        event.preventDefault();
        box?.hidePopover();
    };

    const onPointerdown = (event: PointerEvent): void => {
        if (!box) return;
        const path = event.composedPath();
        // A press on its button is the button's own: it may close it, and must not open it again.
        if ([box, ...findPopoverButtons(box)].every((one) => !path.includes(one)))
            box.hidePopover();
    };

    /** Another popover opens, or the one around it closes. */
    const onOther = ({ target, newState }: ToggleEvent): void => {
        if (!box || !(target instanceof HTMLElement) || target === box) return;
        const isAround = target.contains(box);
        if (newState === 'open' ? !isAround && !box.contains(target) : isAround) box.hidePopover();
    };

    const listen = (): void => {
        document.addEventListener('keydown', onKeydown);
        document.addEventListener('pointerdown', onPointerdown, { capture: true });
        // It does not bubble.
        document.addEventListener('beforetoggle', onOther, { capture: true });
    };

    const stopListening = (): void => {
        document.removeEventListener('keydown', onKeydown);
        document.removeEventListener('pointerdown', onPointerdown, { capture: true });
        document.removeEventListener('beforetoggle', onOther, { capture: true });
        box = null;
    };

    onMounted(() => {
        // The listener goes with the element.
        root.value?.addEventListener('beforetoggle', ({ target, newState }) => {
            if (target !== root.value) return;
            if (newState === 'closed') stopListening();
            else if (isMeant()) {
                box = root.value;
                listen();
            }
        });
    });

    // Out of the page the browser closes it without an event.
    onDeactivated(stopListening);

    onBeforeUnmount(stopListening);
};
