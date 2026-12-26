/**
 * The types of `UiCardBook`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCardBook } from '@guebbit/vue-ui';

const picture = { src: '/a.svg', alt: '' };

/** Right. */
export const right = () => [
    <UiCardBook title="A" image={picture} href="/x" target="_blank" />,
    <UiCardBook title="A" image={picture} as="article" tabindex={0} />,
    <UiCardBook title="A" image={picture} vars={{ 'overlay-color': 'var(--main-color)' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- a book has a title
    <UiCardBook image={picture} />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardBook title="A" image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- it would paint the holder behind the book
    <UiCardBook title="A" variant="outlined" />,
    // @ts-expect-error -- it would paint the holder behind the book
    <UiCardBook title="A" elevation="flat" />,
    // @ts-expect-error -- css-ui's book has no `once`
    <UiCardBook title="A" animate="once" />,
    // @ts-expect-error -- a heading inside a button is lost
    <UiCardBook title="A" as="button" />,
    // @ts-expect-error -- never a button
    <UiCardBook title="A" formaction="/x" />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardBook title="A" vars={{ 'overlay-color': '#7a1f3d' }} />,
    // @ts-expect-error -- `tonal` is Card's alone
    <UiCardBook title="A" vars={{ 'tonal-opacity': '12%' }} />,
    // @ts-expect-error -- it changes nothing on a book
    <UiCardBook title="A" vars={{ 'main-color': '0 0 0' }} />
];
