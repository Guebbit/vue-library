/**
 * @module
 * A stand-in for the attribute `closedby` of a dialog that is not modal: Escape wherever the focus
 * is, and a click anywhere outside. Goes when css-ui drops the browsers without it.
 */
import { onBeforeUnmount, onDeactivated, onMounted, type Ref } from 'vue';
import { isUnusedEscape } from './unused-escape';

/**
 * Whether the browser closes a dialog by itself as `closedby` says. Asked at each event, so a test
 * can take it away.
 */
export const hasClosedBy = (): boolean => 'closedBy' in HTMLDialogElement.prototype;

/** Those that are open and not modal, the last opened last. */
let openOnes: HTMLDialogElement[] = [];

/** Whether something lies over the page that the browser closes by the same Escape. */
const isCovered = (dialog: HTMLDialogElement): boolean =>
    [...document.querySelectorAll(':popover-open')].some(
        (box) => (box as HTMLElement).popover !== 'manual'
    ) || [...document.querySelectorAll('dialog:modal')].some((modal) => !modal.contains(dialog));

/** What the stand-in is told. */
export interface DialogClosedbySettings {
    /** What closes it: the prop, read at each event. */
    closedby: () => 'any' | 'closerequest' | 'none' | undefined;
    /** Asks the app, then closes it. */
    close: () => void;
}

/**
 * Closes a dialog that is not modal where the browser does not. The page is listened to only while
 * it is open.
 *
 * @param root - the dialog, as a template ref
 * @param settings - what closes it, and how
 * @returns call `follow` when it may have opened or closed
 */
export const useDialogClosedby = (
    root: Readonly<Ref<HTMLDialogElement | null>>,
    { closedby, close }: DialogClosedbySettings
): { follow: () => void } => {
    /** Set while it listens. */
    let dialog: HTMLDialogElement | null = null;

    let isPressedOutside = false;

    /** Outside of it, and not in another dialog, which may lie over it. */
    const isOutside = ({ target }: Event): boolean =>
        target instanceof Element &&
        dialog?.contains(target) === false &&
        target.closest('dialog') === null;

    const onKeydown = (event: KeyboardEvent): void => {
        if (!isUnusedEscape(event) || !dialog) return;
        const isAsked = closedby() === 'any' || closedby() === 'closerequest';
        if (!isAsked || openOnes.at(-1) !== dialog || isCovered(dialog)) return;
        // One Escape closes one dialog.
        event.preventDefault();
        close();
    };

    const onPointerdown = (event: PointerEvent): void => {
        isPressedOutside = isOutside(event);
    };

    const onClick = (event: MouseEvent): void => {
        // Both ends of the press: a text selection may end outside.
        const isMeant = isPressedOutside && isOutside(event);
        isPressedOutside = false;
        if (isMeant && closedby() === 'any') close();
    };

    const stopListening = (): void => {
        if (!dialog) return;
        document.removeEventListener('keydown', onKeydown);
        document.removeEventListener('pointerdown', onPointerdown, { capture: true });
        document.removeEventListener('click', onClick, { capture: true });
        openOnes = openOnes.filter((one) => one !== dialog);
        dialog = null;
    };

    const follow = (): void => {
        const box = root.value;
        if (!box?.open) {
            stopListening();
            return;
        }
        if (dialog || hasClosedBy() || box.matches(':modal')) return;
        dialog = box;
        openOnes.push(box);
        isPressedOutside = false;
        document.addEventListener('keydown', onKeydown);
        // As the browser: before the click does anything in the page.
        document.addEventListener('pointerdown', onPointerdown, { capture: true });
        document.addEventListener('click', onClick, { capture: true });
    };

    // It may be drawn open.
    onMounted(follow);

    onDeactivated(stopListening);

    onBeforeUnmount(stopListening);

    return { follow };
};
