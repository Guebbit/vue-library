/**
 * The types of `UiAnimationRaindropConcentric`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiAnimationRaindropConcentric pattern="drift" animate="once" style={{ top: '50%' }} />,
    <UiAnimationRaindropConcentric pattern="even" animate="hover" />,
    <UiAnimationRaindropConcentric pattern="irregular" animate="always" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such pattern
    <UiAnimationRaindropConcentric pattern="ripple" />,
    // @ts-expect-error -- the prop is `pattern`
    <UiAnimationRaindropConcentric variant="drift" />,
    // @ts-expect-error -- no such word
    <UiAnimationRaindropConcentric animate="loop" />,
    // @ts-expect-error -- it is decoration
    <UiAnimationRaindropConcentric label="Loading" />,
    // @ts-expect-error -- a role nobody declared
    <UiAnimationRaindropConcentric color="brand" />,
    // @ts-expect-error -- a length needs its unit
    <UiAnimationRaindropConcentric vars={{ size: 40 }} />
];
