/**
 * @module
 * `@guebbit/vue-ui/plugin`: every component registered in the app at once. It brings them all into
 * the bundle; named imports or the resolver bring only the used ones.
 */
import type { App, Component, Plugin } from 'vue';
import { componentMap } from './generated/component-map';
import * as entries from './generated/components';

/** The components by any name: with none yet, the module's own type has no key. */
const components: Readonly<Record<string, Component>> = entries;

/**
 * Registers every component under its own name.
 *
 * @example createApp(Root).use(VueUiPlugin)
 */
export const VueUiPlugin: Plugin<[]> = {
    /**
     *
     */
    install: (app: App) => {
        for (const name of Object.keys(componentMap)) app.component(name, components[name]);
    }
};
