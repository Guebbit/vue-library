/**
 * Keeps the reader on the page: a link of an example leads nowhere, unless its target stands on the
 * same stage.
 *
 * @param event - a click on the stage; its `currentTarget` is the stage
 */
export const holdLink = (event: MouseEvent): void => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const address = event.target.closest('a[href], area[href]')?.getAttribute('href');
    if (address === null || address === undefined) return;
    const stage = event.currentTarget as Element;
    const isOnStage =
        address.length > 1 &&
        address.startsWith('#') &&
        stage.querySelector(`#${CSS.escape(address.slice(1))}`);
    if (!isOnStage) event.preventDefault();
};
