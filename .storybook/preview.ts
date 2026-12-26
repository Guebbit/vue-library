import type { Preview } from '@storybook/vue3-vite';
import { setup } from '@storybook/vue3-vite';
import { createMemoryHistory, createRouter } from 'vue-router';
import { readStart, wearTheme } from '../docs/.vitepress/theme/editor/worn.ts';
import { VueUiPlugin } from '../src/plugin.ts';
import '@guebbit/css-ui/dist/css-ui.css';
import '@guebbit/css-ui/dist/roles.css';
import '../docs/theme/roles.css';
import './preview.css';

setup(async (app) => {
    // For the examples with `to`: a router that never moves the page.
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: '/:any(.*)*', component: { render: () => null } }]
    });
    await router.push('/');
    // The plugin: a slot written by hand may use any of our components.
    app.use(router).use(VueUiPlugin);
});

// The script in the head has put the reader's theme on. Changed in a tab of the docs, it follows.
addEventListener('storage', () => {
    wearTheme(readStart());
});

/** https://storybook.js.org/docs/api/parameters */
const preview: Preview = {
    initialGlobals: { theme: 'light', role: 'brand', direction: 'ltr' },
    globalTypes: {
        theme: {
            description: 'Theme',
            toolbar: {
                icon: 'mirror',
                dynamicTitle: true,
                items: [
                    { value: 'light', title: 'Light' },
                    { value: 'dark', title: 'Dark' }
                ]
            }
        },
        role: {
            description: 'Colour role of the stage',
            toolbar: {
                icon: 'paintbrush',
                dynamicTitle: true,
                items: [
                    { value: 'brand', title: 'Brand' },
                    { value: 'none', title: 'No role' }
                ]
            }
        },
        direction: {
            description: 'Direction',
            toolbar: {
                icon: 'transfer',
                dynamicTitle: true,
                items: [
                    { value: 'ltr', title: 'Left to right' },
                    { value: 'rtl', title: 'Right to left' }
                ]
            }
        }
    },
    decorators: [
        (story, { globals, canvasElement }) => {
            document.documentElement.classList.toggle('dark', globals.theme === 'dark');
            canvasElement.classList.toggle('use-brand', globals.role === 'brand');
            canvasElement.dir = String(globals.direction);
            return story();
        }
    ],
    parameters: {
        layout: 'fullscreen',
        controls: { expanded: true, sort: 'none' },
        docs: { codePanel: true },
        a11y: {
            // As our own axe tests: tests/support/browser/axe.ts. Without `preload` a film holds a
            // story up for ten seconds.
            options: {
                rules: { 'heading-order': { enabled: false }, 'target-size': { enabled: true } },
                preload: { assets: ['cssom'] }
            }
        }
    }
};

export default preview;
