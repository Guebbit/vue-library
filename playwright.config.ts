import { defineConfig } from '@playwright/test';
import { createProjects } from './tests/support/browser/projects';
import { checkServers, createServers } from './tests/support/browser/servers';

// Every worker loads this file too, when the servers are already up.
if (process.env.TEST_WORKER_INDEX === undefined) await checkServers(process.env);

/**
 * Browser tests: styles, pixels, axe and the keyboard, in the three engines. Which browser runs what
 * and the `VISUAL_…` variables: `tests/support/browser/projects.ts`.
 * https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
    testDir: 'tests/browser',
    outputDir: 'test-results',
    fullyParallel: true,
    // A committed `test.only` would silently drop every other test.
    forbidOnly: Boolean(process.env.CI),
    reporter: [
        ['list'],
        ['html', { open: 'never', outputFolder: 'playwright-report' }],
        ['./tests/support/browser/left-out-reporter.ts']
    ],
    // A red test in CI cannot be looked at again here. It takes a fifth more time.
    use: { trace: process.env.CI ? 'retain-on-failure' : 'off' },
    projects: createProjects(process.env),
    webServer: createServers(process.env, process.argv)
});
