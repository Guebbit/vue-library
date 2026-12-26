/**
 * @module
 * Shows components as they are under the pointer, without a pointer: a reader on a phone has none,
 * and six tiles at once need six.
 */

/** css-ui's classes that wait for the pointer: `animate-on-hover`, `border-left-on-hover`. */
const ON_HOVER = /(?:^|-)on-hover$/;

/** The elements that have one. */
const waitingIn = (container: Element): Element[] =>
    [...container.querySelectorAll('[class*="on-hover"]')].filter(({ classList }) =>
        [...classList].some((name) => ON_HOVER.test(name))
    );

/**
 * Whether anything in it waits for the pointer, however its source says so.
 *
 * @param container - the components are in it
 */
export const canEngage = (container: Element): boolean => waitingIn(container).length > 0;

/**
 * Turns every class that waits for the pointer into its twin that answers to `active`, and writes
 * `active` beside it.
 *
 * @param container - the components are in it
 * @returns takes all of it back
 */
export const engage = (container: Element): (() => void) => {
    const changes = waitingIn(container).map((element) => {
        const removed = [...element.classList].filter((name) => ON_HOVER.test(name));
        const added = [
            ...removed.map((name) => name.replace(/on-hover$/, 'on-active')),
            'active'
        ].filter((name) => !element.classList.contains(name));
        element.classList.remove(...removed);
        element.classList.add(...added);
        return { element, removed, added };
    });
    return () => {
        for (const { element, removed, added } of changes) {
            element.classList.remove(...added);
            element.classList.add(...removed);
        }
    };
};
