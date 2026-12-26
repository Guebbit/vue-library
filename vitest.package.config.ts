/**
 * Vitest configuration of the package tests (`npm run test:package`): what an app gets when it
 * installs the packed library. No alias to `src` here, on purpose.
 */
import { defineConfig } from 'vitest/config';

/** https://vitest.dev/config/ */
export default defineConfig({
    test: {
        environment: 'node',
        globalSetup: ['tests/package/pack.setup.ts'],
        include: ['tests/package/*.spec.ts'],
        // Specs start Node and, later, whole app builds.
        testTimeout: 60_000
    }
});
