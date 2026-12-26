/**
 * @module
 * The site's theme: VitePress's own, css-ui whole, and the parts of a component's page.
 * https://vitepress.dev/guide/custom-theme
 *
 * The order of the style sheets decides who wins: VitePress, css-ui, its roles, our values for
 * them, the site. css-ui's `reset` is left out: it would restyle VitePress.
 */
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import '@guebbit/css-ui/dist/css-ui.css';
import '@guebbit/css-ui/dist/roles.css';
import '../../theme/roles.css';
import './site.css';
import ComponentCatalog from './catalog/component-catalog.vue';
import SourceCode from './code/source-code.vue';
import LiveDemo from './demo/demo.vue';
import ThemeNotice from './editor/theme-notice.vue';
import PageIntro from './page/page-intro.vue';
import LivePlayground from './playground/playground.vue';
import RelatedComponents from './relations/related-components.vue';

const theme: Theme = {
    // `extends`, not a spread: VitePress's own `enhanceApp` still runs.
    extends: DefaultTheme,
    // https://vitepress.dev/guide/extending-default-theme#layout-slots
    // The line about the theme lies over the page, and comes last in it: "Skip to content" stays first.
    Layout: () => h(DefaultTheme.Layout, null, { 'layout-bottom': () => h(ThemeNotice) }),
    async enhanceApp({ app }) {
        // For the examples with `to`: a router beside VitePress's, that never moves the page.
        const router = createRouter({
            history: createMemoryHistory(),
            routes: [{ path: '/:any(.*)*', component: { render: () => null } }]
        });
        await router.push('/');
        app.use(router);

        // What the Markdown step writes in a page, and the catalogue of the home page.
        app.component('LiveDemo', LiveDemo);
        app.component('LivePlayground', LivePlayground);
        app.component('PageIntro', PageIntro);
        app.component('RelatedComponents', RelatedComponents);
        app.component('SourceCode', SourceCode);
        app.component('ComponentCatalog', ComponentCatalog);
    }
};

export default theme;
