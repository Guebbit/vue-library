/**
 * The types of `UiProgressionBookSide`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiProgressionBookSide } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiProgressionBookSide animate="hover" />,
    <UiProgressionBookSide animate="active" />,
    <UiProgressionBookSide animate="always" />,
    <UiProgressionBookSide animate="once" />,
    <UiProgressionBookSide vars={{ size: '64px', 'main-color-opacity': 0.5 }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such word
    <UiProgressionBookSide animate="loop" />,
    // @ts-expect-error -- a role nobody declared
    <UiProgressionBookSide color="brand" />,
    // @ts-expect-error -- a length needs its unit
    <UiProgressionBookSide vars={{ size: 64 }} />,
    // @ts-expect-error -- no variable of this one
    <UiProgressionBookSide vars={{ margin: '8px' }} />
];
