/**
 * The types of `UiCardEventLong`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardEventLong, type UiCardEventLongProps } from '@guebbit/vue-ui';

/** Right. */
export const right = (all: UiCardEventLongProps) => [
    <UiCardEventLong date={null} />,
    <UiCardEventLong date={undefined} />,
    <UiCardEventLong {...all} id="sail" onClick={() => undefined} />,
    <UiCardEventLong date={new Date()} title="Sail" subtitle="Pier 4" variant="tonal" />,
    <UiCardEventLong date={0} dateLabel="14 to 16 August" actionsAlign="end" stacked />,
    <UiCardEventLong date="2030-08-14" href="/x" target="_blank" vars={{ 'date-color': '0 0 0' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the date is required
    <UiCardEventLong title="Sail" />,
    // @ts-expect-error -- no date
    <UiCardEventLong date={true} />,
    // @ts-expect-error -- css-ui draws two looks here
    <UiCardEventLong date="2030-08-14" variant="outlined" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardEventLong date="2030-08-14" animate="once" />,
    // @ts-expect-error -- at the start or at the end
    <UiCardEventLong date="2030-08-14" actionsAlign="center" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardEventLong date="2030-08-14" image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardEventLong date="2030-08-14" image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- HTML has six levels
    <UiCardEventLong date="2030-08-14" headingLevel={7} />,
    // @ts-expect-error -- a role nobody declared
    <UiCardEventLong date="2030-08-14" color="brand" />,
    // @ts-expect-error -- it is never a button
    <UiCardEventLong date="2030-08-14" form="f" />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardEventLong date="2030-08-14" vars={{ 'date-color': '#036' }} />,
    // @ts-expect-error -- a Sass setting, no variable
    <UiCardEventLong date="2030-08-14" vars={{ 'threshold-mobile': '700px' }} />
];
