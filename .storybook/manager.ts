/**
 * @module
 * Storybook's own frame: the way back to the docs, and from a story to its page.
 * https://storybook.js.org/docs/addons/writing-addons
 */
import { createElement } from 'react';
import { Button } from 'storybook/internal/components';
import { addons, types, useStorybookState } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

/** Built, we lie in the folder `storybook/` of the docs; while developing, they are on the port of `docs:dev:site`. */
const DOCS =
    (globalThis as { CONFIG_TYPE?: string }).CONFIG_TYPE === 'DEVELOPMENT'
        ? `${location.protocol}//${location.hostname}:8084/`
        : new URL('../', location.href.replace(/[?#].*$/, '')).href;

addons.setConfig({
    theme: create({
        base: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
        brandTitle: '← vue-ui docs',
        brandUrl: DOCS,
        brandTarget: '_self'
    })
});

const DocsLink = () => {
    const { index, storyId } = useStorybookState();
    const story = index?.[storyId] as { importPath?: string } | undefined;
    const page = /docs\/(.+)\.md$/.exec(story?.importPath ?? '')?.[1];
    return page
        ? createElement(
              Button,
              { asChild: true, variant: 'ghost', size: 'small', ariaLabel: false },
              createElement('a', { href: `${DOCS}${page}.html` }, 'Read the docs')
          )
        : null;
};

addons.register('vue-ui/docs', () => {
    addons.add('vue-ui/docs/link', {
        type: types.TOOL,
        title: 'Read the docs',
        match: ({ viewMode }) => viewMode === 'story',
        render: () => createElement(DocsLink)
    });
});
