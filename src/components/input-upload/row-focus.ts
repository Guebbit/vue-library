/**
 * @module
 * Keeps the keyboard in the list when the focused button goes away: with its row, or because the
 * state of the row has other buttons. Without this the focus falls back to the top of the page.
 */
import { onBeforeUpdate, onUpdated, type Ref } from 'vue';

/** The last button of a row: Stop or Remove. */
const lastButton = (row: Element | undefined): HTMLElement | undefined =>
    [...(row?.querySelectorAll('button') ?? [])].at(-1);

/**
 * Moves a lost focus to the last button of the same row, else of the row now in its place, else of
 * the last row, else to the list itself. It never takes the focus from elsewhere.
 *
 * @param list - the element whose children are the rows
 */
export const useRowFocus = (list: Readonly<Ref<HTMLElement | null>>): void => {
    /** The element with the focus; in a shadow root, that root's. */
    const focused = (): Element | null | undefined =>
        (list.value?.getRootNode() as Document | ShadowRoot | undefined)?.activeElement;

    let lost: { element: Element; row: Element; place: number } | undefined;

    onBeforeUpdate(() => {
        const element = focused();
        const rows = [...(list.value?.children ?? [])];
        const place = rows.findIndex((row) => row.contains(element ?? null));
        const row = place === -1 ? undefined : rows.at(place);
        lost = element && row ? { element, row, place } : undefined;
    });

    onUpdated(() => {
        const element = list.value;
        if (!element || !lost || lost.element.isConnected) return;
        const now = focused();
        // The app gave it a place of its own in the same update.
        if (now && now !== document.body) return;
        const rows = [...element.children];
        const sameRow = lost.row.isConnected ? lost.row : undefined;
        const next = lastButton(sameRow ?? rows.at(lost.place) ?? rows.at(-1));
        if (next) {
            next.focus();
            return;
        }
        if (!element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '-1');
            element.addEventListener(
                'blur',
                () => {
                    element.removeAttribute('tabindex');
                },
                { once: true }
            );
        }
        element.focus();
    });
};
