/**
 * @module
 * Safari (WebKit 26) closes a `popover="hint"` as its own button is pressed down, and the click that
 * follows opens it again: the button never closes it. Goes when Safari leaves the button alone, as
 * it does for the other popovers.
 */
import { onBeforeUnmount, onDeactivated, onMounted, type Ref } from 'vue';
import { findPopoverButtons } from './popover-buttons';

/**
 * Keeps a tooltip closed for the rest of the press that has closed it. The page is listened to only
 * while it is open, and until that press is over.
 *
 * @param root - the element that opens, as a template ref
 * @param isMeant - whether the box is such a tooltip
 */
export const useSinglePress = (
    root: Readonly<Ref<HTMLElement | null>>,
    isMeant: () => boolean
): void => {
    /** Its button is held down. */
    let isPressed = false;

    /** The press has closed it, and its click is still to come. */
    let isRefusing = false;

    const onPointerdown = (event: PointerEvent): void => {
        const box = root.value;
        const path = event.composedPath();
        isPressed = box !== null && findPopoverButtons(box).some((button) => path.includes(button));
    };

    const onPointerup = (): void => {
        isPressed = false;
    };

    const stopListening = (): void => {
        document.removeEventListener('pointerdown', onPointerdown, { capture: true });
        document.removeEventListener('pointerup', onPointerup, { capture: true });
    };

    const stopRefusing = (): void => {
        isRefusing = false;
        document.removeEventListener('pointerdown', stopRefusing, { capture: true });
        document.removeEventListener('click', onClick, { capture: true });
    };

    const onClick = (): void => {
        // The browser opens it after the event.
        setTimeout(stopRefusing, 0);
    };

    const onBeforetoggle = (event: ToggleEvent): void => {
        if (event.target !== root.value || !isMeant()) return;
        if (event.newState === 'open') {
            if (isRefusing) {
                event.preventDefault();
                return;
            }
            isPressed = false;
            document.addEventListener('pointerdown', onPointerdown, { capture: true });
            document.addEventListener('pointerup', onPointerup, { capture: true });
            return;
        }
        stopListening();
        if (!isPressed) return;
        isRefusing = true;
        // The click may never come, when the pointer lets go elsewhere.
        document.addEventListener('pointerdown', stopRefusing, { capture: true });
        document.addEventListener('click', onClick, { capture: true });
    };

    const stop = (): void => {
        // The box may close after this, as it goes: no click is waited for then.
        isPressed = false;
        stopListening();
        stopRefusing();
    };

    onMounted(() => {
        // The listener goes with the element.
        root.value?.addEventListener('beforetoggle', onBeforetoggle);
    });

    onDeactivated(stop);

    onBeforeUnmount(stop);
};
