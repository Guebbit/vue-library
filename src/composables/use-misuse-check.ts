/**
 * @module
 * When the library looks for misuse: after mount and after each update of the component, never while
 * it renders and never on the server. One rule for every check of options and of the finished page.
 *
 * Two things warn elsewhere: a function that reads one value (`headingTag`, `dateParts`, `varStyle`)
 * where it reads it, and `useColorCheck`, which asks the browser for a style, only when the colour changes.
 */
import { onMounted, onUpdated } from 'vue';

declare const process: { env: { NODE_ENV?: string } };

/**
 * Runs a check that may `warn`. Not in production, where the check and its texts leave the bundle.
 *
 * @param check - reads props, or the page as it is now
 *
 * @example
 * useMisuseCheck(() => {
 *     if (props.glow && !props.animate) warn('UiButtonNeon', neverShows('`glow`'));
 * });
 */
export const useMisuseCheck = (check: () => void): void => {
    if (process.env.NODE_ENV === 'production') return;
    onMounted(check);
    onUpdated(check);
};
