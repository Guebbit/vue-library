/**
 * Vitest configuration: the unit suite (`tests/unit`) and the comparison with css-ui (`tests/contract`).
 *
 * Anything that needs a real browser is Playwright's (`playwright.config.ts`); the packed package
 * has a config of its own (`vitest.package.config.ts`).
 *
 * Vitest does NOT type-check: the transform strips types unread. `npm run type-check` is the check.
 */
import vue from '@vitejs/plugin-vue';
import { configDefaults, defineConfig } from 'vitest/config';
import { exampleRegions } from './scripts/docs/examples/plugin.ts';
import { commitSeed } from './tests/support/unit/order-seed.ts';
import { sourceAlias, vueJsx } from './vite.shared.ts';

/** https://vitest.dev/config/ */
export default defineConfig({
    resolve: { alias: sourceAlias },
    // The first two are for the examples: the components themselves are `.tsx`.
    plugins: [
        exampleRegions({ style: 'apart' }),
        // A picture's address in an example is compared as css-ui wrote it, not imported as a file.
        vue({ template: { transformAssetUrls: false } }),
        vueJsx()
    ],
    test: {
        environment: 'jsdom',
        setupFiles: ['tests/support/unit/setup.ts'],
        // Every run shuffles the files and the tests inside them, by a seed taken from the commit
        // and printed first. https://vitest.dev/config/sequence
        sequence: { shuffle: true, seed: commitSeed() },
        globalSetup: ['tests/support/unit/order-seed.ts'],
        // Vitest sizes its pool from the CPU count, each worker a full jsdom. Two is plenty for the
        // pre-commit path; `VITEST_MAX_WORKERS` overrides. https://vitest.dev/config/maxworkers
        maxWorkers: 2,
        // Node's own `localStorage` global is `undefined` without a file, and being there keeps
        // jsdom's from being installed. https://nodejs.org/api/cli.html#--no-experimental-webstorage
        execArgv: ['--no-experimental-webstorage'],
        // Each of these runs BEFORE every test, so a spy or stub made at module scope or in
        // `beforeAll` is undone before the first test: create them in `beforeEach`.
        // No spec needs its own cleanup call.
        // https://vitest.dev/config/mockreset
        // https://vitest.dev/config/restoremocks
        mockReset: true,
        restoreMocks: true,
        unstubEnvs: true,
        unstubGlobals: true,
        // Vitest's 5 s default is tuned for a developer's machine; a CI runner is 3-5x slower.
        testTimeout: 15_000,
        include: ['tests/unit/**/*.spec.{ts,tsx}', 'tests/contract/**/*.spec.{ts,tsx}'],
        exclude: configDefaults.exclude
    }
});
