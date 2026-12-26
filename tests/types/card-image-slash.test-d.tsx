/**
 * The types of `UiCardImageSlash`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run.
 */
import { UiCardImageSlash, type UiCardImageSlashProps } from '@guebbit/vue-ui';

/** Right. */
export const right = (all: UiCardImageSlashProps) => [
    <UiCardImageSlash {...all} aria-label="Lake" onClick={() => undefined} />,
    <UiCardImageSlash direction="media-right" border={{ when: 'hover' }} color="primary" />,
    <UiCardImageSlash vars={{ height: '300px', 'main-color': 'var(--x)' }} as="article" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- `tonal` is Card's alone
    <UiCardImageSlash variant="tonal" />,
    // @ts-expect-error -- a side of the picture
    <UiCardImageSlash direction="row" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardImageSlash animate="once" />,
    // @ts-expect-error -- large corners alone
    <UiCardImageSlash shape="pill" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardImageSlash image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardImageSlash image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- a block or an article
    <UiCardImageSlash as="section" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardImageSlash color="brand" />,
    // @ts-expect-error -- HTML has six levels
    <UiCardImageSlash headingLevel={7} />,
    // @ts-expect-error -- it needs `when`
    <UiCardImageSlash border={{ side: 'left' }} />,
    // @ts-expect-error -- no text lies on this picture
    <UiCardImageSlash overlay />,
    // @ts-expect-error -- css-ui does not draw it here
    <UiCardImageSlash mediaZoom />,
    // @ts-expect-error -- it holds actions, so it is no link
    <UiCardImageSlash href="/x" />,
    // @ts-expect-error -- a slot, not a prop
    <UiCardImageSlash actions={[]} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardImageSlash vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a size has a unit
    <UiCardImageSlash vars={{ height: 300 }} />,
    // @ts-expect-error -- `tonal` is Card's alone
    <UiCardImageSlash vars={{ 'tonal-opacity': '12%' }} />
];
