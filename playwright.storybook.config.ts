import { defineConfig, devices } from '@playwright/test';

/** Where the built Storybook is served. */
const PORT = Number(process.env.STORYBOOK_PORT || 4337);

/** What `npm run docs:build` writes. Storybook is in its folder `storybook/`. */
const SITE = 'docs/.vitepress/dist';

/**
 * The smoke test of Storybook: every story draws and says nothing in the console. Looks, axe and the
 * keyboard are tested on the examples themselves (`playwright.config.ts`).
 * https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
    testDir: 'tests/storybook',
    outputDir: 'test-results/storybook',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    reporter: 'list',
    use: {
        ...devices['Desktop Chrome'],
        baseURL: `http://127.0.0.1:${PORT}/storybook/`,
        trace: process.env.CI ? 'retain-on-failure' : 'off'
    },
    webServer: {
        command: `vite preview --host 127.0.0.1 --port ${PORT} --strictPort --outDir ${SITE}`,
        url: `http://127.0.0.1:${PORT}/storybook/index.json`
    }
});
