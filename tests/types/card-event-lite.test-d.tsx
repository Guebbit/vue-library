/**
 * The types of `UiCardEventLite`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardEventLite, type UiCardEventLiteProps } from '@guebbit/vue-ui';

/** Right. */
export const right = (all: UiCardEventLiteProps) => [
    <UiCardEventLite date={null} />,
    <UiCardEventLite date={undefined} />,
    <UiCardEventLite {...all} id="sail" onClick={() => undefined} />,
    <UiCardEventLite date={new Date()} title="Sail" image={{ src: '/a.svg', alt: '' }} hideYear />,
    <UiCardEventLite date={0} dateLabel="14 to 16 August" outline="hover" stacked />,
    <UiCardEventLite date="2030-08-14" href="/x" target="_blank" vars={{ height: '9em' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the date is required
    <UiCardEventLite title="Sail" />,
    // @ts-expect-error -- no date
    <UiCardEventLite date={true} />,
    // @ts-expect-error -- it needs to say when
    <UiCardEventLite date="2030-08-14" outline />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardEventLite date="2030-08-14" animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardEventLite date="2030-08-14" color="brand" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardEventLite date="2030-08-14" image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardEventLite date="2030-08-14" image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- HTML has six levels
    <UiCardEventLite date="2030-08-14" headingLevel={7} />,
    // @ts-expect-error -- `variant` is Event Long's
    <UiCardEventLite date="2030-08-14" variant="tonal" />,
    // @ts-expect-error -- the lines go in the slot
    <UiCardEventLite date="2030-08-14" subtitle="S" />,
    // @ts-expect-error -- a block or a link
    <UiCardEventLite date="2030-08-14" as="li" />,
    // @ts-expect-error -- it is never a button
    <UiCardEventLite date="2030-08-14" form="f" />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardEventLite date="2030-08-14" vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a Sass setting, no variable
    <UiCardEventLite date="2030-08-14" vars={{ 'threshold-mobile': '600px' }} />
];
