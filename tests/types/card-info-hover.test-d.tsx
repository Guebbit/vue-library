/**
 * The types of `UiCardInfoHover`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardInfoHover, type UiCardInfoHoverProps } from '@guebbit/vue-ui';

const picture = { src: '/a.svg', alt: '' };

/** Right. */
export const right = (all: UiCardInfoHoverProps) => [
    <UiCardInfoHover {...all} tabindex={-1} style="height: 260px" onClick={() => undefined} />,
    <UiCardInfoHover focusable={undefined} image={picture} label="Sail" scrollable />,
    <UiCardInfoHover border={[{ side: 'top', when: 'always' }, { when: 'hover' }]} />,
    <UiCardInfoHover vars={{ 'main-color': 'var(--x)', 'icon-size': '64px' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- `tonal` is Card's alone
    <UiCardInfoHover variant="tonal" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardInfoHover animate="once" />,
    // @ts-expect-error -- large corners alone
    <UiCardInfoHover shape="pill" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardInfoHover image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardInfoHover image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- the link goes in the text
    <UiCardInfoHover href="/x" />,
    // @ts-expect-error -- a block or an article
    <UiCardInfoHover as="section" />,
    // @ts-expect-error -- css-ui has no room for a second line
    <UiCardInfoHover subtitle="S" />,
    // @ts-expect-error -- it needs `when`
    <UiCardInfoHover border={{ side: 'left' }} />,
    // @ts-expect-error -- a role nobody declared
    <UiCardInfoHover color="brand" />,
    // @ts-expect-error -- HTML has six levels
    <UiCardInfoHover headingLevel={7} />,
    // @ts-expect-error -- a background would push the title away
    <UiCardInfoHover overlay />,
    // @ts-expect-error -- yes or no
    <UiCardInfoHover scrollable="text" />,
    // @ts-expect-error -- the height is the app's css
    <UiCardInfoHover height="260px" />,
    // @ts-expect-error -- there is no layer
    <UiCardInfoHover vars={{ 'overlay-opacity': 0.4 }} />,
    // @ts-expect-error -- a size has a unit
    <UiCardInfoHover vars={{ 'icon-size': 64 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardInfoHover vars={{ 'main-color': '#036' }} />
];
