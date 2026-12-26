/**
 * The types of `UiCardOverflow`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardOverflow, type UiCardOverflowProps } from '@guebbit/vue-ui';

const picture = { src: '/a.svg', alt: '' };

/** Right. */
export const right = (all: UiCardOverflowProps) => [
    <UiCardOverflow {...all} id="drift" aria-label="Drift" />,
    <UiCardOverflow image={picture} background={picture} overlay />,
    <UiCardOverflow
        border={[{ side: 'top', when: 'always' }, { when: 'hover' }]}
        vars={{ 'main-color': 'var(--x)', 'footer-color': '0 0 0' }}
    />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- `tonal` is Card's alone
    <UiCardOverflow variant="tonal" />,
    // @ts-expect-error -- css-ui's card has no `once`
    <UiCardOverflow animate="once" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardOverflow image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardOverflow image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- the background too
    <UiCardOverflow background={{ src: '/a.svg' }} />,
    // @ts-expect-error -- it holds the action, so it is no link
    <UiCardOverflow href="/x" />,
    // @ts-expect-error -- a block or an article
    <UiCardOverflow as="section" />,
    // @ts-expect-error -- there is no subtitle here
    <UiCardOverflow subtitle="S" />,
    // @ts-expect-error -- a side alone does not say when
    <UiCardOverflow border="top" />,
    // @ts-expect-error -- the picture has one place
    <UiCardOverflow direction="media-left" />,
    // @ts-expect-error -- a role nobody declared
    <UiCardOverflow color="brand" />,
    // @ts-expect-error -- HTML has six levels
    <UiCardOverflow headingLevel={7} />,
    // @ts-expect-error -- `tonal` is Card's alone
    <UiCardOverflow vars={{ 'tonal-opacity': '12%' }} />,
    // @ts-expect-error -- a Sass setting
    <UiCardOverflow vars={{ 'threshold-mobile': '600px' }} />,
    // @ts-expect-error -- a number from 0 to 1
    <UiCardOverflow vars={{ 'overlay-opacity': '45%' }} />,
    // @ts-expect-error -- there is no divider
    <UiCardOverflow vars={{ 'divider-height': '2px' }} />
];
