/**
 * The types of `UiPanelAction`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiPanelAction } from '@guebbit/vue-ui';

const picture = { src: '/a.svg', alt: '' };

/** Right. */
export const right = () => [
    <UiPanelAction title="T" text="X" image={picture} overlay color="primary" as="section" />,
    <UiPanelAction overlay="gradient" placement="bottom" actionsPlacement="left" />,
    <UiPanelAction vars={{ 'text-width': '30ch', 'overlay-opacity': 0.5 }} aria-label="Hero" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such scrim
    <UiPanelAction overlay="dark" />,
    // @ts-expect-error -- the word is `center`
    <UiPanelAction placement="middle" />,
    // @ts-expect-error -- css-ui has no row above the text
    <UiPanelAction actionsPlacement="top" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiPanelAction image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiPanelAction image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- a page has one `main`
    <UiPanelAction as="main" />,
    // @ts-expect-error -- a role nobody declared
    <UiPanelAction color="brand" />,
    // @ts-expect-error -- HTML has six levels
    <UiPanelAction headingLevel={7} />,
    // @ts-expect-error -- a colour is three numbers
    <UiPanelAction vars={{ 'overlay-color': '#036' }} />,
    // @ts-expect-error -- an opacity is a number
    <UiPanelAction vars={{ 'overlay-opacity': 'half' }} />,
    // @ts-expect-error -- a panel is no link
    <UiPanelAction href="/x" />,
    // @ts-expect-error -- the shadow is always on
    <UiPanelAction textShadow />,
    // @ts-expect-error -- buttons over a page: only by hand, in the slot `media`
    <UiPanelAction iframe={{ src: '/p', title: 'P' }} />
];
