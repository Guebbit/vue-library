import type { KnipConfig } from 'knip';

/**
 * knip: lists unused files, exports and dependencies by walking imports from the entry points.
 * https://knip.dev/reference/configuration
 *
 * Read by a person (`npm run audit:unused`), never by a gate. This file only states what knip
 * cannot see on its own; everything it then reports is a candidate, not a verdict.
 */
const config: KnipConfig = {
    // Entry points on top of the ones knip's plugins find from package.json, Vite and ESLint.
    entry: [
        // Public surface, unused here on purpose.
        'src/*.ts',
        'src/components/*/index.ts',
        // Run by their runners, never imported.
        'tests/**/*.{ts,tsx}',
        'scripts/**/*.{ts,mts}',
        // Reached by VitePress's own path and by glob.
        'docs/examples/**/*.vue',
        // Read by `scripts/css-ui/drift.ts` and by the comparison with css-ui, from each folder.
        'docs/examples/*/exceptions.ts',
        'src/components/*/left-out.ts',
        // Checked by the type tests, which list the folder.
        'tests/types/**/*.template.vue',
        // Imported by the modules .storybook/docs-pages.ts writes.
        '.storybook/runtime/*.ts',
        // Built by their path into a script of the head, taken by an alias, imported by a page.
        '.storybook/head/*.ts',
        'docs/.vitepress/theme/editor/{head.ts,theme-editor.vue}',
        'docs/.vitepress/theme/outline/own-headings.ts'
    ],
    // Storybook's own frame brings it: https://storybook.js.org/docs/addons/writing-addons
    ignoreDependencies: ['react'],
    // knip reports on what we write, not on what we generate or copy.
    ignore: ['**/generated/**', 'tests/package/apps/**'],
    // `Ui<Name>Raw`, the component before its cast: `scripts/docs/api/read.ts` asks for it by name.
    ignoreIssues: { 'src/components/*/Ui*.tsx': ['exports'] }
};

export default config;
