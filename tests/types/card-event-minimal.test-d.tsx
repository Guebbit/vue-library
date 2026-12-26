/**
 * The types of `UiCardEventMinimal`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run.
 */
import { UiCardEventMinimal, type UiCardEventMinimalProps } from '@guebbit/vue-ui';

/** Right. */
export const right = (all: UiCardEventMinimalProps) => [
    <UiCardEventMinimal date={null} />,
    <UiCardEventMinimal date={undefined} />,
    <UiCardEventMinimal {...all} id="sail" onClick={() => undefined} />,
    <UiCardEventMinimal date={new Date()} title="Sail" line="hover" stacked />,
    <UiCardEventMinimal date={0} dateLabel="14 to 16 August" headingLevel={2} />,
    <UiCardEventMinimal date="2030-08-14" href="/x" target="_blank" />,
    <UiCardEventMinimal date="2030-08-14" vars={{ 'main-color': 'var(--x)' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the date is required
    <UiCardEventMinimal title="Sail" />,
    // @ts-expect-error -- no date
    <UiCardEventMinimal date={true} />,
    // @ts-expect-error -- the line is always the one below: say when
    <UiCardEventMinimal date="2030-08-14" line="bottom" />,
    // @ts-expect-error -- a word, not Card's `border`
    <UiCardEventMinimal date="2030-08-14" line={{ when: 'hover' }} />,
    // @ts-expect-error -- `outline` is Event Lite's
    <UiCardEventMinimal date="2030-08-14" outline="hover" />,
    // @ts-expect-error -- `variant` is Event Long's
    <UiCardEventMinimal date="2030-08-14" variant="tonal" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardEventMinimal date="2030-08-14" animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardEventMinimal date="2030-08-14" color="brand" />,
    // @ts-expect-error -- HTML has six levels
    <UiCardEventMinimal date="2030-08-14" headingLevel={7} />,
    // @ts-expect-error -- it has no picture
    <UiCardEventMinimal date="2030-08-14" image={{ src: '/a.svg', alt: '' }} />,
    // @ts-expect-error -- nor a second line
    <UiCardEventMinimal date="2030-08-14" subtitle="S" />,
    // @ts-expect-error -- a block or a link
    <UiCardEventMinimal date="2030-08-14" as="li" />,
    // @ts-expect-error -- it is never a button
    <UiCardEventMinimal date="2030-08-14" form="f" />,
    // @ts-expect-error -- icons are Event Long's
    <UiCardEventMinimal date="2030-08-14" v-slots={{ icons: () => 'Icon' }} />,
    // @ts-expect-error -- css-ui has no such variable
    <UiCardEventMinimal date="2030-08-14" vars={{ gap: '4px' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardEventMinimal date="2030-08-14" vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a number, not text
    <UiCardEventMinimal date="2030-08-14" vars={{ 'main-color-opacity': '0.5' }} />
];
