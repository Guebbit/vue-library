/**
 * The types of `UiAnimationScrollDownMouse`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiAnimationScrollDownMouse } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiAnimationScrollDownMouse />,
    <UiAnimationScrollDownMouse href="#next" label="Scroll down" chevron glyph="↓" />,
    <UiAnimationScrollDownMouse vars={{ 'outline-color': 'var(--on-surface)' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such word
    <UiAnimationScrollDownMouse animate="loop" />,
    // @ts-expect-error -- a hint never says "you are here"
    <UiAnimationScrollDownMouse current />,
    // @ts-expect-error -- css-ui says it draws nothing
    <UiAnimationScrollDownMouse vars={{ 'border-width': '1px' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiAnimationScrollDownMouse vars={{ 'main-color': '#036' }} />
];
