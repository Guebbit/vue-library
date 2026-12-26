/**
 * @module
 * A component as a server sends it, then woken up in the page.
 */
import { flushPromises } from '@vue/test-utils';
import { type App, type Component, createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';

/** What `hydrate` gives. */
interface Hydrated {
    /** What the server wrote. */
    html: string;
    /** The element in the page that holds it. */
    place: HTMLElement;
    unmount: () => void;
}

/**
 * Renders on the server, puts the html in the page and hydrates it. A `[Vue warn]`, a mismatch
 * included, fails the spec by itself: `setup.ts`.
 *
 * @param root - the component
 * @param prepare - gives both apps what they need, such as a router
 */
export const hydrate = async (
    root: Component,
    prepare: (app: App) => void = () => undefined
): Promise<Hydrated> => {
    const sent = createSSRApp(root);
    prepare(sent);
    const html = await renderToString(sent);
    const place = document.createElement('div');
    place.innerHTML = html;
    document.body.append(place);
    const app = createSSRApp(root);
    prepare(app);
    app.mount(place);
    await flushPromises();
    return {
        html,
        place,
        unmount: () => {
            app.unmount();
            place.remove();
        }
    };
};
