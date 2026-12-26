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
        'docs/.vitepress/theme/index.ts',
        'docs/examples/**/*.vue',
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
    ignore: ['**/generated/**', 'tests/reference/**', 'tests/package/apps/**']
};

export default config;
