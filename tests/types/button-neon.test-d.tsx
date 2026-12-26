/**
 * The types of `UiButtonNeon`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiButtonNeon, type UiButtonNeonProps } from '@guebbit/vue-ui';

/** What an app hands on. */
const bag: UiButtonNeonProps = { variant: 'plain', calm: true };

/** Right. */
export const right = () => [
    <UiButtonNeon {...bag} />,
    <UiButtonNeon variant="outlined" size="xs" shape="circular" elevation="flat" column />,
    <UiButtonNeon glow animate="always" color="primary" pressed />,
    <UiButtonNeon iconOnly label="Star" />,
    <UiButtonNeon href="/x" target="_blank" current />,
    <UiButtonNeon to={{ name: 'home' }} />,
    <UiButtonNeon popovertarget="menu" type="submit" value="1" />,
    <UiButtonNeon vars={{ 'main-color': '0 188 212', 'animation-duration': '2s' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- it has no fill
    <UiButtonNeon variant="filled" />,
    // @ts-expect-error -- it has no fill
    <UiButtonNeon variant="tonal" />,
    // @ts-expect-error -- css-ui takes the box of a chip's icon for a line
    <UiButtonNeon chip />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonNeon block />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonNeon loading />,
    // @ts-expect-error -- it never moves only once
    <UiButtonNeon animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiButtonNeon color="brand" />,
    // @ts-expect-error -- a colour is three numbers
    <UiButtonNeon vars={{ 'main-color': '#00bcd4' }} />,
    // @ts-expect-error -- there is no tonal fill
    <UiButtonNeon vars={{ 'tonal-opacity': '12%' }} />,
    // @ts-expect-error -- there is no chip
    <UiButtonNeon vars={{ 'chip-padding': '4px' }} />
];
