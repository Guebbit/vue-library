/**
 * The types of `UiHighlightRollup` and of `highlightRollupHostClass`. Compiled by
 * `npm run type-check`, never run.
 */
import { highlightRollupHostClass, UiCard, UiHighlightRollup } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiHighlightRollup animate="hover" from="top-left" invert />,
    <UiHighlightRollup kind="doors" openOn="hover" vertical />,
    <UiHighlightRollup kind="mirror" as={UiCard} title="T" vars={{ opacity: 0.5 }} />,
    <UiHighlightRollup as="a" href="/x" target="_blank" animate="hover" />,
    <div class={highlightRollupHostClass({ kind: 'doors', animate: 'hover', openOn: 'active' })} />,
    <div class={highlightRollupHostClass({ kind: 'mirror', animate: 'always' })} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- css-ui's older name of `top-left`
    <UiHighlightRollup from="skew" />,
    // @ts-expect-error -- the word is `doors`
    <UiHighlightRollup kind="door" />,
    // @ts-expect-error -- the rollup has no `once`
    <UiHighlightRollup animate="once" />,
    // @ts-expect-error -- a colour is three numbers
    <UiHighlightRollup vars={{ 'main-color': '#00bcd4' }} />,
    // @ts-expect-error -- a private variable
    <UiHighlightRollup vars={{ ink: '0 0 0' }} />
];

/** One wrong thing each, for the function. */
export const wrongHosts = [
    // @ts-expect-error -- it says when
    highlightRollupHostClass({ kind: 'doors' }),
    // @ts-expect-error -- the fill answers to its own element alone
    highlightRollupHostClass({ kind: 'fill', animate: 'hover' }),
    // @ts-expect-error -- a mirror does not open
    highlightRollupHostClass({ kind: 'mirror', animate: 'hover', openOn: 'hover' }),
    // @ts-expect-error -- no `once` here either
    highlightRollupHostClass({ kind: 'doors', animate: 'once' })
];
