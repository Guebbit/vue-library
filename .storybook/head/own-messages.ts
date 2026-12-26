/**
 * @module
 * The first script of both pages of Storybook, its frame and the page of a story: a message from
 * another site ends here. Storybook itself takes one from any page that frames or opens it, and a
 * message can fill a slot, which is compiled: a stranger's page could run a script in ours.
 */
addEventListener(
    'message',
    (event) => {
        if (event.origin !== location.origin) event.stopImmediatePropagation();
    },
    // Before every listener of the page, whenever that one is added.
    { capture: true }
);
