/**
 * @module
 * Finds a link or a control inside a link or a button. HTML forbids it: the browser takes the two
 * apart in server html, and a keyboard or screen reader user cannot tell them from each other.
 */
import type { Ref } from 'vue';
import type { RootState } from '../internal/links';
import { warn } from '../internal/warn';
import { holdsControl } from '../internal/warning-texts';
import { useMisuseCheck } from './use-misuse-check';

/** What a link or a button may not hold. */
const CONTROLS = 'a[href], button, input:not([type="hidden"]), select, textarea, summary';

/**
 * Warns once when a root that is a link or a button holds another link or control.
 *
 * @param component - the component's Vue name
 * @param element - the link or the button; it does not count itself
 * @param root - what `useRoot` decided
 */
export const useNestedControlCheck = (
    component: string,
    element: Readonly<Ref<HTMLElement | null>>,
    root: Readonly<Ref<RootState>>
): void => {
    useMisuseCheck(() => {
        const { control } = root.value;
        if (control && element.value?.querySelector(CONTROLS))
            warn(component, holdsControl(control));
    });
};
