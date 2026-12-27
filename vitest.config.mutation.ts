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
            exclude: [
                // They test `scripts/`, which is not mutated, or read the source as text, which is not
                // what is written once it holds the mutants: a false red would stop the first run.
                'tests/unit/scripts/**',
                'tests/contract/**',
                // They change `process.env.TZ`, and Stryker runs Vitest in threads, which have none.
                'tests/unit/components/{card-calendar,list-opening-hours,panel-timeline-tree}.spec.tsx'
            ]
        }
    })
);
