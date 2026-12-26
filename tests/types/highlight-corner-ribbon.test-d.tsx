/** The types of `UiHighlightCornerRibbon`. Compiled by `npm run type-check`, never run. */
import { UiHighlightCornerRibbon } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiHighlightCornerRibbon corner="top-left" />,
    <UiHighlightCornerRibbon corner="top-right" size="md" />,
    <UiHighlightCornerRibbon corner="bottom-left" size="sm" title="New in May" />,
    <UiHighlightCornerRibbon corner="bottom-right" vars={{ 'fold-color': '#036' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- it needs a corner
    <UiHighlightCornerRibbon />,
    // @ts-expect-error -- an edge is no corner
    <UiHighlightCornerRibbon corner="top" />,
    // @ts-expect-error -- css-ui draws two sizes
    <UiHighlightCornerRibbon corner="top-left" size="lg" />,
    // @ts-expect-error -- the ribbon does not move
    <UiHighlightCornerRibbon corner="top-left" animate="hover" />,
    // @ts-expect-error -- the folds take a whole colour
    <UiHighlightCornerRibbon corner="top-left" vars={{ 'fold-color': '0 51 102' }} />,
    // @ts-expect-error -- the band takes three numbers
    <UiHighlightCornerRibbon corner="top-left" vars={{ 'main-color': '#036' }} />
];
