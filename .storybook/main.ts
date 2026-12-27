import process from 'node:process';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/vue3-vite';
import vue from '@vitejs/plugin-vue';
import { mergeConfig } from 'vite';
import { basePictures } from '../scripts/docs/base-pictures.ts';
import { exampleRegions } from '../scripts/docs/examples/plugin.ts';
import { buildHeadScript, READER_THEME } from '../scripts/docs/head-script.ts';
import { sourceAlias, vueJsx } from '../vite.shared.ts';
import { compareStories, docsPages, pageIndexer } from './docs-pages.ts';

/** css-ui's pictures, copied with its examples and served at its own addresses, `/art/…`. */
const PICTURES = fileURLToPath(new URL('../tests/reference/css-ui/public', import.meta.url));

const inHead = async (file: string): Promise<string> =>
    `<script>${await buildHeadScript(file)}</script>`;

/** Only our own pages talk to Storybook, in development too: its frame and its stories have one address. */
const ownMessages = await inHead('.storybook/head/own-messages.ts');

/** Built, we have the address of the docs: a story wears the theme the reader has kept there. */
const readerTheme = await inHead(READER_THEME);

/**
 * Every story is a `<Demo>` or a `<Playground>` of a page: nobody writes one here (`docs-pages.ts`).
 * https://storybook.js.org/docs/api/main-config/main-config
 */
const config: StorybookConfig = {
    framework: {
        name: '@storybook/vue3-vite',
        // eslint-disable-next-line @typescript-eslint/no-deprecated -- without it Storybook 11 reads every component; version 12 has no such option
        options: { docgen: false }
    },
    stories: ['../docs/@(components|recipes|guide)/*.md'],
    experimental_indexers: (existing = []) => [...existing, pageIndexer],
    storySorts: [compareStories],
    addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
    staticDirs: [PICTURES],
    managerHead: (head) => `${ownMessages}${head}`,
    previewHead: (head) => `${ownMessages}${head}${readerTheme}`,
    core: { disableTelemetry: true, disableWhatsNewNotifications: true },
    // The controls come from our own API data: no second reading of the types.
    features: {
        docgenServer: false,
        backgrounds: false,
        interactions: false,
        sidebarOnboardingChecklist: false,
        developmentModeForBuild: true
    },
    viteFinal: (config, { configType }) =>
        mergeConfig(config, {
            // Built, we lie in the folder `storybook/` of the docs. An address of its own, not Storybook's
            // `./`: a picture in a css variable is looked for from the stylesheet.
            ...(configType === 'PRODUCTION' && {
                base: `${process.env.BASE_PATH ?? ''}/storybook/`
            }),
            // Storybook serves and copies them (`staticDirs`); this only lets Vite find an `<img src>`.
            publicDir: PICTURES,
            resolve: { alias: sourceAlias },
            plugins: [
                docsPages(),
                exampleRegions(),
                vue({ template: { compilerOptions: { whitespace: 'preserve' } } }),
                vueJsx(),
                basePictures(PICTURES)
            ],
            build: {
                copyPublicDir: false,
                // The direction switch sets `dir` alone: docs/guide/theming.md, "Right to left".
                cssTarget: ['chrome120', 'edge120', 'firefox114', 'safari16.4'],
                chunkSizeWarningLimit: 2000
            }
        })
};

export default config;
