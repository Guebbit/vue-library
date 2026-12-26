/**
 * @module
 * The app an example runs in, the same in Node and in the browser page.
 */
import { type App, type Component, createApp } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

/**
 * Puts an example into an app with a router that knows every address, and waits until the router
 * is at rest, so that nothing changes after the first drawing.
 *
 * @param component - the example
 * @param props - what a playground is given
 * @param create - `createSSRApp` for html
 */
export const createExampleApp = async (
    component: Component,
    props: Record<string, unknown> = {},
    create: typeof createApp = createApp
): Promise<App> => {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: '/:any(.*)*', component: { render: () => null } }]
    });
    await router.push('/');
    return create(component, props).use(router);
};
