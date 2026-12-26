/**
 * The types of `UiPopoverComic`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run. `v-model:open` is `UiPopover`'s: `popover.template.vue`.
 */
import { UiPopover, UiPopoverComic } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiPopoverComic id="a" voice="thought" tooltip />,
    <UiPopoverComic inPage voice="speech" variant="tonal" />,
    <UiPopoverComic id="a" popover="manual" open={undefined} color="primary" />,
    <UiPopoverComic id="a" vars={{ dots: '0px', edge: '12px', 'active-main-color': '1 2 3' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- its button has to name it
    <UiPopoverComic voice="shout" />,
    // @ts-expect-error -- css-ui draws three voices
    <UiPopoverComic id="a" voice="whisper" />,
    // @ts-expect-error -- it needs its word
    <UiPopoverComic id="a" voice />,
    // @ts-expect-error -- a word of `voice`
    <UiPopoverComic id="a" variant="shout" />,
    // @ts-expect-error -- a word of `voice`
    <UiPopoverComic id="a" shout />,
    // @ts-expect-error -- the drawing is `voice`
    <UiPopoverComic id="a" shape="thought" />,
    // @ts-expect-error -- yes or no
    <UiPopoverComic id="a" tooltip="top" />,
    // @ts-expect-error -- it bursts out by itself, there is no motion to ask for
    <UiPopoverComic id="a" animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiPopoverComic id="a" color="brand" />,
    // @ts-expect-error -- a length with its unit
    <UiPopoverComic id="a" vars={{ dots: 0 }} />,
    // @ts-expect-error -- css-ui's private variable
    <UiPopoverComic id="a" vars={{ second: '1 2 3' }} />,
    // @ts-expect-error -- three numbers, no name
    <UiPopoverComic id="a" vars={{ 'active-main-color': 'red' }} />,
    // @ts-expect-error -- a plain box has no voice
    <UiPopover id="a" voice="shout" />
];
