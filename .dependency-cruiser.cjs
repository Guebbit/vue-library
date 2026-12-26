/*
 * The graph rules — `npm run check:architecture`.
 *
 * No cycles: ESLint sees one file's own imports and nothing further, so a cycle (A -> B -> A)
 * passes every per-file rule and fails only in whichever order the module system initialises it,
 * as an `undefined` export at start-up, far from either file.
 *
 * The three layer rules repeat what `eslint.config.ts` says about the folders of `src`, because a
 * line comment can silence ESLint and nothing in a source file can silence this.
 */

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
    forbidden: [
        {
            name: 'no-circular',
            comment:
                'A cycle resolves to whatever the module system initialises first, so the symptom is an undefined export at start-up rather than an error at either file. Break it by moving the shared piece down to `src/internal` or `src/composables`.',
            severity: 'error',
            from: {},
            // `circular: true` over the RUNTIME graph only — see `options` below.
            to: { circular: true }
        },
        {
            name: 'fixture-is-private',
            comment: 'The fixture is a test double: nothing that ships may import it.',
            severity: 'error',
            from: { path: '^src/', pathNot: '^src/internal/fixture/' },
            to: { path: '^src/internal/fixture/' }
        },
        {
            name: 'internal-is-lowest',
            comment:
                '`src/internal` imports nothing above itself. The fixture counts as a component.',
            severity: 'error',
            from: { path: '^src/internal/', pathNot: '^src/internal/fixture/' },
            to: { path: '^src/', pathNot: '^src/internal/' }
        },
        {
            name: 'composables-below-components',
            comment:
                'A composable imports other composables and `src/internal`, never a component.',
            severity: 'error',
            from: { path: '^src/composables/' },
            to: { path: '^src/', pathNot: '^src/(internal|composables)/' }
        }
    ],
    options: {
        tsConfig: { fileName: 'tsconfig.src.json' },

        /*
         * The RUNTIME graph: `tsPreCompilationDeps` stays off. Turned on, the graph carries
         * `import type` edges, which TypeScript erases; a cycle closed by one cannot misorder
         * anything at start-up and cannot be fixed except by deleting a type import doing its job.
         */

        // `node_modules` is recorded but not cruised into: the rules need the edge, not the
        // package's own files.
        doNotFollow: { path: 'node_modules' }
    }
};
