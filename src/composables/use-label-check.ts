/**
 * @module
 * Finds a component without a name, where the name is a prop or an attribute and never the words
 * inside. The types ask for one too, but a text from JavaScript or from a server may be empty.
 */
import type { Ref } from 'vue';
import { warn } from '../internal/warn';
import { useMisuseCheck } from './use-misuse-check';

/** Whether an element has a name of its own: `aria-label` or `aria-labelledby`, not blank. */
export const isLabelled = (element: Element | null | undefined): boolean =>
    ['aria-label', 'aria-labelledby'].some((attribute) => element?.getAttribute(attribute)?.trim());

/**
 * Warns while nothing names the element. It reads the page, so an `aria-labelledby` of the app
 * counts as much as our `label`.
 *
 * @param component - the component's Vue name
 * @param element - the one that carries the name
 * @param advice - what to do, in the component's own words
 *
 * @example useLabelCheck('UiPanelWall', element, 'needs a `label`: the name of the wall.');
 */
export const useLabelCheck = (
    component: string,
    element: Readonly<Ref<Element | null>>,
    advice: string
): void => {
    useMisuseCheck(() => {
        if (!isLabelled(element.value)) warn(component, advice);
    });
};
