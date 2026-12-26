/**
 * The types of `UiPopover`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run. `v-model`: `popover.template.vue`.
 */
import { UiButton, UiPopover } from '@guebbit/vue-ui';

/** Known only when the page runs. */
const isNote = Date.now() > 1;

/** Right. */
export const right = () => [
    <UiPopover id="a" open={undefined} title="T" headingLevel={2} popover="manual" />,
    <UiPopover inPage placement="top" align="start" variant="tonal" color="primary" />,
    <UiPopover id="a" inPage={isNote} role="dialog" aria-label="x" />,
    <UiPopover id="a" tooltip vars={{ 'arrow-size': '0px', 'main-color': '1 2 3' }} />,
    <UiButton popovertarget="a" interestfor="a" aria-describedby="a" />,
    <UiButton commandfor="a" command="--open" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- its button has to name it
    <UiPopover />,
    // @ts-expect-error -- its button has to name it
    <UiPopover open />,
    // @ts-expect-error -- the side where the text starts is `start`
    <UiPopover id="a" placement="left" />,
    // @ts-expect-error -- the middle is a word of `align`
    <UiPopover id="a" placement="center" />,
    // @ts-expect-error -- the word is `center`
    <UiPopover id="a" align="middle" />,
    // @ts-expect-error -- a prop of its own
    <UiPopover id="a" variant="tooltip" />,
    // @ts-expect-error -- css-ui draws no such box
    <UiPopover id="a" variant="plain" />,
    // @ts-expect-error -- HTML has six levels
    <UiPopover id="a" headingLevel={7} />,
    // @ts-expect-error -- yes or no
    <UiPopover id="a" open="yes" />,
    // @ts-expect-error -- not a word of HTML
    <UiPopover id="a" popover="closed" />,
    // @ts-expect-error -- it opens by itself, there is no motion to ask for
    <UiPopover id="a" animate="hover" />,
    // @ts-expect-error -- the small one is `tooltip`
    <UiPopover id="a" size="sm" />,
    // @ts-expect-error -- a role nobody declared
    <UiPopover id="a" color="brand" />,
    // @ts-expect-error -- three numbers, no hex
    <UiPopover id="a" vars={{ 'main-color': '#fff' }} />,
    // @ts-expect-error -- css-ui's private variable
    <UiPopover id="a" vars={{ fill: '1 2 3' }} />
];
