/**
 * The types of `UiAnimationScrollDownArrow`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiAnimationScrollDownArrow } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiAnimationScrollDownArrow />,
    <UiAnimationScrollDownArrow href="#next" animate="hover">
        Scroll down
    </UiAnimationScrollDownArrow>,
    <UiAnimationScrollDownArrow href="#next" label="Scroll down" target="_blank" />,
    <UiAnimationScrollDownArrow vars={{ 'main-color': 'var(--on-surface)' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such word
    <UiAnimationScrollDownArrow animate="loop" />,
    // @ts-expect-error -- a hint never says "you are here"
    <UiAnimationScrollDownArrow current />,
    // @ts-expect-error -- that is the mouse
    <UiAnimationScrollDownArrow chevron />,
    // @ts-expect-error -- a length needs its unit
    <UiAnimationScrollDownArrow vars={{ size: 40 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiAnimationScrollDownArrow vars={{ 'main-color': '#036' }} />
];
