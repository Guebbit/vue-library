/**
 * The types of `UiPanelStack` and `UiPanelStackSlab`: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run.
 */
import { UiPanelStack, type UiPanelStackProps, UiPanelStackSlab } from '@guebbit/vue-ui';

const picture = { src: '/a.svg', alt: '' };

/** An app decides later whether there is a box. */
const maybeBoxed: UiPanelStackProps['boxed'] = undefined;

/** Right. */
export const right = () => [
    <UiPanelStack numbered loose color="primary" id="x" aria-label="Steps" />,
    <UiPanelStack as="ul" boxed={{ label: 'Work', height: '20em' }} />,
    <UiPanelStack boxed={maybeBoxed} vars={{ step: '22px', shrink: 0.06, dim: 'var(--x)' }} />,
    <UiPanelStackSlab number={String(1)} overline="O" title="T" headingLevel={2} text="X" />,
    <UiPanelStackSlab image={picture} loose color="primary" vars={{ 'main-color': '1 2 3' }} />
];

/** One wrong thing each: the deck. */
export const wrongDeck = () => [
    // @ts-expect-error -- a box needs its name
    <UiPanelStack boxed />,
    // @ts-expect-error -- a height alone is no name
    <UiPanelStack boxed={{ height: '20em' }} />,
    // @ts-expect-error -- a height has a unit
    <UiPanelStack boxed={{ label: 'Work', height: 20 }} />,
    // @ts-expect-error -- not in the closed list of tags
    <UiPanelStack as="nav" />,
    // @ts-expect-error -- the scroll moves it, nothing else
    <UiPanelStack animate="hover" />,
    // @ts-expect-error -- the slabs stand in the slot
    <UiPanelStack items={[]} />,
    // @ts-expect-error -- a role nobody declared
    <UiPanelStack color="brand" />,
    // @ts-expect-error -- the height of the box is `boxed.height`
    <UiPanelStack vars={{ 'box-height': '20em' }} />,
    // @ts-expect-error -- a length with its unit
    <UiPanelStack vars={{ step: 22 }} />,
    // @ts-expect-error -- a share is a number
    <UiPanelStack vars={{ shrink: '4%' }} />
];

/** One wrong thing each: the slab. */
export const wrongSlab = () => [
    // @ts-expect-error -- `number` is a text: a figure or a word
    <UiPanelStackSlab number={1} />,
    // @ts-expect-error -- HTML has six levels
    <UiPanelStackSlab headingLevel={7} />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiPanelStackSlab image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiPanelStackSlab image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- the tag follows the deck
    <UiPanelStackSlab as="div" />,
    // @ts-expect-error -- the small line is `overline`
    <UiPanelStackSlab label="O" />,
    // @ts-expect-error -- a slab is no link
    <UiPanelStackSlab href="/x" />,
    // @ts-expect-error -- set on the deck
    <UiPanelStackSlab vars={{ step: '9px' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiPanelStackSlab vars={{ 'main-color': '#fff' }} />
];
