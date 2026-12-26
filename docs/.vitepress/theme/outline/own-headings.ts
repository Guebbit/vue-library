/**
 * @module
 * VitePress's reader of a page's headings, without those a live example or the picture on a card
 * draws: the title of a dialog has an `id`, and VitePress would list it in "On this page". `config.ts` puts this file in the place
 * of VitePress's own.
 *
 * That one is imported with its `.js`, which the exchange in `config.ts` does not match.
 */
import {
    getHeaders as getEveryHeading,
    resolveHeaders
} from 'vitepress/dist/client/theme-default/composables/outline.js';

export {
    resolveTitle,
    useActiveAnchor
} from 'vitepress/dist/client/theme-default/composables/outline.js';

/** A heading as VitePress lists it. */
type Heading = ReturnType<typeof getEveryHeading>[number];

/** Which levels to list: `[2, 3]`, one level, `'deep'`, or none with `false`. */
type Levels = Parameters<typeof getEveryHeading>[0];

/** A tree of headings as one list, in the order of the page. */
const flatten = (headings: readonly Heading[]): Heading[] =>
    headings.flatMap((heading) => [heading, ...flatten(heading.children ?? [])]);

/** Where live components are drawn: a demo, a playground, the picture on a component's card. */
const DRAWN = '.demo-live, .overview-preview';

/**
 * The headings of the page itself, as the tree "On this page" draws.
 *
 * @param levels - the levels to list
 */
export const getHeaders = (levels: Levels): Heading[] =>
    resolveHeaders(
        flatten(getEveryHeading([1, 6])).filter(({ element }) => !element.closest(DRAWN)),
        levels
    );
