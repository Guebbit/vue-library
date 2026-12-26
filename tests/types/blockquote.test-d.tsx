/**
 * The types of `UiBlockquote`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiBlockquote } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiBlockquote border="left" cite="Ada" citeUrl="https://example.com" id="q" />,
    <UiBlockquote border={['left', 'top']} quotes="both" quotePlacement="sides" />,
    <UiBlockquote citeTag citeAlign="center" animate="always" active color="primary" />,
    <UiBlockquote vars={{ 'border-size': '4px', 'main-color': '0 188 212' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the word is `both`
    <UiBlockquote quotes="double" />,
    // @ts-expect-error -- all sides are a list of four
    <UiBlockquote border="all" />,
    // @ts-expect-error -- the old name
    <UiBlockquote borders="left" />,
    // @ts-expect-error -- no such side
    <UiBlockquote border={['left', 'middle']} />,
    // @ts-expect-error -- unset is the start
    <UiBlockquote citeAlign="left" />,
    // @ts-expect-error -- css-ui's Blockquote has no `once`
    <UiBlockquote animate="once" />,
    // @ts-expect-error -- there is nothing to disable
    <UiBlockquote disabled />,
    // @ts-expect-error -- a role nobody declared
    <UiBlockquote color="brand" />,
    // @ts-expect-error -- a colour is three numbers
    <UiBlockquote vars={{ 'main-color': '#036' }} />
];
