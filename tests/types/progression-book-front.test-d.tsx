/**
 * The types of `UiProgressionBookFront`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiProgressionBookFront } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiProgressionBookFront />,
    <UiProgressionBookFront animate="hover" />,
    <UiProgressionBookFront animate="active" />,
    <UiProgressionBookFront animate="always" />,
    <UiProgressionBookFront animate="once" />,
    <UiProgressionBookFront vars={{ size: '48px', 'shadow-color-opacity': 0.2 }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such word
    <UiProgressionBookFront animate="loop" />,
    // @ts-expect-error -- a role nobody declared
    <UiProgressionBookFront color="brand" />,
    // @ts-expect-error -- a length needs its unit
    <UiProgressionBookFront vars={{ size: 48 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiProgressionBookFront vars={{ 'main-color': '#ff9800' }} />
];
