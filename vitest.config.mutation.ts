import { defineConfig, mergeConfig } from 'vitest/config';
import baseConfig from './vitest.config.ts';

/**
 * Vitest config used only by Stryker (`npm run test:mutation`): a thin override, so the mutation run
 * and the normal run stay the same run. `mergeConfig` appends to lists and replaces single values.
 */
export default mergeConfig(
    baseConfig,
    defineConfig({
        test: {
            // The parallelism is Stryker's: it runs `concurrency` whole Vitests at once, and each
            // with a pool of its own would multiply the two numbers.
            maxWorkers: 1,
            fileParallelism: false,
            // They test `scripts/`, which is not mutated, against the real repo, which the sandbox
            // is not: no mutant to kill, and a false red would stop the dry run.
            exclude: ['tests/unit/scripts/**']
        }
    })
);
