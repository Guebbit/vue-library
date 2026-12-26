/**
 * The types of `UiText`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiText } from '@guebbit/vue-ui';

/** Data that may not be there yet. */
declare const address: string | undefined;

/** Right. */
export const right = () => [
    <UiText as="span" animate="hover" iconPlacement="start" column color="primary" />,
    <UiText as="button" animate="active" active squeeze type="submit" />,
    <UiText href={address} animate="always" iconPlacement="end" target="_blank" current />,
    <UiText to={{ name: 'home' }} disabled />,
    <UiText vars={{ 'active-scale': 1.5, 'main-color': '0 188 212', gap: '1em' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- a text, a link or a button
    <UiText as="div" />,
    // @ts-expect-error -- css-ui's Text has no `once`
    <UiText animate="once" />,
    // @ts-expect-error -- the words are `start` and `end`
    <UiText iconPlacement="left" />,
    // @ts-expect-error -- yes or no
    <UiText column="column-mode" />,
    // @ts-expect-error -- css-ui's Text has one look
    <UiText variant="tonal" />,
    // @ts-expect-error -- a role nobody declared
    <UiText color="brand" />,
    // @ts-expect-error -- a colour is three numbers
    <UiText vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a scale has no unit
    <UiText vars={{ 'active-scale': '2px' }} />
];
