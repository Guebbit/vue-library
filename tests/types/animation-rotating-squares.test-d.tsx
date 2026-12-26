/**
 * The types of `UiAnimationRotatingSquares`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiAnimationRotatingSquares } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiAnimationRotatingSquares animate="hover" />,
    <UiAnimationRotatingSquares animate="active" />,
    <UiAnimationRotatingSquares animate="once" />,
    <UiAnimationRotatingSquares vars={{ 'main-background': 'transparent' }} />,
    <UiAnimationRotatingSquares vars={{ 'main-background': '#fff' }} />,
    <UiAnimationRotatingSquares vars={{ 'main-background': 'rgb(var(--surface))' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- unset already turns without end
    <UiAnimationRotatingSquares animate="always" />,
    // @ts-expect-error -- a role nobody declared
    <UiAnimationRotatingSquares color="brand" />,
    // @ts-expect-error -- a size is in `vars`
    <UiAnimationRotatingSquares size="lg" />,
    // @ts-expect-error -- this one is a whole colour
    <UiAnimationRotatingSquares vars={{ 'main-background': '255 255 255' }} />,
    // @ts-expect-error -- and this one three numbers
    <UiAnimationRotatingSquares vars={{ 'main-color': '#00bcd4' }} />,
    // @ts-expect-error -- a length needs its unit
    <UiAnimationRotatingSquares vars={{ size: 80 }} />
];
