/**
 * The types of `UiAnimationTrapezoid` and of `animationTrapezoidHostClass`. Compiled by
 * `npm run type-check`, never run.
 */
import { animationTrapezoidHostClass, UiAnimationTrapezoid } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiAnimationTrapezoid />,
    <UiAnimationTrapezoid variant="outlined" animate="active" active color="primary" />,
    <UiAnimationTrapezoid vars={{ 'main-color': 'var(--on-main-color)', opacity: 0.5 }} />,
    <div class={animationTrapezoidHostClass({ animate: 'hover' })} />,
    <div class={animationTrapezoidHostClass({ animate: 'always', color: 'primary' })} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- css-ui draws a fill and a line
    <UiAnimationTrapezoid variant="tonal" />,
    // @ts-expect-error -- the shape has no `once`
    <UiAnimationTrapezoid animate="once" />,
    // @ts-expect-error -- a role of the app, not declared here
    <UiAnimationTrapezoid color="brand" />,
    // @ts-expect-error -- a size is a number
    <UiAnimationTrapezoid vars={{ 'transform-scale': '1.2' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiAnimationTrapezoid vars={{ 'main-color': '#f44336' }} />,
    // @ts-expect-error -- there is no text in the shape
    <UiAnimationTrapezoid vars={{ 'on-main-color': '0 0 0' }} />
];

/** One wrong thing each, for the function. */
export const wrongHosts = [
    // @ts-expect-error -- no `once` here either
    animationTrapezoidHostClass({ animate: 'once' }),
    // @ts-expect-error -- it says when
    animationTrapezoidHostClass({ color: 'primary' }),
    // @ts-expect-error -- a role of the app, not declared here
    animationTrapezoidHostClass({ animate: 'hover', color: 'brand' })
];
