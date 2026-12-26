/**
 * The types of `UiAnimationStatusCircle`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { UiAnimationStatusCircle } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiAnimationStatusCircle variant="filled" animate="hover" />,
    <UiAnimationStatusCircle variant="outlined" animate="active" />,
    <UiAnimationStatusCircle animate="always" />,
    <UiAnimationStatusCircle animate="once" />,
    <UiAnimationStatusCircle vars={{ duration: '1s', opacity: 0.3, 'main-color': '0 188 212' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such look
    <UiAnimationStatusCircle variant="tonal" />,
    // @ts-expect-error -- no such word
    <UiAnimationStatusCircle animate="pulse" />,
    // @ts-expect-error -- a role nobody declared
    <UiAnimationStatusCircle color="brand" />,
    // @ts-expect-error -- the status is written beside it
    <UiAnimationStatusCircle label="Online" />,
    // @ts-expect-error -- it follows the font size
    <UiAnimationStatusCircle vars={{ size: '2em' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiAnimationStatusCircle vars={{ 'main-color': '#00bcd4' }} />
];
