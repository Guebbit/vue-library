/**
 * The types of `UiButtonIconFocus`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run.
 */
import { UiButtonIconFocus, type UiButtonIconFocusProps } from '@guebbit/vue-ui';

/** What an app hands on. */
const bag: UiButtonIconFocusProps = { variant: 'plain', iconPlacement: 'start' };

/** Right. */
export const right = () => [
    <UiButtonIconFocus {...bag} />,
    <UiButtonIconFocus variant="filled" size="xs" shape="circular" elevation="flat" chip />,
    <UiButtonIconFocus iconPlacement="end" animate="always" color="primary" pressed />,
    <UiButtonIconFocus href="/x" target="_blank" current />,
    <UiButtonIconFocus to={{ name: 'home' }} />,
    <UiButtonIconFocus popovertarget="menu" type="submit" value="1" />,
    <UiButtonIconFocus vars={{ padding: '12px', 'main-color': '0 188 212' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- css-ui draws no tonal one
    <UiButtonIconFocus variant="tonal" />,
    // @ts-expect-error -- the label is what slides away: an icon alone is `UiButton`
    <UiButtonIconFocus iconOnly />,
    // @ts-expect-error -- label and icon have fixed places
    <UiButtonIconFocus column />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonIconFocus block />,
    // @ts-expect-error -- only `UiButton` has it
    <UiButtonIconFocus loading />,
    // @ts-expect-error -- the words are `start` and `end`
    <UiButtonIconFocus iconPlacement="left" />,
    // @ts-expect-error -- it never moves only once
    <UiButtonIconFocus animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiButtonIconFocus color="brand" />,
    // @ts-expect-error -- there is no tonal fill
    <UiButtonIconFocus vars={{ 'tonal-opacity': '12%' }} />,
    // @ts-expect-error -- a chip has no icon box here
    <UiButtonIconFocus vars={{ 'chip-icon-rotate': '10deg' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiButtonIconFocus vars={{ 'main-color': '#00bcd4' }} />
];
