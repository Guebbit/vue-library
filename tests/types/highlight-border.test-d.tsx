/**
 * The types of `UiHighlightBorder`: those of its host come with it. Compiled by
 * `npm run type-check`, never run.
 */
import { UiButton, UiCard, UiHighlightBorder } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiHighlightBorder lines="top" animate="hover" />,
    <UiHighlightBorder lines={['top', 'bottom']} reverse={['bottom']} animate="hover" />,
    <UiHighlightBorder as="h3" reveal animate="always" />,
    <UiHighlightBorder as={UiButton} size="lg" animate="hover" />,
    <UiHighlightBorder as={UiCard} title="The studio" animate="hover" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no such edge
    <UiHighlightBorder lines="middle" />,
    // @ts-expect-error -- no such edge in the list
    <UiHighlightBorder reverse={['centre']} />,
    // @ts-expect-error -- the lines have no `once`
    <UiHighlightBorder animate="once" />,
    // @ts-expect-error -- a colour is three numbers
    <UiHighlightBorder vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- no such variable
    <UiHighlightBorder vars={{ width: '2px' }} />,
    // @ts-expect-error -- the words of the host are checked too
    <UiHighlightBorder as={UiButton} size="huge" />
];
