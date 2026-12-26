/** The types of `UiHighlightBelt`. Compiled by `npm run type-check`, never run. */
import { UiHighlightBelt } from '@guebbit/vue-ui';

/** A list that cannot change. */
const bends = ['top-left', 'bottom-right'] as const;

/** Right. */
export const right = () => [
    <UiHighlightBelt bend="top" color="primary" />,
    <UiHighlightBelt bend={bends} />,
    <UiHighlightBelt vars={{ 'fold-color': '#036' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- an end alone is no fold
    <UiHighlightBelt bend="left" />,
    // @ts-expect-error -- nor in a list
    <UiHighlightBelt bend={['top', 'left']} />,
    // @ts-expect-error -- a role nobody declared
    <UiHighlightBelt color="pink" />,
    // @ts-expect-error -- the folds take a whole colour
    <UiHighlightBelt vars={{ 'fold-color': '0 51 102' }} />,
    // @ts-expect-error -- the belt takes three numbers
    <UiHighlightBelt vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- css-ui works it out itself
    <UiHighlightBelt vars={{ translate: '0' }} />,
    // @ts-expect-error -- the belt does not move
    <UiHighlightBelt animate="hover" />
];
