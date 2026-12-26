/**
 * The types of `UiCardDiorama`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardDiorama, type UiCardDioramaProps } from '@guebbit/vue-ui';

const sky = { src: '/sky.svg', alt: '' };

/** Right. */
export const right = (all: UiCardDioramaProps, address?: string, night = false) => [
    <UiCardDiorama {...all} id="lake" onClick={() => undefined} tabindex={0} />,
    <UiCardDiorama layers={[sky, { ...sky, depth: 0 }]} portrait drift animate="once" />,
    <UiCardDiorama layers={[sky, sky, sky, sky, night ? sky : undefined]} reverse />,
    <UiCardDiorama href={address} target="_blank" vars={{ turn: '20deg' }} />
];

/** One wrong thing each. */
export const wrong = (loaded: (typeof sky)[]) => [
    // @ts-expect-error -- one picture is no scene
    <UiCardDiorama layers={[sky]} />,
    // @ts-expect-error -- css-ui places five planes at most
    <UiCardDiorama layers={[sky, sky, sky, sky, sky, sky]} />,
    // @ts-expect-error -- a plain array may hold any number
    <UiCardDiorama layers={loaded} />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardDiorama layers={['/sky.svg', '/hills.svg']} />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardDiorama layers={[sky, { src: '/hills.svg' }]} />,
    // @ts-expect-error -- a depth is a number of steps
    <UiCardDiorama layers={[sky, { ...sky, depth: '2' }]} />,
    // @ts-expect-error -- no such word
    <UiCardDiorama animate="click" />,
    // @ts-expect-error -- it is never a button
    <UiCardDiorama as="button" />,
    // @ts-expect-error -- HTML has six levels
    <UiCardDiorama headingLevel={7} />,
    // @ts-expect-error -- a role nobody declared
    <UiCardDiorama color="brand" />,
    // @ts-expect-error -- it stands above the title: `overline`
    <UiCardDiorama subtitle="Lakes" />,
    // @ts-expect-error -- css-ui draws one look
    <UiCardDiorama variant="outlined" />,
    // @ts-expect-error -- the depth of a plane goes in `layers`
    <UiCardDiorama vars={{ depth: 2 }} />,
    // @ts-expect-error -- an angle has a unit
    <UiCardDiorama vars={{ turn: 20 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardDiorama vars={{ 'main-color': '#036' }} />
];
