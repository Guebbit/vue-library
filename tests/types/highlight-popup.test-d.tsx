/**
 * The types of `UiHighlightPopup`: those of its host come with it. Compiled by
 * `npm run type-check`, never run.
 */
import { UiCard, UiHighlightPopup } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiHighlightPopup motion="horizontal" animate="hover" />,
    <UiHighlightPopup motion="vertical" animate="active" active />,
    <UiHighlightPopup motion="explosion" animate="always" outlined />,
    <UiHighlightPopup motion="drop" invert color="primary" />,
    <UiHighlightPopup motion="bounce" as="button" type="submit" />,
    <UiHighlightPopup motion="slide" as="a" href="/x" target="_blank" />,
    <UiHighlightPopup motion="fill" as={UiCard} variant="tonal" title="The coast" />,
    <UiHighlightPopup motion="fill" vars={{ 'main-color': '0 188 212', padding: '2px' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- without a motion there is no fill
    <UiHighlightPopup animate="hover" />,
    // @ts-expect-error -- no such word
    <UiHighlightPopup motion="pulse" />,
    // @ts-expect-error -- the popup has no `once`
    <UiHighlightPopup motion="fill" animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiHighlightPopup motion="fill" color="pink" />,
    // @ts-expect-error -- a colour is three numbers
    <UiHighlightPopup motion="fill" vars={{ 'main-color': '#00bcd4' }} />,
    // @ts-expect-error -- no such variable
    <UiHighlightPopup motion="fill" vars={{ gap: '2px' }} />,
    // @ts-expect-error -- the types follow the tag, and a div has no `target`
    <UiHighlightPopup motion="fill" href="/x" target="_blank" />,
    // @ts-expect-error -- the words of the host are checked too
    <UiHighlightPopup motion="fill" as={UiCard} variant="nope" />
];
