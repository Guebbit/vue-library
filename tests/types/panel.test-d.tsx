/**
 * The types of `UiPanel` and of the rows it shares: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run.
 */
import { UiPanel } from '@guebbit/vue-ui';
import { panelRows } from '../../src/components/panel/panel-base.options';

const picture = { src: '/a.svg', alt: '' };

/** Right. */
export const right = () => [
    <UiPanel overlay image={picture} placement="center" as="header" aria-label="Hero" />,
    <UiPanel overlay="gradient" placement="bottom" textShadow />,
    <UiPanel iframe={{ src: '/p', title: 'P', tabindex: -1, allowfullscreen: true }} />,
    <UiPanel sizeFromMedia vars={{ 'aspect-ratio': '56.25%', 'overlay-opacity': 0.5 }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- a page needs a name for a screen reader
    <UiPanel iframe={{ src: '/p' }} />,
    // @ts-expect-error -- a page needs an address
    <UiPanel iframe={{ title: 'P' }} />,
    // @ts-expect-error -- a picture needs `alt`
    <UiPanel image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- no such scrim
    <UiPanel overlay="dark" />,
    // @ts-expect-error -- yes is `overlay` alone
    <UiPanel overlay="true" />,
    // @ts-expect-error -- the word is `center`
    <UiPanel placement="middle" />,
    // @ts-expect-error -- a panel is no link
    <UiPanel as="a" />,
    // @ts-expect-error -- css-ui's Panel ignores the role
    <UiPanel color="primary" />,
    // @ts-expect-error -- it does not react
    <UiPanel animate="hover" />,
    // @ts-expect-error -- nothing here can be off
    <UiPanel disabled />,
    // @ts-expect-error -- a panel is no link
    <UiPanel href="/x" />,
    // @ts-expect-error -- a colour is three numbers
    <UiPanel vars={{ 'overlay-color': '#036' }} />,
    // @ts-expect-error -- no such variable
    <UiPanel vars={{ gap: '4px' }} />
];

/** A row arrives in another table with its words as they are written. */
export const center: 'centered-mode' = panelRows.placement.center;
