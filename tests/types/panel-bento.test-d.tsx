/**
 * The types of `UiPanelBento`, `UiPanelBentoTile` and `UiPanelBentoScene`: every right use compiles,
 * every wrong one is an error. Compiled by `npm run type-check`, never run.
 */
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui';

/** Right. */
export const right = (address: string | undefined) => [
    <UiPanelBento as="ul" variant="tonal" animate="hover" color="primary" id="grid" />,
    <UiPanelBento vars={{ gap: '4px', 'back-scale': 1, 'main-color': '255 82 120' }} />,
    <UiPanelBentoTile href={address} target="_blank" aria-label="Reports" />,
    <UiPanelBentoTile to={{ path: '/reports' }} current span="wide" filled />,
    <UiPanelBentoTile as="li" animate="always" image={{ src: '/a.svg', alt: '' }} />,
    <UiPanelBentoScene kind="bars" bars={7} class="mine" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- a tile is filled, not the grid
    <UiPanelBento variant="filled" />,
    // @ts-expect-error -- a scene always plays once: the word is `always`
    <UiPanelBento animate="once" />,
    // @ts-expect-error -- not in the closed list of tags
    <UiPanelBento as="ol" />,
    // @ts-expect-error -- a role nobody declared
    <UiPanelBento color="brand" />,
    // @ts-expect-error -- each tile has its own
    <UiPanelBento disabled />,
    // @ts-expect-error -- a length is a text
    <UiPanelBento vars={{ gap: 16 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiPanelBento vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- css-ui's own, not for an app
    <UiPanelBento vars={{ paper: '0 0 0' }} />,
    // @ts-expect-error -- no such size
    <UiPanelBentoTile span="huge" />,
    // @ts-expect-error -- hover is the grid's to say
    <UiPanelBentoTile animate="hover" />,
    // @ts-expect-error -- the colour is the grid's
    <UiPanelBentoTile color="primary" />,
    // @ts-expect-error -- the fill is the grid's, or `filled`
    <UiPanelBentoTile variant="tonal" />,
    // @ts-expect-error -- the name of a tile is its texts
    <UiPanelBentoTile label="Reports" />,
    // @ts-expect-error -- css-ui reads the variables on the grid
    <UiPanelBentoTile vars={{ gap: '4px' }} />,
    // @ts-expect-error -- not in the closed list of tags
    <UiPanelBentoTile as="section" />,
    // @ts-expect-error -- HTML has six levels
    <UiPanelBentoTile headingLevel={7} />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiPanelBentoTile image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiPanelBentoTile image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- before or after the texts
    <UiPanelBentoTile mediaPlacement="left" />,
    // @ts-expect-error -- it is never a button
    <UiPanelBentoTile form="f" />,
    // @ts-expect-error -- the drawing is required
    <UiPanelBentoScene />,
    // @ts-expect-error -- no such drawing
    <UiPanelBentoScene kind="pie" />,
    // @ts-expect-error -- five to seven
    <UiPanelBentoScene kind="bars" bars={4} />
];
